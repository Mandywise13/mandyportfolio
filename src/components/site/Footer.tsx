import { Link } from "@tanstack/react-router";

import { contact, footer, profile } from "@/content/site";

import { BrandMark } from "./Header";
import { Container } from "./ui";

const links = ["Home", "About", "Services", "Experience", "Projects", "Contact"];

export function Footer() {
  return (
    <footer className="bg-navy-deep py-12 text-on-navy">
      <Container className="grid gap-10 md:grid-cols-2">
        <div>
          <BrandMark />
          <p className="mt-3 text-sm text-cyan">{profile.title}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-on-navy-muted">
            {footer.tagline}
          </p>
        </div>
        <nav aria-label="Footer" className="md:justify-self-end">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm text-on-navy-muted sm:grid-cols-4">
            {links.map((label) => (
              <li key={label}>
                <Link to="/" hash={label.toLowerCase()} className="hover:text-cyan">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={contact.github} target="_blank" rel="noreferrer" className="hover:text-cyan">
                GitHub
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
      </Container>
      <Container>
        <p className="mt-10 border-t border-on-navy/10 pt-6 text-xs text-on-navy-muted">
          {footer.copyright}
        </p>
      </Container>
    </footer>
  );
}
