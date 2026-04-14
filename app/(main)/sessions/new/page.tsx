"use server";

import { CreateSessionForm } from "@/components/sessions/create-session-form";
import { createClient } from "@/lib/supabase/server";

export default async function NewSessionPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("courses").select("id, course_code");

  if (error) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold">Create Study Session</h1>
        <p className="text-red-500">Unable to load courses: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Create Study Session</h1>
        <p className="text-muted-foreground mt-1">
          Organize a study session for your course
        </p>
      </div>
      <CreateSessionForm courses={data ?? []} />
    </div>
  );
}
