import { SessionDetails } from "@/components/sessions/session-details";

interface SessionDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SessionDetailsPage({
  params,
}: SessionDetailsPageProps) {
  const { id } = await params;

  return <SessionDetails sessionId={id} />;
}
