import { MapPin } from "lucide-react";

import { hero, profile } from "@/content/site";

import { Portrait } from "./Portrait";
import { Container, PillLink } from "./ui";

function NetworkGraphic() {
  const nodes: [number, number][] = [
    [60, 80],
    [210, 40],
    [330, 150],
    [140, 210],
    [420, 60],
    [520, 190],
  ];
  const links: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 3],
    [3, 2],
    [1, 4],
    [4, 5],
    [2, 5],
  ];
  return (
    <svg
      viewBox="0 0 580 260"
      className="pointer-events-none absolute -right-20 top-10 hidden w-[36rem] text-cyan opacity-40 md:block"
      aria-hidden="true"
    >
      {links.map(([a, b], i) => {
        const from = nodes[a];
        const to = nodes[b];
        if (!from || !to) return null;
        return (
          <line
            key={i}
            x1={from[0]}
            y1={from[1]}
            x2={to[0]}
            y2={to[1]}
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 8"
            className="flow-line"
          />
        );
      })}
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="5"
          fill="currentColor"
          className="node-pulse"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy text-on-navy">
      <div className="absolute inset-0 -z-10 bg-dots opacity-60" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-64 bg-linear-to-t from-navy-deep to-transparent"
        aria-hidden="true"
      />
      <NetworkGraphic />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 select-none bg-linear-to-b from-on-navy/15 to-transparent bg-clip-text text-center font-display text-[21vw] font-bold leading-none tracking-tighter text-transparent lg:top-6 lg:text-[15rem]"
      >
        {hero.ghostWord}
      </p>

      <Container className="grid gap-10 pt-14 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pt-24">
        <div className="lg:col-span-5 lg:pb-16">
          <p className="text-lg text-on-navy-muted">
            Hey, I'm <span className="font-semibold text-on-navy">{profile.name}</span>.
          </p>
          <p className="mt-1 text-sm font-medium text-cyan">{profile.title}</p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] text-balance sm:text-5xl lg:text-[2.9rem]">
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-on-navy-muted">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink hash="projects">View My Work</PillLink>
            <PillLink hash="contact" variant="ghost">
              Let's Work Together
            </PillLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:col-span-4">
          <span className="float-soft absolute -left-4 top-[64%] z-10 -rotate-12 rounded-full bg-on-navy px-5 py-2.5 text-sm font-medium text-navy shadow-card sm:-left-10">
            AI Agents
          </span>
          <span
            className="float-soft absolute -right-2 top-[47%] z-10 rotate-12 rounded-full bg-on-navy px-5 py-2.5 text-sm font-medium text-navy shadow-card sm:-right-8"
            style={{ animationDelay: "1.5s" }}
          >
            Workflow Automation
          </span>
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-arch">
            <Portrait priority />
            <div
              className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-navy-deep/80 to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1 lg:pb-16">
          <div className="rounded-3xl bg-on-navy p-5 text-navy shadow-card">
            <p className="text-xs font-medium uppercase tracking-wider text-cyan-strong">
              What I do
            </p>
            <ul className="mt-3 space-y-1.5 text-sm font-medium">
              {profile.titles.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-on-navy/15 bg-on-navy/5 p-5 backdrop-blur-sm">
            <p className="text-xs font-medium uppercase tracking-wider text-cyan">Based in</p>
            <p className="mt-3 flex items-center gap-2 text-sm font-medium">
              <MapPin className="size-4 shrink-0 text-cyan" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </div>
      </Container>

      <div className="relative border-t border-on-navy/10 bg-navy-deep/70">
        <Container>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 text-sm text-on-navy-muted lg:justify-between">
            {hero.specializations.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
