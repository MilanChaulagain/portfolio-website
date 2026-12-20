import { ArrowRight, Cpu, Database, FlaskConical, Server } from "lucide-react";
import { Link } from "react-router-dom";
import { currentToolkit, expertiseAreas } from "@/data/portfolio";

const icons = {
  server: Server,
  cpu: Cpu,
  database: Database,
  research: FlaskConical
};

const destinations: Record<string, { href: string; label: string; route?: boolean }> = {
  "Backend Engineering": {
    href: "/docs/backend",
    label: "Explore backend notes",
    route: true
  },
  "AI Engineering": {
    href: "#lab-topic-ai-agents-and-workflows",
    label: "Explore AI interests"
  },
  "Data Engineering": {
    href: "#lab-topic-data-pipelines",
    label: "Explore data interests"
  },
  "Applied Research": {
    href: "#lab-topic-software-architecture",
    label: "Explore research interests"
  }
};

const Expertise = () => (
  <section id="expertise" className="scroll-mt-24 border-y border-border/60 px-6 py-24 md:px-8 lg:py-28">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-primary">
            WHAT I’M EXPLORING
          </p>
          <h2 className="max-w-2xl font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
            A few directions I keep coming back to.
          </h2>
        </div>
        <p className="max-w-lg leading-7 text-muted-foreground md:justify-self-end">
          These are interests, not claims of expertise. I’m learning by building, reading, and
          asking better questions.
        </p>
      </div>

      <div className="grid gap-x-10 md:grid-cols-2">
        {expertiseAreas.map((area) => {
          const Icon = icons[area.icon];
          const destination = destinations[area.title];
          return (
            <article key={area.number} className="border-t border-border/70 py-6 sm:py-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-primary/5 text-primary">
                <Icon size={18} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{area.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                {area.description}
              </p>
              {area.profileTools.length > 0 && (
                <p className="mt-4 text-xs leading-6 text-muted-foreground">
                  <span className="font-medium text-foreground/80">On my profile:</span>{" "}
                  {area.profileTools.join(" · ")}
                </p>
              )}
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                <span className="font-medium text-foreground/80">Exploring:</span>{" "}
                {area.exploration.join(" · ")}
              </p>
              {destination.route ? (
                <Link
                  to={destination.href}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {destination.label} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href={destination.href}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {destination.label} <ArrowRight size={15} aria-hidden="true" />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Expertise;
