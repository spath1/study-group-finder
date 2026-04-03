import Link from "next/link";
import { Calendar, Clock, MapPin, Video, Users, Eye } from "lucide-react";

interface Session {
  id: string;
  title: string;
  course: string;
  type: "online" | "in-person";
  host: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees?: number;
}

interface SessionCardProps {
  session: Session;
  showRSVP?: boolean;
  onRSVP?: (id: string) => void;
}

export function SessionCard({
  session,
  showRSVP = true,
  onRSVP,
}: SessionCardProps) {
  const handleRSVP = () => {
    if (onRSVP) {
      onRSVP(session.id);
    } else {
      console.log("RSVP clicked for session:", session.id);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
      
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-1">
            {session.title}
          </h3>
          <p className="text-sm text-primary font-medium">
            {session.course}
          </p>
        </div>

        <div
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            session.type === "online"
              ? "bg-accent/30 text-accent-foreground"
              : "bg-primary/10 text-primary"
          }`}
        >
          {session.type === "online" ? "Online" : "In-Person"}
        </div>
      </div>

      {/* Host */}
      <p className="text-sm text-muted-foreground mb-4">
        Hosted by{" "}
        <span className="text-foreground font-medium">
          {session.host}
        </span>
      </p>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-foreground">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span>
            {new Date(session.date).toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-foreground">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span>{session.time}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-foreground">
          {session.type === "online" ? (
            <Video className="w-4 h-4 text-muted-foreground" />
          ) : (
            <MapPin className="w-4 h-4 text-muted-foreground" />
          )}
          <span className="truncate">{session.location}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-foreground">
          <Users className="w-4 h-4 text-muted-foreground" />
          <span>
            {session.attendees}
            {session.maxAttendees
              ? ` / ${session.maxAttendees}`
              : ""}{" "}
            attendees
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t border-border">
        {showRSVP && (
          <button
            type="button"
            onClick={handleRSVP}
            className="flex-1 bg-accent text-accent-foreground py-2 rounded-lg hover:bg-accent/80 transition-colors"
          >
            RSVP
          </button>
        )}

        <Link
          href={`/sessions/${session.id}`}
          className="flex-1 border border-border text-foreground py-2 rounded-lg hover:bg-muted transition-colors flex items-center justify-center gap-2"
        >
          <Eye className="w-4 h-4" />
          <span>View Details</span>
        </Link>
      </div>
    </div>
  );
}
