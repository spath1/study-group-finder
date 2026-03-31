"use client";

interface SessionDetailsProps {
  sessionId: string;
}

export function SessionDetails({ sessionId }: SessionDetailsProps) {
  const session = {
    id: sessionId,
    title: "Midterm Prep - Data Structures",
    course: "CS 310",
    description:
      "We’ll review trees, graphs, and practice problems for the midterm.",
    date: "2026-03-31",
    time: "6:00 PM",
    sessionType: "in-person",
    location: "Fenwick Library Room 305",
    creatorName: "Carmela",
    creatorId: "123",
    attendees: 8,
    maxAttendees: 15,
  };

  const currentUserId = "123";
  const isCreator = session.creatorId === currentUserId;

  const handleEdit = () => {
    console.log("Edit session", session.id);
  };

  const handleDelete = () => {
    console.log("Delete session", session.id);
  };

  const handleRSVP = () => {
    console.log("RSVP to session", session.id);
  };

  const handleLeave = () => {
    console.log("Leave session", session.id);
  };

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
          <p className="text-muted-foreground">{session.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Date
            </h3>
            <p className="text-muted-foreground">{session.date}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Time
            </h3>
            <p className="text-muted-foreground">{session.time}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Session Type
            </h3>
            <p className="text-muted-foreground capitalize">
              {session.sessionType}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              {session.sessionType === "in-person" ? "Location" : "Meeting Link"}
            </h3>
            <p className="text-muted-foreground">{session.location}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Created By
            </h3>
            <p className="text-muted-foreground">{session.creatorName}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Attendance
            </h3>
            <p className="text-muted-foreground">
              {session.attendees} / {session.maxAttendees} attending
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
