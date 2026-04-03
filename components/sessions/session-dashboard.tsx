"use client";

import { useMemo, useState } from "react";
import { SessionCard } from "@/components/sessions/session-card";

type Session = {
  id: string;
  title: string;
  course: string;
  description?: string;
  type: "online" | "in-person";
  host: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees?: number;
  creatorId?: string;
  creatorName?: string;
};

type DbCourse = {
  id: string;
  course_code: string;
};

type DbSession = {
  id: string;
  title: string;
  course_id: string;
  description?: string | null;
  location: string;
  session_date: string;
  start_time: string;
  end_time?: string | null;
  max_capacity?: number | null;
  created_by?: string | null;
};

export function SessionsDashboard({
  courses = [],
  sessions = [],
}: {
  courses: DbCourse[];
  sessions: DbSession[];
}) {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const mappedSessions: Session[] = useMemo(() => {
    return sessions.map((session) => {
      const matchedCourse = courses.find(
        (course) => course.id === session.course_id
      );

      return {
        id: session.id,
        title: session.title,
        course: matchedCourse ? matchedCourse.course_code : "Unknown",
        description: session.description ?? undefined,
        type: "in-person",
        host: "Unknown",
        date: session.session_date,
        time: session.start_time.slice(0, 5),
        location: session.location,
        attendees: 0,
        maxAttendees: session.max_capacity ?? undefined,
        creatorId: session.created_by ?? undefined,
      };
    });
  }, [sessions, courses]);

  const filteredSessions = mappedSessions.filter((session) => {
    const matchesCourse =
      !selectedCourse || session.course.includes(selectedCourse);

    const matchesType = !selectedType || session.type === selectedType;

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

    return matchesCourse && matchesType && matchesTime;
  });

  const handleRSVP = (id: string) => {
    alert(`RSVP clicked for session ${id}`);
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
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="">All Types</option>
            <option value="in-person">In-Person</option>
            <option value="online">Online</option>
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
              setSelectedType("");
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