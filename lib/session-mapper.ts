export type JoinedSessionRow = {
  id: string;
  title: string;
  course_id?: string | null;
  description?: string | null;
  location: string;
  session_date: string;
  start_time: string;
  end_time?: string | null;
  max_capacity?: number | null;
  created_by?: string | null;
  hostName?: string | null;
  attendeeCount?: number | null;
  courseCode?: string | null;
};

export type DisplaySession = {
  id: string;
  title: string;
  course: string;
  description?: string;
  host: string;
  date: string;
  time: string;
  endTime?: string;
  location: string;
  attendees: number;
  maxAttendees?: number;
  creatorId?: string;
};

export function getSessionSelect() {
  return `
    id,
    title,
    course_id,
    description,
    location,
    session_date,
    start_time,
    end_time,
    max_capacity,
    created_by
  `;
}

export function mapSession(row: JoinedSessionRow): DisplaySession {
  return {
    id: row.id,
    title: row.title,
    course: row.courseCode ?? "Course unavailable",
    description: row.description ?? undefined,
    host: row.hostName ?? "Host unavailable",
    date: row.session_date,
    time: row.start_time?.slice(0, 5) ?? "",
    endTime: row.end_time?.slice(0, 5) ?? undefined,
    location: row.location,
    attendees: row.attendeeCount ?? 0,
    maxAttendees: row.max_capacity ?? undefined,
    creatorId: row.created_by ?? undefined,
  };
}

export type ProfileLookupRow = {
  user_id: string;
  full_name: string | null;
};

export type CourseLookupRow = {
  id: string;
  course_code: string | null;
};

export type RsvpLookupRow = {
  session_id: string | null;
};

export function enrichSessionRows(
  rows: JoinedSessionRow[],
  profiles: ProfileLookupRow[] = [],
  rsvps: RsvpLookupRow[] = [],
  courses: CourseLookupRow[] = []
) {
  const hostNames = new Map(
    profiles.map((profile) => [profile.user_id, profile.full_name])
  );

  const courseCodes = new Map(
    courses.map((course) => [course.id, course.course_code])
  );

  const attendeeCounts = new Map<string, number>();
  for (const rsvp of rsvps) {
    if (!rsvp.session_id) continue;
    attendeeCounts.set(
      rsvp.session_id,
      (attendeeCounts.get(rsvp.session_id) ?? 0) + 1
    );
  }

  return rows.map((row) => ({
    ...row,
    hostName: row.created_by ? hostNames.get(row.created_by) : null,
    attendeeCount: attendeeCounts.get(row.id) ?? 0,
    courseCode: row.course_id ? courseCodes.get(row.course_id) : null,
  }));
}

export function getSessionOwnerIds(rows: JoinedSessionRow[]) {
  return Array.from(
    new Set(rows.map((row) => row.created_by).filter(Boolean) as string[])
  );
}

export function getSessionIds(rows: JoinedSessionRow[]) {
  return rows.map((row) => row.id);
}

export function getCourseIds(rows: JoinedSessionRow[]) {
  return Array.from(
    new Set(rows.map((row) => row.course_id).filter(Boolean) as string[])
  );
}
