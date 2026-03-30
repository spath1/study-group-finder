import { SessionDetails } from "@/components/sessions/session-details";

export default function SessionDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Session Details</h1>
        <p className="text-muted-foreground mt-1">
          View and manage this study session
        </p>
      </div>

      <SessionDetails sessionId={params.id} />
    </div>
  );
}
