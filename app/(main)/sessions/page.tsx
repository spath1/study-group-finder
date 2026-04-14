import { SessionsDashboard } from "@/components/sessions/session-dashboard";
import { createClient } from "@/lib/supabase/server";

export default async function SessionsPage() {
  const supabase = await createClient();

  const {
    data: sessions,
    error: sessionsError,
  } = await supabase.from("study_sessions").select("*");

  const {
    data: courses,
    error: coursesError,
  } = await supabase.from("courses").select("id, course_code");

  console.log("sessions:", sessions);
  console.log("sessionsError:", sessionsError);
  console.log("courses:", courses);
  console.log("coursesError:", coursesError);

  if (sessionsError || coursesError) {
    return (
      <div>
        <p>Error while loading sessions and courses</p>
        <pre>{JSON.stringify({ sessionsError, coursesError }, null, 2)}</pre>
      </div>
    );
  }

  return (
    <SessionsDashboard
      courses={courses ?? []}
      sessions={sessions ?? []}
    />
  );
}