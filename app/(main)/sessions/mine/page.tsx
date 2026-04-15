import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MySessionsDashboard } from "@/components/sessions/my-sessions-dashboard";
import {
  DisplaySession,
  enrichSessionRows,
  getCourseIds,
  getSessionIds,
  getSessionOwnerIds,
  getSessionSelect,
  JoinedSessionRow,
  mapSession,
} from "@/lib/session-mapper";

export default async function MySessionsPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/auth/login");
  }

  const { data: createdSessions, error: createdError } = await supabase
    .from("study_sessions")
    .select(getSessionSelect())
    .eq("created_by", user.id);

  const { data: userRsvps, error: rsvpError } = await supabase
    .from("rsvps")
    .select("session_id")
    .eq("user_id", user.id);

  const rsvpedSessionIds = Array.from(
    new Set((userRsvps ?? []).map((rsvp) => rsvp.session_id).filter(Boolean))
  ) as string[];

  const { data: rsvpedSessions, error: rsvpedSessionsError } =
    rsvpedSessionIds.length
      ? await supabase
        .from("study_sessions")
        .select(getSessionSelect())
        .in("id", rsvpedSessionIds)
      : { data: [], error: null };

  if (createdError || rsvpError || rsvpedSessionsError) {
    return (
      <div>
        <p>Error while loading your sessions</p>
        <pre>{JSON.stringify({ createdError, rsvpError, rsvpedSessionsError }, null, 2)}</pre>
      </div>
    );
  }

  const sessionsById = new Map<string, DisplaySession>();
  const rawRows = new Map<string, JoinedSessionRow>();

  for (const row of (createdSessions ?? []) as unknown as JoinedSessionRow[]) {
    rawRows.set(row.id, row);
  }

  for (const row of (rsvpedSessions ?? []) as unknown as JoinedSessionRow[]) {
    rawRows.set(row.id, row);
  }

  const sessionRows = Array.from(rawRows.values());
  const ownerIds = getSessionOwnerIds(sessionRows);
  const sessionIds = getSessionIds(sessionRows);
  const courseIds = getCourseIds(sessionRows);

  const { data: profiles, error: profilesError } = ownerIds.length
    ? await supabase.from("profiles").select("user_id, full_name").in("user_id", ownerIds)
    : { data: [], error: null };

  const { data: courses, error: coursesError } = courseIds.length
    ? await supabase.from("courses").select("id, course_code").in("id", courseIds)
    : { data: [], error: null };

  const { data: attendeeRsvps, error: attendeeRsvpsError } = sessionIds.length
    ? await supabase.from("rsvps").select("session_id").in("session_id", sessionIds)
    : { data: [], error: null };

  if (profilesError || attendeeRsvpsError || coursesError) {
    return (
      <div>
        <p>Error while loading your sessions</p>
        <pre>{JSON.stringify({ profilesError, attendeeRsvpsError, coursesError }, null, 2)}</pre>
      </div>
    );
  }

  for (const row of enrichSessionRows(
    sessionRows,
    profiles ?? [],
    attendeeRsvps ?? [],
    courses ?? []
  )) {
    sessionsById.set(row.id, mapSession(row));
  }

  return (
    <MySessionsDashboard
      currentUserId={user.id}
      sessions={Array.from(sessionsById.values())}
    />
  );
}
