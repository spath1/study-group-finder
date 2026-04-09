import { SessionsDashboard } from "@/components/sessions/session-dashboard";
import { createClient } from "@/lib/supabase/server";

export default async function SessionsPage() {
  const supabase = await createClient();
  const { data: sessions } = await supabase.from("study_sessions").select();
  const { data: courses } = await supabase.from("courses").select("id, course_code");


  if (!sessions || !courses) {
    return <p>Error while loading sessions and courses</p>;
  }

  return (
    <SessionsDashboard courses={courses} sessions={sessions} />
  );
}
