import { ArrowUpRight, Code, Cpu, Database, FlaskConical, Globe, Server, Terminal } from "lucide-react";
import { currentToolkit, expertiseAreas } from "@/data/portfolio";

const icons = {
  server: Server,
  cpu: Cpu,
  database: Database,
  research: FlaskConical
};

const toolkitIcons = [Code, Globe, Server, Terminal];

const Expertise = () => (
  <section id="expertise" className="scroll-mt-24 border-y border-border/60 bg-card/30 px-6 py-24 md:px-8 lg:py-32">
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-primary">
            02 / Areas of focus
          </p>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Systems I want to understand deeply.
          </h2>
        </div>
        <p className="max-w-lg leading-7 text-muted-foreground md:justify-self-end">
          These are directions I’m building toward, not claims of expertise. The technologies
          shown as interests are areas I’m exploring.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {expertiseAreas.map((area) => {
          const Icon = icons[area.icon];

          return (
            <article
              key={area.number}
              className="group rounded-xl border border-border/70 bg-background/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_50px_-30px_hsl(var(--primary)/0.35)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary/60 text-primary">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">{area.number}</span>
              </div>
              <h3 className="mt-7 text-xl font-semibold tracking-tight">{area.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                {area.description}
              </p>

              {area.profileTools.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Currently listed
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {area.profileTools.map((tool) => (
                      <li key={tool} className="rounded-full border border-border px-3 py-1 text-xs text-foreground/80">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {area.profileTools.length > 0 ? "Exploration interests" : "Topics of interest"}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {area.exploration.map((topic) => (
                    <li key={topic} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary/90">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#lab"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Explore my learning <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          );
        })}
      </div>

      <div className="mt-16 border-t border-border/70 pt-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Profile-listed tools
            </p>
            <h3 className="mt-2 text-xl font-semibold">Current toolkit</h3>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            These are the technologies currently listed on the portfolio, not proficiency ratings.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {currentToolkit.map((group, index) => {
            const Icon = toolkitIcons[index];

            return (
              <div key={group.category} className="rounded-xl border border-border/70 bg-background/60 p-5">
                <div className="flex items-center gap-2 text-primary">
                  <Icon size={16} aria-hidden="true" />
                  <h4 className="text-sm font-semibold text-foreground">{group.category}</h4>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-muted-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default Expertise;
