import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Cloud,
  GraduationCap,
  LayoutDashboard,
  Plug,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  automation: Workflow,
  analytics: BarChart3,
  optimization: TrendingUp,
  integration: Plug,
  cloud: Cloud,
  agent: Bot,
  dashboard: LayoutDashboard,
  training: GraduationCap,
};

export function TopicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function SectionLabel({ children, onNavy }: { children: ReactNode; onNavy?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-sm font-medium",
        onNavy ? "text-cyan" : "text-cyan-strong",
      )}
    >
      <Sparkles className="size-4" aria-hidden="true" />
      {children}
    </p>
  );
}

export function Badge({ children, onNavy }: { children: ReactNode; onNavy?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        onNavy
          ? "border-on-navy/15 bg-on-navy/5 text-on-navy"
          : "border-border bg-surface text-primary",
      )}
    >
      {children}
    </span>
  );
}

const pillStyles = {
  accent: {
    body: "bg-cyan text-navy group-hover:bg-on-navy",
    dot: "bg-cyan text-navy group-hover:bg-on-navy",
  },
  dark: {
    body: "bg-navy text-on-navy group-hover:bg-navy-2",
    dot: "bg-navy text-on-navy group-hover:bg-navy-2",
  },
  ghost: {
    body: "border border-on-navy/25 text-on-navy group-hover:border-cyan group-hover:text-cyan",
    dot: "border border-on-navy/25 text-on-navy group-hover:border-cyan group-hover:text-cyan",
  },
} as const;

/** Pill button with a detached arrow circle, linking to a section of the home page. */
export function PillLink({
  children,
  hash,
  service,
  variant = "accent",
  className,
}: {
  children: ReactNode;
  hash: string;
  service?: string;
  variant?: keyof typeof pillStyles;
  className?: string;
}) {
  const style = pillStyles[variant];
  return (
    <Link
      to="/"
      hash={hash}
      {...(service ? { search: { service } } : {})}
      className={cn(
        "group inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex h-12 items-center rounded-full px-5 text-sm font-semibold transition-colors",
          style.body,
        )}
      >
        {children}
      </span>
      <span
        className={cn(
          "inline-flex size-12 items-center justify-center rounded-full transition-all group-hover:translate-x-1",
          style.dot,
        )}
      >
        <ArrowRight className="size-5" aria-hidden="true" />
      </span>
    </Link>
  );
}
