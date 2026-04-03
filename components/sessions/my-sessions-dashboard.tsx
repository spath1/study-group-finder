"use client";

import { useEffect, useState } from "react";
import { SessionCard } from "@/components/sessions/session-card";

type Session = {
  id: string;
  title: string;
  course: string;
  description?: string;
  date: string;
  time: string;
  type: "online" | "in-person";
  location: string;
  host: string;
  attendees: number;
  maxAttendees?: number;
  creatorId?: string;
  creatorName?: string;
};

export function MySessionsDashboard() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const currentUserId = "123";

  useEffect(() => {
    try {
      const storedSessions = JSON.parse(
        localStorage.getItem("studySessions") || "[]"
      ) as Session[];

      const mySessions = storedSessions.filter(
        (session) => session.creatorId === currentUserId
      );

      setSessions(mySessions);
    } catch (error) {
      console.error("Failed to load my sessions:", error);
      setSessions([]);
    }
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          My Study Sessions
        </h1>
        <p className="text-muted-foreground">
          Sessions you created and manage
        </p>
      </div>

      {sessions.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            You have not created any sessions yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              showRSVP={false}
            />
          ))}
        </div>
      )}
    </div>
  );
}
