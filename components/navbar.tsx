import { AuthButton } from "@/components/auth/auth-button";
import { NavLinks } from "@/components/nav-links";
import Link from "next/link";
import { Suspense } from "react";

export function Navbar() {
  return (
    <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16 bg-background">
      <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
        <div className="flex gap-6 items-center">
          <Link href="/sessions" className="font-semibold text-base">
            Patriot Study
          </Link>
          
          <Suspense fallback={null}>
            <NavLinks />
          </Suspense>  
        </div>
        
        <Suspense fallback={null}>
          <AuthButton />
        </Suspense>
      </div>
    </nav>
  );
}
