"use client";

import { useEffect, useState } from "react";

interface SessionDetailsProps {
  sessionId: string;
}

type Session = {
  id: string;
  title: string;
  course: string;
  description?: string;
  date: string;
  time: string;
  type?: "online" | "in-person";
  sessionType?: "online" | "in-person";
  location: string;
  creatorName?: string;
  creatorId?: string;
  host?: string;
  attendees: number;
  maxAttendees?: number;
};

const defaultSessions: Session[] = [
  {
    id: "1",
    title: "Midterm Prep - Data Structures",
    course: "CS 310",
    description: "We’ll review trees, graphs, and practice problems for the midterm.",
    date: "2026-03-31",
    time: "14:00",
    type: "in-person",
    location: "Fenwick Room 305",
    host: "Student A",
    attendees: 3,
    maxAttendees: 15,
    creatorId: "999",
  },
  {
    id: "2",
    title: "Discrete Math Review",
    course: "MATH 125",
    description: "Practice problems and review.",
    date: "2026-04-01",
    time: "18:30",
    type: "online",
    location: "Zoom Link",
    host: "Student B",
    attendees: 8,
    maxAttendees: 20,
    creatorId: "999",
  },
];

export function SessionDetails({ sessionId }: SessionDetailsProps) {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const storedSessions = JSON.parse(
      localStorage.getItem("studySessions") || "[]"
    );

    const allSessions = [...defaultSessions, ...storedSessions];
    const foundSession = allSessions.find((s) => s.id === sessionId) || null;

    setSession(foundSession);
  }, [sessionId]);

  if (!session) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-muted-foreground">Session not found.</p>
      </div>
    );
  }

  const currentUserId = "123";
  const creatorId = session.creatorId || "999";
  const isCreator = creatorId === currentUserId;

  const handleEdit = () => {
    alert(`Edit session ${session.id}`);
  };

  const handleDelete = () => {
    const storedSessions = JSON.parse(
      localStorage.getItem("studySessions") || "[]"
    );

    const updatedSessions = storedSessions.filter(
      (s: Session) => s.id !== session.id
    );

    localStorage.setItem("studySessions", JSON.stringify(updatedSessions));
    alert("Session deleted");
    window.location.href = "/sessions";
  };

  const handleRSVP = () => {
    alert(`RSVP to session ${session.id}`);
  };

  const handleLeave = () => {
    alert(`Leave session ${session.id}`);
  };

  const sessionMode = session.sessionType || session.type || "in-person";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Session Details
        </h1>
        <p className="text-muted-foreground">
          View and manage this study session
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border p-8 shadow-sm space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">
            {session.title}
          </h2>
          <p className="text-muted-foreground mt-1">{session.course}</p>
        </div>

        <div>
          <h3 className="text-sm font-medium text-foreground mb-2">
            Description
          </h3>
          <p className="text-muted-foreground">
            {session.description || "No description provided."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">Date</h3>
            <p className="text-muted-foreground">{session.date}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">Time</h3>
            <p className="text-muted-foreground">{session.time}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Session Type
            </h3>
            <p className="text-muted-foreground capitalize">{sessionMode}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              {sessionMode === "in-person" ? "Location" : "Meeting Link"}
            </h3>
            <p className="text-muted-foreground">{session.location}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Created By
            </h3>
            <p className="text-muted-foreground">
              {session.creatorName || session.host || "Unknown"}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Attendance
            </h3>
            <p className="text-muted-foreground">
              {session.attendees} / {session.maxAttendees || "∞"} attending
            </p>
          </div>
        </div>

        <div className="flex gap-4 pt-6 border-t border-border">
          {isCreator ? (
            <>
              <button
                type="button"
                onClick={handleEdit}
                className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition-colors"
              >
                Edit Session
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-md"
              >
                Delete Session
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleLeave}
                className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition-colors"
              >
                Leave Session
              </button>
              <button
                type="button"
                onClick={handleRSVP}
                className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-md"
              >
                RSVP
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
