"use server";

import { revalidatePath } from "next/cache";
import { createSessionSchema } from "../lib/schemas";
import z from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type CreateSessionState = {
    inputs: z.infer<typeof createSessionSchema>
    errors: Record<string, string>
};

export async function createSession(_prevState: CreateSessionState, formData: FormData): Promise<CreateSessionState> {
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
            const field = String(issue.path[0]);
            errors[field] = issue.message;
        }
        return { inputs, errors };
    }

    const supabase = await createClient();
    const { error } = await supabase.from("study_sessions").insert({
        course_id: validatedFields.data.course_id,
        title: "Some session",
        description: "long description here",
        session_date: "2024-12-31",
        start_time: "18:00",
        end_time: "20:00",
        location: "Library Room 101",
    })

    console.log(error);
    //revalidatePath("/sessions");
    //  redirect("/sessions");
    return { inputs, errors: {} };
}
