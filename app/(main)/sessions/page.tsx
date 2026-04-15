import { SessionsDashboard } from "@/components/sessions/session-dashboard";
import {
  enrichSessionRows,
  getCourseIds,
  getSessionIds,
  getSessionOwnerIds,
  getSessionSelect,
  JoinedSessionRow,
} from "@/lib/session-mapper";
import { createClient } from "@/lib/supabase/server";

export default async function SessionsPage() {
  const supabase = await createClient();

  const {
    data: sessions,
    error: sessionsError,
  } = await supabase.from("study_sessions").select(getSessionSelect());

  const {
    data: courses,
    error: coursesError,
  } = await supabase.from("courses").select("id, course_code");

  if (sessionsError || coursesError) {
    return (
      <div>
        <p>Error while loading sessions and courses</p>
        <pre>{JSON.stringify({ sessionsError, coursesError }, null, 2)}</pre>
      </div>
    );
  }

  const sessionRows = (sessions ?? []) as unknown as JoinedSessionRow[];
  const ownerIds = getSessionOwnerIds(sessionRows);
  const sessionIds = getSessionIds(sessionRows);
  const courseIds = getCourseIds(sessionRows);

  const { data: profiles, error: profilesError } = ownerIds.length
    ? await supabase.from("profiles").select("user_id, full_name").in("user_id", ownerIds)
    : { data: [], error: null };

  const { data: sessionCourses, error: sessionCoursesError } = courseIds.length
    ? await supabase.from("courses").select("id, course_code").in("id", courseIds)
    : { data: [], error: null };

  const { data: rsvps, error: rsvpsError } = sessionIds.length
    ? await supabase.from("rsvps").select("session_id").in("session_id", sessionIds)
    : { data: [], error: null };

  if (profilesError || rsvpsError || sessionCoursesError) {
    return (
      <div>
        <p>Error while loading sessions and courses</p>
        <pre>{JSON.stringify({ profilesError, rsvpsError, sessionCoursesError }, null, 2)}</pre>
      </div>
    );
  }

  return (
    <SessionsDashboard
      courses={courses ?? []}
      sessions={enrichSessionRows(
        sessionRows,
        profiles ?? [],
        rsvps ?? [],
        sessionCourses ?? []
      )}
    />
  );
}
