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

    const { error } = await supabase.from("study_sessions").insert({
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

    if (error) {
        return { inputs, errors: { form: error.message } };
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
