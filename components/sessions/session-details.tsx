interface SessionDetailsProps {
  sessionId: string;
}

export function SessionDetails({ sessionId }: SessionDetailsProps) {
  // TEMP mock data (replace later with Supabase)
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
  };

  const currentUserId = "123"; // replace later with auth
  const isCreator = session.creatorId === currentUserId;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Session Details
        </h1>
        <p className="text-muted-foreground">
          View and manage this study session
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-xl border border-border p-8 shadow-sm space-y-6">
        
        {/* Title + Course */}
        <div>
          <h2 className="text-2xl font-semibold text-foreground">
            {session.title}
          </h2>
          <p className="text-muted-foreground mt-1">
            {session.course}
          </p>
        </div>

        {/* Description */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-2">
            Description
          </h3>
          <p className="text-muted-foreground">
            {session.description}
          </p>
        </div>

        {/* Date + Time */}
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
              {session.sessionType === "in-person"
                ? "Location"
                : "Meeting Link"}
            </h3>
            <p className="text-muted-foreground">
              {session.location}
            </p>
          </div>
        </div>

        {/* Creator */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-2">
            Created By
          </h3>
          <p className="text-muted-foreground">
            {session.creatorName}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-6 border-t border-border">
          {isCreator ? (
            <>
              <button className="flex-1 px-6 py-3 border border-border rounded-lg hover:bg-muted">
                Edit Session
              </button>
              <button className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
                Delete Session
              </button>
            </>
          ) : (
            <>
              <button className="flex-1 px-6 py-3 border border-border rounded-lg hover:bg-muted">
                Leave Session
              </button>
              <button className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
                RSVP
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
