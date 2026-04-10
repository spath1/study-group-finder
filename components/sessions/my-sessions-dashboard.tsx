"use client";

import { useEffect, useMemo, useState } from "react";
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

type Tab = "created" | "upcoming" | "past";

export function MySessionsDashboard({
  currentUserId,
}: {
  currentUserId: string;
}) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>("created");
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    setToday(new Date());

    try {
      const storedSessions = JSON.parse(
        localStorage.getItem("studySessions") || "[]"
      ) as Session[];

      setSessions(storedSessions);
    } catch (error) {
      console.error("Failed to load my sessions:", error);
      setSessions([]);
    }
  }, []);

  const createdSessions = useMemo(
    () => sessions.filter((session) => session.creatorId === currentUserId),
    [sessions, currentUserId]
  );

  const upcomingSessions = useMemo(() => {
    if (!today) return [];

    return sessions.filter((session) => {
      const sessionDate = new Date(session.date);
      return sessionDate >= today;
    });
  }, [sessions, today]);

  const pastSessions = useMemo(() => {
    if (!today) return [];

    return sessions.filter((session) => {
      const sessionDate = new Date(session.date);
      return sessionDate < today;
    });
  }, [sessions, today]);

  const displayedSessions =
    activeTab === "created"
      ? createdSessions
      : activeTab === "upcoming"
        ? upcomingSessions
        : pastSessions;

  if (!today) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-muted-foreground">Loading sessions...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          My Study Sessions
        </h1>
        <p className="text-muted-foreground">
          View sessions you created and track upcoming or past ones
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8 border-b border-border pb-4">
        <button
          type="button"
          onClick={() => setActiveTab("created")}
          className={`px-4 py-2 rounded-lg transition-colors ${
            activeTab === "created"
              ? "bg-primary text-primary-foreground"
              : "border border-border text-foreground hover:bg-muted"
          }`}
        >
          Created by Me
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("upcoming")}
          className={`px-4 py-2 rounded-lg transition-colors ${
            activeTab === "upcoming"
              ? "bg-primary text-primary-foreground"
              : "border border-border text-foreground hover:bg-muted"
          }`}
        >
          Upcoming
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("past")}
          className={`px-4 py-2 rounded-lg transition-colors ${
            activeTab === "past"
              ? "bg-primary text-primary-foreground"
              : "border border-border text-foreground hover:bg-muted"
          }`}
        >
          Past
        </button>
      </div>

      {displayedSessions.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No sessions found for this tab.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              showRSVP={activeTab !== "created"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
