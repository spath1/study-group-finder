import { SessionsDashboard } from "@/components/sessions/session-dashboard";
import { createClient } from "@/lib/supabase/server";

export default async function SessionsPage() {
  const supabase = await createClient();
  const { data: sessions } = await supabase.from("study_sessions").select();
  const { data: courses } = await supabase.from("courses").select("id, course_code");


  return (
    <div>
      <b>courses from db: </b> {JSON.stringify(courses, null, 2)}
      <br />
      <br />
      <b>sessions from db:</b> {JSON.stringify(sessions, null, 2)}
      <br />
      <br />
      {sessions && courses ?
        <SessionsDashboard courses={courses} sessions={sessions} /> :
        <p>Error while loading sessions and courses</p>}
    </div>
  );
}
