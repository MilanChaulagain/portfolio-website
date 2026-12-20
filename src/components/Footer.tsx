import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { profile } from "@/data/portfolio";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Knowledge Hub", href: "/docs/backend" },
  { label: "Lab", href: "#lab" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" }
];

const Footer = () => {
  const location = useLocation();

  return (
    <footer className="border-t border-border/70 bg-card/30 px-6 py-10 md:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <a
            href={location.pathname === "/" ? "#home" : "/#home"}
            className="text-lg font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Milan <span className="text-primary">Chaulagain</span>
          </a>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            Exploring software engineering, AI, and data systems—one thoughtful build at a time.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3 md:justify-end">
          {footerLinks.map((link) => (
            link.href === "/docs/backend" ? (
              <Link
                key={link.href}
                to="/docs/backend"
                aria-current={location.pathname.startsWith("/docs") ? "page" : undefined}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={location.pathname === "/" ? link.href : `/${link.href}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </a>
            )
          ))}
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-5 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Built with curiosity.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Linkedin size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </div>
    </footer>
  );
};

export default Footer;
