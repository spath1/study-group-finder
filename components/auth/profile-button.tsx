"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function ProfileButton() {
  const router = useRouter();

  const viewProfile = async () => {

    router.push("/auth/profile");
  };

  return <Button onClick={viewProfile}>View Profile</Button>;
}
