import { SessionDetails } from "@/components/sessions/session-details";

interface SessionDetailsPageProps {
  params: {
    id: string;
  };
}

export default function SessionDetailsPage({
  params,
}: SessionDetailsPageProps) {
  return <SessionDetails sessionId={params.id} />;
}
