import { UserRound } from "lucide-react";

import { profile } from "@/content/site";
import { cn } from "@/lib/utils";

/** The headshot, or an initials placeholder until one is supplied in src/content/site.ts. */
export function Portrait({ className, priority }: { className?: string; priority?: boolean }) {
  if (profile.image) {
    return (
      <img
        src={profile.image}
        alt={`Portrait of ${profile.name}, ${profile.titles[0] ?? ""}`}
        width={800}
        height={1000}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className={cn("size-full object-cover object-top", className)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Photo placeholder for ${profile.name}`}
      className={cn(
        "flex size-full flex-col items-center justify-center gap-3 text-on-navy",
        className,
      )}
    >
      <UserRound className="size-24 opacity-70" strokeWidth={1.2} aria-hidden="true" />
      <span className="font-display text-4xl font-bold tracking-widest">{profile.initials}</span>
    </div>
  );
}
