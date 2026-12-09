import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { contact, contactCtas, serviceOptions } from "@/content/site";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, type ContactInput } from "@/lib/contact.schema";
import { deliverContact, sendContactEmail } from "@/lib/emailjs";

import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./BrandIcons";
import { Container, Reveal, SectionLabel } from "./ui";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan focus:outline-2 focus:outline-cyan/40 aria-invalid:border-destructive";

type Errors = Partial<Record<string, string>>;

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-primary">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (Optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm({ service }: { service: string | undefined }) {
  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: (input: ContactInput) =>
      deliverContact(
        () => send({ data: input }),
        // Bots fill the hidden field; they get no email, like they get no saved message.
        () => (input.website === "" ? sendContactEmail(input) : Promise.resolve()),
      ),
  });
  const [errors, setErrors] = useState<Errors>({});
  const preselected = service && serviceOptions.includes(service) ? service : "";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value : "";
    };
    const parsed = contactSchema.safeParse({
      name: text("name"),
      email: text("email"),
      company: text("company"),
      service: text("service"),
      projectDescription: text("projectDescription"),
      budget: text("budget"),
      message: text("message"),
      website: text("website"),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  }

  if (mutation.isSuccess) {
    return (
      <div role="status" className="flex flex-col items-center py-16 text-center">
        <CheckCircle2 className="size-14 text-cyan-strong" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-semibold text-primary">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed">
          Thank you for reaching out. Your message has been received.
        </p>
        <button
          type="button"
          onClick={() => mutation.reset()}
          className="mt-6 text-sm font-semibold text-cyan-strong hover:text-primary"
        >
          Send another message
        </button>
      </div>
    );
  }

  const attrs = (id: string) => ({
    id,
    name: id,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id="name" label="Name" error={errors["name"]}>
        <input
          {...attrs("name")}
          type="text"
          autoComplete="name"
          maxLength={100}
          className={inputClass}
        />
      </Field>
      <Field id="email" label="Email" error={errors["email"]}>
        <input
          {...attrs("email")}
          type="email"
          autoComplete="email"
          maxLength={255}
          className={inputClass}
        />
      </Field>
      <Field id="company" label="Company/Organization" optional error={errors["company"]}>
        <input
          {...attrs("company")}
          type="text"
          autoComplete="organization"
          maxLength={150}
          className={inputClass}
        />
      </Field>
      <Field id="service" label="Service Required" error={errors["service"]}>
        <select
          {...attrs("service")}
          key={preselected}
          defaultValue={preselected}
          className={inputClass}
        >
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field
          id="projectDescription"
          label="Project Description"
          error={errors["projectDescription"]}
        >
          <textarea
            {...attrs("projectDescription")}
            rows={4}
            maxLength={2000}
            className={inputClass}
          />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="budget" label="Budget/Project Scope" optional error={errors["budget"]}>
          <input {...attrs("budget")} type="text" maxLength={200} className={inputClass} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id="message" label="Message" optional error={errors["message"]}>
          <textarea {...attrs("message")} rows={3} maxLength={2000} className={inputClass} />
        </Field>
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {mutation.isError && (
        <p role="alert" className="text-sm text-destructive sm:col-span-2">
          Your message could not be sent. Please try again, or reach me by email or WhatsApp.
        </p>
      )}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-navy px-8 text-sm font-semibold text-on-navy transition-colors hover:bg-navy-2 disabled:opacity-60 sm:w-auto"
        >
          {mutation.isPending ? "Sending…" : "Send Message"}
        </button>
      </div>
    </form>
  );
}

export function Contact({ service }: { service: string | undefined }) {
  const details = [
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Phone", value: contact.phoneDisplay, href: `tel:${contact.phone}` },
    {
      icon: WhatsappIcon,
      label: "WhatsApp",
      value: contact.phoneDisplay,
      href: contact.whatsappUrl,
    },
  ];
  return (
    <section id="contact" className="relative isolate bg-navy py-20 text-on-navy lg:py-28">
      <div className="absolute inset-0 -z-10 bg-dots opacity-40" aria-hidden="true" />
      <Container className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionLabel onNavy>Contact</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
            {contact.title}
          </h2>
          <p className="mt-5 leading-relaxed text-on-navy-muted">{contact.description}</p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="What do you need?">
            {contactCtas.map((cta) => (
              <li key={cta.label}>
                <Link
                  to="/"
                  hash="contact"
                  search={{ service: cta.service }}
                  resetScroll={false}
                  className={
                    "inline-flex rounded-full border px-4 py-2 text-sm font-medium transition-colors " +
                    (service === cta.service
                      ? "border-cyan bg-cyan text-navy"
                      : "border-on-navy/20 text-on-navy hover:border-cyan hover:text-cyan")
                  }
                >
                  {cta.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-10 space-y-4">
            {details.map((d) => (
              <li key={d.label}>
                <a
                  href={d.href}
                  {...(d.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-cyan/15 text-cyan transition-colors group-hover:bg-cyan group-hover:text-navy">
                    <d.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-on-navy-muted">{d.label}</span>
                    <span className="block truncate font-medium group-hover:text-cyan">
                      {d.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
            <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-cyan/15 text-cyan">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-on-navy-muted">Location</span>
                <span className="block font-medium">{contact.location}</span>
              </span>
            </li>
          </ul>

          <div className="mt-8 flex gap-3">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex size-11 items-center justify-center rounded-full border border-on-navy/20 transition-colors hover:border-cyan hover:text-cyan"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex size-11 items-center justify-center rounded-full border border-on-navy/20 transition-colors hover:border-cyan hover:text-cyan"
            >
              <LinkedinIcon className="size-5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="rounded-3xl bg-card p-6 text-foreground shadow-card sm:p-10">
            <ContactForm service={service} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
