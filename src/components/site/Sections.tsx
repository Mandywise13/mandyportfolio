import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";

import {
  aboutHighlights,
  education,
  experience,
  profile,
  projects,
  projectsIntro,
  services,
  skillGroups,
  type Project,
} from "@/content/site";

import { Portrait } from "./Portrait";
import { Badge, Container, Reveal, SectionLabel, TopicIcon } from "./ui";
import { WorkflowDiagram } from "./WorkflowDiagram";

export function About() {
  return (
    <section id="about" className="bg-surface py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionLabel>About Me</SectionLabel>
          <div className="mt-6 aspect-[4/5] max-w-xs overflow-hidden rounded-3xl bg-arch shadow-card">
            <Portrait />
          </div>
          <p className="mt-5 font-display text-lg font-semibold text-primary">{profile.name}</p>
          <p className="text-sm text-muted-foreground">{profile.location}</p>
        </Reveal>
        <div className="lg:col-span-8">
          <Reveal>
            <h2 className="text-3xl font-semibold leading-tight text-primary text-balance sm:text-4xl lg:text-[2.6rem]">
              {profile.bio[0]}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed">
              {profile.bio.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {aboutHighlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 100}>
                <div className="h-full rounded-3xl bg-card p-6 shadow-card transition-transform hover:-translate-y-1">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-navy text-cyan">
                    <TopicIcon name={h.icon} className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-primary">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{h.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionLabel>Experience</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold text-primary sm:text-4xl">Work Experience</h2>
        </Reveal>
        <ol className="mt-12 space-y-6">
          {experience.map((job, i) => (
            <li key={job.company}>
              <Reveal delay={i * 100}>
                <article className="grid gap-6 rounded-3xl border border-border bg-card p-6 transition-shadow hover:shadow-card sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="font-display text-5xl font-bold text-cyan-strong">{job.year}</p>
                    <h3 className="mt-3 text-xl font-semibold text-primary">{job.jobTitle}</h3>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">{job.company}</p>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="leading-relaxed">{job.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {job.technologies.map((t) => (
                        <li key={t}>
                          <Badge>{t}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative isolate bg-navy py-20 text-on-navy lg:py-28">
      <div className="absolute inset-0 -z-10 bg-dots opacity-40" aria-hidden="true" />
      <Container>
        <Reveal>
          <SectionLabel onNavy>Skills</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
            Tools and expertise I bring to every project
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.title}
              delay={i * 80}
              className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <div className="group h-full rounded-3xl border border-on-navy/10 bg-navy-2 p-6 transition-all hover:-translate-y-1 hover:shadow-glow">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-cyan/15 text-cyan transition-colors group-hover:bg-cyan group-hover:text-navy">
                    <TopicIcon name={group.icon} className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <li key={s}>
                      <Badge onNavy>{s}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-surface py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionLabel>Services</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-primary sm:text-4xl">
            How I can help your business
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <article className="flex h-full flex-col rounded-3xl bg-card p-7 shadow-card transition-transform hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy text-cyan">
                    <TopicIcon name={service.icon} className="size-6" />
                  </span>
                  <span className="font-display text-3xl font-bold text-border" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-primary">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{service.description}</p>
                {service.tags && (
                  <div className="mt-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {service.tagsLabel}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {service.tags.map((t) => (
                        <li key={t}>
                          <Badge>{t}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <Link
                  to="/"
                  hash="contact"
                  search={{ service: service.title }}
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-cyan-strong hover:text-primary"
                >
                  {service.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      {project.businessProblem && (
        <div>
          <h4 className="text-sm font-semibold text-cyan">Business Problem</h4>
          <p className="mt-1 text-sm leading-relaxed text-on-navy-muted">
            {project.businessProblem}
          </p>
        </div>
      )}
      {project.solution && (
        <div>
          <h4 className="text-sm font-semibold text-cyan">Solution</h4>
          <p className="mt-1 text-sm leading-relaxed text-on-navy-muted">{project.solution}</p>
        </div>
      )}
      {project.keyOutcomes && project.keyOutcomes.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-cyan">Key Outcomes</h4>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-on-navy-muted">
            {project.keyOutcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const wide = project.featured === true;
  return (
    <article
      className={
        "overflow-hidden rounded-3xl bg-navy text-on-navy shadow-card " +
        (wide ? "grid lg:col-span-2 lg:grid-cols-2" : "flex flex-col")
      }
    >
      {project.image && (
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="flex h-64 items-center justify-center border-b border-on-navy/10 bg-surface p-4 sm:h-72"
          aria-label={`View ${project.title} case study`}
        >
          <img
            src={project.image.url}
            alt={project.image.alt}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </Link>
      )}
      <div className="flex flex-col gap-5 p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          {wide && (
            <span className="rounded-full bg-cyan px-3 py-1 text-xs font-semibold text-navy">
              Featured
            </span>
          )}
          <Badge onNavy>{project.category}</Badge>
        </div>
        <div>
          <h3 className="text-2xl font-semibold sm:text-3xl">{project.title}</h3>
          <p className="mt-2 text-sm font-medium text-cyan">{project.subtitle}</p>
        </div>
        <p className="leading-relaxed text-on-navy-muted">{project.description}</p>
        <ProjectDetails project={project} />
        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((t) => (
            <li key={t}>
              <Badge onNavy>{t}</Badge>
            </li>
          ))}
        </ul>
        {project.note && (
          <p className="flex gap-2 rounded-2xl border border-on-navy/10 bg-on-navy/5 p-4 text-xs leading-relaxed text-on-navy-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
            {project.note}
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-cyan px-6 text-sm font-semibold text-navy transition-colors hover:bg-on-navy"
          >
            View Case Study
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-on-navy/25 px-6 text-sm font-semibold transition-colors hover:border-cyan hover:text-cyan"
            >
              View Project
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      {wide && (
        <div className="relative isolate border-t border-on-navy/10 bg-navy-deep p-7 sm:p-10 lg:border-l lg:border-t-0">
          <div className="absolute inset-0 -z-10 bg-dots opacity-40" aria-hidden="true" />
          <p className="text-xs font-medium uppercase tracking-wider text-cyan">Workflow</p>
          <WorkflowDiagram steps={project.diagram} className="mt-6" />
        </div>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionLabel>Projects</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold text-primary sm:text-4xl">
            {projectsIntro.title}
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed">{projectsIntro.description}</p>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <Reveal key={project.slug} className={project.featured ? "lg:col-span-2" : ""}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="bg-surface py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionLabel>Education</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold text-primary sm:text-4xl">
            Education & Certifications
          </h2>
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {education.map((item, i) => (
            <li key={item.course}>
              <Reveal delay={(i % 2) * 100} className="h-full">
                <div className="flex h-full gap-5 rounded-3xl bg-card p-6 shadow-card transition-transform hover:-translate-y-1">
                  <span className="inline-flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-lg font-bold text-cyan">
                    {item.year}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-primary">{item.course}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
                    {item.tools.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tools covered">
                        {item.tools.map((t) => (
                          <li key={t}>
                            <Badge>{t}</Badge>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
