"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteSession,
  leaveSession,
  rsvpToSession,
  uploadSessionNotes,
} from "@/app/actions";
import { createClient } from "@/lib/supabase/client";
import {
  DisplaySession,
  enrichSessionRows,
  getSessionSelect,
  JoinedSessionRow,
  mapSession,
} from "@/lib/session-mapper";

interface SessionDetailsProps {
  sessionId: string;
}

type SessionFile = {
  id: string;
  file_name: string | null;
  file_url: string | null;
  file_type: string | null;
  created_at: string | null;
};

export function SessionDetails({ sessionId }: SessionDetailsProps) {
  const router = useRouter();
  const [session, setSession] = useState<DisplaySession | null>(null);
  const [sessionFiles, setSessionFiles] = useState<SessionFile[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploadingFiles, setIsUploadingFiles] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchSession = async () => {
      const supabase = createClient();
      setIsLoading(true);
      setErrorMessage(null);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      setCurrentUserId(user?.id ?? null);

      const { data, error } = await supabase
        .from("study_sessions")
        .select(getSessionSelect())
        .eq("id", sessionId)
        .single();

      if (error || !data) {
        setSession(null);
        setIsLoading(false);
        return;
      }

      const row = data as unknown as JoinedSessionRow;
      const [{ data: profiles }, { data: rsvps }, { data: courses }] = await Promise.all([
        row.created_by
          ? supabase.from("profiles").select("user_id, full_name").eq("user_id", row.created_by)
          : Promise.resolve({ data: [] }),
        supabase.from("rsvps").select("session_id").eq("session_id", row.id),
        row.course_id
          ? supabase.from("courses").select("id, course_code").eq("id", row.course_id)
          : Promise.resolve({ data: [] }),
      ]);

      setSession(
        mapSession(
          enrichSessionRows([row], profiles ?? [], rsvps ?? [], courses ?? [])[0]
        )
      );

      const { data: files } = await supabase
        .from("file_metadata")
        .select("id, file_name, file_url, file_type, created_at")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: false });

      setSessionFiles(files ?? []);
      setIsLoading(false);
    };

    fetchSession();
  }, [sessionId]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-muted-foreground">Loading session...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-muted-foreground">Session not found.</p>
      </div>
    );
  }

  const isCreator = session.creatorId === currentUserId;

  const handleDelete = async () => {
    setErrorMessage(null);
    const result = await deleteSession(session.id);
    if (result?.error) {
      setErrorMessage(result.error);
    }
  };

  const handleRSVP = async () => {
    setErrorMessage(null);
    const result = await rsvpToSession(session.id);
    if (result?.error) {
      setErrorMessage(result.error);
      return;
    }
    router.refresh();
    setMessage("Successfully joined the session!");
    setTimeout(() => setMessage(null), 3000); // Clear message after 3 seconds
  };

  const handleLeave = async () => {
    setErrorMessage(null);
    const result = await leaveSession(session.id);
    if (result?.error) {
      setErrorMessage(result.error);
      return;
    }
    router.refresh();
    setMessage("Successfully left the session.");
    setTimeout(() => setMessage(null), 3000); // Clear message after 3 seconds
  };

  const reloadSessionFiles = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("file_metadata")
      .select("id, file_name, file_url, file_type, created_at")
      .eq("session_id", session.id)
      .order("created_at", { ascending: false });

    setSessionFiles(data ?? []);
  };

  const handleFileUpload = async () => {
    if (!selectedFiles.length) {
      setErrorMessage("Choose at least one file to upload.");
      return;
    }

    setErrorMessage(null);
    setIsUploadingFiles(true);

    const formData = new FormData();
    for (const file of selectedFiles) {
      formData.append("study_notes", file);
    }

    const result = await uploadSessionNotes(session.id, formData);
    if (result?.error) {
      setErrorMessage(result.error);
      setIsUploadingFiles(false);
      return;
    }

    setSelectedFiles([]);
    await reloadSessionFiles();
    router.refresh();
    setIsUploadingFiles(false);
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

      {errorMessage && (
        <p className="text-red-500 text-sm mb-4">{errorMessage}</p>
      )}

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
            <p className="text-muted-foreground">
              {session.time}
              {session.endTime ? ` - ${session.endTime}` : ""}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">Location</h3>
            <p className="text-muted-foreground">{session.location}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Created By
            </h3>
            <p className="text-muted-foreground">{session.host}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">
              Attendance
            </h3>
            <p className="text-muted-foreground">
              {session.attendees} / {session.maxAttendees || "unlimited"} attending
            </p>
          </div>
        </div>
        
        <div>
          {message}
        </div>

        <div className="flex gap-4 pt-6 border-t border-border">
          {isCreator ? (
            <button
              type="button"
              onClick={handleDelete}
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-md"
            >
              Delete Session
            </button>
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

      <div className="bg-white rounded-xl border border-border p-8 shadow-sm space-y-4 mt-6">
        <div>
          <h3 className="text-xl font-semibold text-foreground">
            Study Notes
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Upload and view small TXT, Markdown, or PDF files for this session.
          </p>
        </div>

        <div className="space-y-3">
          {sessionFiles.length ? (
            sessionFiles.map((file) => (
              <a
                key={file.id}
                href={file.file_url ?? "#"}
                target="_blank"
                rel="noreferrer"
                className="block border border-border rounded-lg px-4 py-3 hover:bg-muted transition-colors"
              >
                <span className="font-medium text-foreground">
                  {file.file_name ?? "Study note"}
                </span>
                {file.file_type && (
                  <span className="block text-sm text-muted-foreground">
                    {file.file_type}
                  </span>
                )}
              </a>
            ))
          ) : (
            <p className="text-muted-foreground">No study notes uploaded yet.</p>
          )}
        </div>

        <div className="pt-4 border-t border-border space-y-3">
          <input
            type="file"
            multiple
            accept=".txt,.md,.pdf,text/plain,text/markdown,application/pdf"
            onChange={(event) =>
              setSelectedFiles(Array.from(event.target.files ?? []))
            }
            className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            type="button"
            onClick={handleFileUpload}
            disabled={isUploadingFiles}
            className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-md disabled:opacity-60"
          >
            {isUploadingFiles ? "Uploading..." : "Upload Study Notes"}
          </button>
        </div>
      </div>
    </div>
  );
}
