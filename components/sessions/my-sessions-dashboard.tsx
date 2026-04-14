"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { rsvpToSession } from "@/app/actions";
import { SessionCard } from "@/components/sessions/session-card";
import { DisplaySession } from "@/lib/session-mapper";

type Tab = "created" | "upcoming" | "past";

export function MySessionsDashboard({
  currentUserId,
  sessions,
}: {
  currentUserId: string;
  sessions: DisplaySession[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("created");
  const [actionError, setActionError] = useState<string | null>(null);

  const today = useMemo(() => {
    const value = new Date();
    value.setHours(0, 0, 0, 0);
    return value;
  }, []);

  const createdSessions = useMemo(
    () => sessions.filter((session) => session.creatorId === currentUserId),
    [sessions, currentUserId]
  );

  const upcomingSessions = useMemo(
    () =>
      sessions.filter((session) => {
        const sessionDate = new Date(session.date);
        sessionDate.setHours(0, 0, 0, 0);
        return sessionDate >= today;
      }),
    [sessions, today]
  );

  const pastSessions = useMemo(
    () =>
      sessions.filter((session) => {
        const sessionDate = new Date(session.date);
        sessionDate.setHours(0, 0, 0, 0);
        return sessionDate < today;
      }),
    [sessions, today]
  );

  const displayedSessions =
    activeTab === "created"
      ? createdSessions
      : activeTab === "upcoming"
        ? upcomingSessions
        : pastSessions;

  const handleRSVP = async (id: string) => {
    setActionError(null);
    const result = await rsvpToSession(id);
    if (result?.error) {
      setActionError(result.error);
      return;
    }
    router.refresh();
  };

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

      {actionError && (
        <p className="text-red-500 text-sm mb-4">{actionError}</p>
      )}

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
              onRSVP={handleRSVP}
            />
          ))}
        </div>
      )}
    </div>
  );
}
