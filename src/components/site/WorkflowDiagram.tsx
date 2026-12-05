import { cn } from "@/lib/utils";

/** Vertical chain of automation nodes joined by animated connections. */
export function WorkflowDiagram({ steps, className }: { steps: string[]; className?: string }) {
  return (
    <ol className={cn("flex flex-col", className)} aria-label="Workflow diagram">
      {steps.map((step, i) => (
        <li key={step} className="flex flex-col">
          <div className="flex items-center gap-4 rounded-2xl border border-on-navy/10 bg-navy-2 px-4 py-3 transition-shadow hover:shadow-glow">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-cyan font-display text-sm font-bold text-navy">
              {i + 1}
            </span>
            <span className="font-medium text-on-navy">{step}</span>
          </div>
          {i < steps.length - 1 && (
            <svg
              viewBox="0 0 2 28"
              className="ml-[2.05rem] h-7 w-0.5 text-cyan"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="28"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 8"
                className="flow-line"
              />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
