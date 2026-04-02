"use server";

import { createSessionSchema } from "../lib/schemas";
import z from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type CreateSessionState = {
    // we send the inputs back to the client because we don't want the form to reset if it fails validation
    inputs: z.infer<typeof createSessionSchema>

    // errors mapped from input to error message
    errors: Record<string, string>
};

export async function createSession(_prevState: CreateSessionState, formData: FormData): Promise<CreateSessionState> {
    // holy zod magic
    const inputs = {
        title: formData.get("title") as z.infer<typeof createSessionSchema.shape.title>,
        course_id: formData.get("course_id") as z.infer<typeof createSessionSchema.shape.course_id>,
        description: formData.get("description") as z.infer<typeof createSessionSchema.shape.description>,
        date: formData.get("date") as z.infer<typeof createSessionSchema.shape.date>,
        time: formData.get("time") as z.infer<typeof createSessionSchema.shape.time>,
        type: formData.get("type") as z.infer<typeof createSessionSchema.shape.type>,
        location: formData.get("location") as z.infer<typeof createSessionSchema.shape.location>,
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
    const { data: authData, error: authError } = await supabase.auth.getClaims();
    if (authError || !authData) {
        redirect("/auth/login");
        return { inputs, errors: {} }
    }

    const { error } = await supabase.from("study_sessions").insert({
        course_id: validatedFields.data.course_id,
        title: validatedFields.data.title,
        description: validatedFields.data.description,
        session_date: validatedFields.data.date,
        // TODO: the form only has a field for one time so we need to split it into start and end time
        start_time: validatedFields.data.time,
        end_time: "20:00",
        location: validatedFields.data.location,
        created_by: authData.claims.sub
    })

    if (error) {
        // TODO: handle this err, idk how yet
        return { inputs, errors: {} };
    }

    redirect("/sessions");
    return { inputs, errors: {} };
}
