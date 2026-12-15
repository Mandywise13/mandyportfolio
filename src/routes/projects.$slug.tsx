import { Link, createFileRoute, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Badge, Container, PillLink, SectionLabel } from "@/components/site/ui";
import { WorkflowDiagram } from "@/components/site/WorkflowDiagram";
import { projects } from "@/content/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const title = `${project.title} - Case Study | Isoughie Mandela Daniel`;
    return {
      meta: [
        { title },
        { name: "description", content: project.description },
        { property: "og:title", content: title },
        { property: "og:description", content: project.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudy,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectError,
});

function BackLink() {
  return (
    <Link
      to="/"
      hash="projects"
      className="inline-flex items-center gap-2 text-sm font-medium text-on-navy-muted hover:text-cyan"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to projects
    </Link>
  );
}

function Message({ heading, text }: { heading: string; text: string }) {
  return (
    <>
      <Header />
      <main className="bg-navy py-28 text-on-navy">
        <Container>
          <h1 className="text-3xl font-semibold">{heading}</h1>
          <p className="mt-3 text-on-navy-muted">{text}</p>
          <div className="mt-8">
            <BackLink />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

function ProjectNotFound() {
  return <Message heading="Project not found" text="This case study doesn't exist or has moved." />;
}

function ProjectError({ error }: ErrorComponentProps) {
  console.error(error);
  return <Message heading="This case study didn't load" text="Please try again in a moment." />;
}

function CaseStudy() {
  const { project } = Route.useLoaderData();
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate bg-navy py-16 text-on-navy lg:py-24">
          <div className="absolute inset-0 -z-10 bg-dots opacity-50" aria-hidden="true" />
          <Container>
            <BackLink />
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full bg-cyan px-3 py-1 text-xs font-semibold text-navy">
                Case Study
              </span>
              <Badge onNavy>{project.category}</Badge>
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg font-medium text-cyan">{project.subtitle}</p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-on-navy-muted">
              {project.description}
            </p>
          </Container>
        </section>

        {project.image && (
          <section className="bg-surface py-12 lg:py-16">
            <Container>
              <img
                src={project.image.url}
                alt={project.image.alt}
                className="mx-auto max-h-[42rem] w-full object-contain"
              />
              <a
                href={project.image.url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-strong hover:text-primary"
              >
                View full-size workflow
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Container>
          </section>
        )}

        {(project.businessProblem || project.solution || project.keyOutcomes) && (
          <section className="py-16">
            <Container className="grid gap-8 md:grid-cols-3">
              {project.businessProblem && (
                <div>
                  <h2 className="text-xl font-semibold text-primary">Business Problem</h2>
                  <p className="mt-3 leading-relaxed">{project.businessProblem}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <h2 className="text-xl font-semibold text-primary">Solution</h2>
                  <p className="mt-3 leading-relaxed">{project.solution}</p>
                </div>
              )}
              {project.keyOutcomes && (
                <div>
                  <h2 className="text-xl font-semibold text-primary">Key Outcomes</h2>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    {project.keyOutcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              )}
            </Container>
          </section>
        )}

        <section className="bg-surface py-16 lg:py-24">
          <Container className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionLabel>How it works</SectionLabel>
              <h2 className="mt-4 text-3xl font-semibold text-primary">
                The workflow, step by step
              </h2>
              <ol className="mt-8 space-y-4">
                {project.workflow.map((step) => (
                  <li
                    key={step.step}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-3xl bg-card p-6 shadow-card"
                  >
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy font-display text-lg font-bold text-cyan">
                      {String(step.step).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-navy p-7 text-on-navy shadow-card">
                <p className="text-xs font-medium uppercase tracking-wider text-cyan">
                  Workflow diagram
                </p>
                <WorkflowDiagram steps={project.diagram} className="mt-6" />
              </div>
              <div className="rounded-3xl bg-card p-7 shadow-card">
                <h2 className="text-lg font-semibold text-primary">Technologies used</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li key={t}>
                      <Badge>{t}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
              {project.note && (
                <p className="flex gap-3 rounded-3xl border border-border bg-card p-6 text-sm leading-relaxed">
                  <Info className="mt-0.5 size-5 shrink-0 text-cyan-strong" aria-hidden="true" />
                  <span>
                    <strong className="text-primary">Important: </strong>
                    {project.note}
                  </span>
                </p>
              )}
            </aside>
          </Container>
        </section>

        <section className="bg-navy py-16 text-on-navy">
          <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-xl text-3xl font-semibold text-balance">
              Have a process you'd like to automate?
            </h2>
            <PillLink hash="contact" service="AI & Workflow Automation">
              Start an Automation Project
            </PillLink>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
