interface SessionDetailsProps {
  sessionId: string;
}

export function SessionDetails({ sessionId }: SessionDetailsProps) {
  return (
    <div>
      <p>Session ID: {sessionId}</p>
    </div>
  );
}
