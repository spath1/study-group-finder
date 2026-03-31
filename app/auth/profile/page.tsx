import { ProfilePage } from "@/components/auth/profile";
import { Navbar } from "@/components/navbar";

export default function Page() {
  return (
    <div className="min-h-screen w-screen">
      <Navbar />

      <ProfilePage />
    </div>
  );
}
