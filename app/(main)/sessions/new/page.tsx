import { CreateSessionForm } from "@/components/sessions/create-session-form";

export default function NewSessionPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Create Study Session</h1>
        <p className="text-muted-foreground mt-1">
          Organize a study session for your course
        </p>
      </div>
      <CreateSessionForm />
    </div>
  );
}
