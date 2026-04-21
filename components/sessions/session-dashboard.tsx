"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { rsvpToSession } from "@/app/actions";
import { SessionCard } from "@/components/sessions/session-card";
import { DisplaySession, JoinedSessionRow, mapSession } from "@/lib/session-mapper";
import { set } from "zod";

type DbCourse = {
  id: string;
  course_code: string;
};

export function SessionsDashboard({
  courses = [],
  sessions = [],
}: {
  courses: DbCourse[];
  sessions: JoinedSessionRow[];
}) {
  const router = useRouter();
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const mappedSessions: DisplaySession[] = useMemo(
    () => sessions.map(mapSession),
    [sessions]
  );

  const filteredSessions = mappedSessions.filter((session) => {
    const matchesCourse =
      !selectedCourse || session.course.includes(selectedCourse);

    let matchesTime = true;

    if (selectedTime) {
      const sessionHour = parseInt(session.time.split(":")[0], 10);

      if (
        selectedTime === "morning" &&
        (sessionHour < 6 || sessionHour >= 12)
      ) {
        matchesTime = false;
      } else if (
        selectedTime === "afternoon" &&
        (sessionHour < 12 || sessionHour >= 18)
      ) {
        matchesTime = false;
      } else if (
        selectedTime === "evening" &&
        (sessionHour < 18 || sessionHour >= 24)
      ) {
        matchesTime = false;
      }
    }

    return matchesCourse && matchesTime;
  });

  const handleRSVP = async (id: string) => {
    setActionError(null);
    const result = await rsvpToSession(id);
    if (result?.error) {
      setActionError(result.error);
      return;
    }
    router.refresh();
    setMessage("Successfully joined the session!");
    setTimeout(() => setMessage(null), 3000); // Clear message after 3 seconds
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Available Study Sessions
        </h1>
        <p className="text-muted-foreground">
          Find and join study sessions with your peers
        </p>
      </div>

      {actionError && (
        <p className="text-red-500 text-sm mb-4">{actionError}</p>
      )}

      <div className="bg-white rounded-xl border border-border p-6 mb-8 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">All Courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.course_code}>
                {course.course_code}
              </option>
            ))}
          </select>

          <select
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">All Times</option>
            <option value="morning">Morning (6 AM - 12 PM)</option>
            <option value="afternoon">Afternoon (12 PM - 6 PM)</option>
            <option value="evening">Evening (6 PM - 12 AM)</option>
          </select>
        </div>
      </div>

      <div className="mb-6">
        {message}
      </div>

      {filteredSessions.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onRSVP={handleRSVP}
            />
          ))}
        </div>
      )}

      {filteredSessions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            No study sessions found matching your criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCourse("");
              setSelectedTime("");
            }}
            className="text-primary hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
