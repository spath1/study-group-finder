"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/sessions", label: "Dashboard" },
  { href: "/sessions/mine", label: "My Sessions" },
  { href: "/sessions/new", label: "Create Session" },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex gap-4 font-normal">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}

          className={cn(
            "transition-colors hover:text-foreground",

            // Highlight the link that is active
            pathname === href ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
