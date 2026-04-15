"use server";

import { createSessionSchema } from "../lib/schemas";
import z from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type CreateSessionState = {
    // we send the inputs back to the client because we don't want the form to reset if it fails validation
    inputs: z.infer<typeof createSessionSchema>

    // errors mapped from input to error message
    errors: Record<string, string>
};

/*
 email: normalizedEmail,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/confirm`,
          data: {
            full_name: fullName,
            email: normalizedEmail,
            major,
            current_courses: cleanedCourses,
            bio,
            is_professor: "student",
            profile_picture_url: publicUrl || null,
          },
        },
        */

export type SignUpState = {
    inputs: z.infer<typeof signUpSchema>,
    errors: Record<string, string>
}

const MAX_STUDY_NOTE_SIZE = 2 * 1024 * 1024;
const STUDY_NOTE_TYPES = new Set([
    "text/plain",
    "text/markdown",
    "application/pdf",
]);

function getSafeFileName(name: string) {
    return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

function getStudyNoteFiles(formData: FormData) {
    return formData
        .getAll("study_notes")
        .filter((value): value is File => value instanceof File && value.size > 0);
}



async function uploadStudyNotes(
    sessionId: string,
    userId: string,
    files: File[]
) {
    const supabase = await createClient();

    for (const file of files) {
        if (file.size > MAX_STUDY_NOTE_SIZE) {
            return { error: `${file.name} is larger than 2 MB.` };
        }

        if (!STUDY_NOTE_TYPES.has(file.type)) {
            return { error: `${file.name} must be a TXT, Markdown, or PDF file.` };
        }

        const fileName = getSafeFileName(file.name);
        const filePath = `${sessionId}/${userId}-${Date.now()}-${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from("study-notes")
            .upload(filePath, file);

        if (uploadError) {
            return { error: uploadError.message };
        }

        const { data: publicUrlData } = supabase.storage
            .from("study-notes")
            .getPublicUrl(filePath);

        const { error: metadataError } = await supabase
            .from("file_metadata")
            .insert({
                session_id: sessionId,
                uploaded_by: userId,
                file_name: file.name,
                file_path: filePath,
                file_url: publicUrlData.publicUrl,
                file_type: file.type,
            });

        if (metadataError) {
            return { error: metadataError.message };
        }
    }

    return { error: null };
}

export async function createSession(_prevState: CreateSessionState, formData: FormData): Promise<CreateSessionState> {
    const inputs = {
        title: formData.get("title") as z.infer<typeof createSessionSchema.shape.title>,
        course_id: formData.get("course_id") as z.infer<typeof createSessionSchema.shape.course_id>,
        description: formData.get("description") as z.infer<typeof createSessionSchema.shape.description>,
        date: formData.get("date") as z.infer<typeof createSessionSchema.shape.date>,
        start_time: formData.get("start_time") as z.infer<typeof createSessionSchema.shape.start_time>,
        end_time: formData.get("end_time") as z.infer<typeof createSessionSchema.shape.end_time>,
        location: formData.get("location") as z.infer<typeof createSessionSchema.shape.location>,
        max_capacity: formData.get("max_capacity") as unknown as z.infer<typeof createSessionSchema.shape.max_capacity>,
    }

    const validatedFields = createSessionSchema.safeParse(inputs)
    if (!validatedFields.success) {
        const errors: Record<string, string> = {};
        for (const issue of validatedFields.error.issues) {
            const field = issue.path[0].toString();
            errors[field] = issue.message;
        }
        return { inputs, errors };
    }

    const supabase = await createClient();
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) {
        redirect("/auth/login");
        return { inputs, errors: {} }
    }

    const { data: sessionData, error } = await supabase
        .from("study_sessions")
        .insert({
            course_id: validatedFields.data.course_id,
            title: validatedFields.data.title,
            description: validatedFields.data.description,
            session_date: validatedFields.data.date,
            start_time: validatedFields.data.start_time,
            end_time: validatedFields.data.end_time,
            location: validatedFields.data.location,
            max_capacity: validatedFields.data.max_capacity,
            created_by: authData.user.id
        })
        .select("id")
        .single();

    if (error || !sessionData) {
        return {
            inputs,
            errors: { form: error?.message ?? "Failed to create session." },
        };
    }

    const notes = getStudyNoteFiles(formData);
    const uploadResult = await uploadStudyNotes(
        sessionData.id,
        authData.user.id,
        notes
    );

    if (uploadResult.error) {
        return { inputs, errors: { form: `Session created, but notes failed to upload: ${uploadResult.error}` } };
    }

    revalidatePath("/sessions");
    revalidatePath("/sessions/mine");
    redirect("/sessions");
    return { inputs, errors: {} };
}

export async function rsvpToSession(sessionId: string) {
    const supabase = await createClient();
    const { data, error: userError } = await supabase.auth.getUser();

    if (userError || !data.user) {
        redirect("/auth/login");
    }

    const { error } = await supabase.from("rsvps").upsert(
        {
            session_id: sessionId,
            user_id: data.user.id,
            status: "going",
        },
        { onConflict: "session_id,user_id" }
    );

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/sessions");
    revalidatePath(`/sessions/${sessionId}`);
    revalidatePath("/sessions/mine");
    return { error: null };
}

export async function leaveSession(sessionId: string) {
    const supabase = await createClient();
    const { data, error: userError } = await supabase.auth.getUser();

    if (userError || !data.user) {
        redirect("/auth/login");
    }

    const { error } = await supabase
        .from("rsvps")
        .delete()
        .eq("session_id", sessionId)
        .eq("user_id", data.user.id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/sessions");
    revalidatePath(`/sessions/${sessionId}`);
    revalidatePath("/sessions/mine");
    return { error: null };
}

export async function deleteSession(sessionId: string) {
    const supabase = await createClient();
    const { data, error: userError } = await supabase.auth.getUser();

    if (userError || !data.user) {
        redirect("/auth/login");
    }

    const { error } = await supabase
        .from("study_sessions")
        .delete()
        .eq("id", sessionId)
        .eq("created_by", data.user.id);


    if (error) {
        return { error: error.message };
    }

    revalidatePath("/sessions");
    revalidatePath("/sessions/mine");
    redirect("/sessions");
}

export async function uploadSessionNotes(sessionId: string, formData: FormData) {
    const supabase = await createClient();
    const { data, error: userError } = await supabase.auth.getUser();

    if (userError || !data.user) {
        redirect("/auth/login");
    }

    const files = getStudyNoteFiles(formData);
    if (!files.length) {
        return { error: "Choose at least one file to upload." };
    }

    const result = await uploadStudyNotes(sessionId, data.user.id, files);
    if (result.error) {
        return result;
    }

    revalidatePath(`/sessions/${sessionId}`);
    return { error: null };
}
