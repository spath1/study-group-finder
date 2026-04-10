import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MySessionsDashboard } from "@/components/sessions/my-sessions-dashboard";

export default async function MySessionsPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/auth/login");
  }

  return <MySessionsDashboard currentUserId={user.id} />;
}
