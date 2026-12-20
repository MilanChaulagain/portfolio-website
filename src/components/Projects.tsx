import { useState } from "react";
import { ArrowUpRight, BookOpen, Code2, Compass, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { projects } from "@/data/portfolio";

const projectIcons = {
  "yatra-nepal": Compass,
  "learning-management-system": BookOpen
};

const Projects = () => {
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);
  const selectedProject = projects.find((project) => project.slug === selectedProjectSlug);

  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24 md:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-primary">
              03 / Selected work
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Built to solve real problems.
            </h2>
          </div>
          <p className="max-w-lg leading-7 text-muted-foreground md:justify-self-end">
            A couple of projects that show how I approach product ideas, implementation, and
            full-stack development.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = projectIcons[project.slug];

            return (
              <article
                key={project.slug}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/60 transition-colors hover:border-primary/40"
              >
                <div className="relative min-h-48 overflow-hidden border-b border-border/60 bg-[radial-gradient(ellipse_at_80%_0%,hsl(var(--primary)/0.14),transparent_58%)] p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      Project file / 0{index + 1}
                    </span>
                    <Icon size={20} className="text-primary" aria-hidden="true" />
                  </div>
                  <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-primary">{project.category}</p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.title}</h3>
                    </div>
                    <Code2 size={36} className="text-foreground/15" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="leading-7 text-muted-foreground">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-border px-3 py-1 text-xs text-foreground/75"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <Button
                      type="button"
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => setSelectedProjectSlug(project.slug)}
                    >
                      Project overview <ArrowUpRight size={16} aria-hidden="true" />
                    </Button>
                    <Button asChild variant="outline" className="border-border bg-transparent">
                      <a href={project.repository} target="_blank" rel="noopener noreferrer">
                        <Github size={16} aria-hidden="true" />
                        Source code
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-xl border border-border/70 bg-card/30 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Live demos and deeper case studies aren’t linked until a verified destination or
            write-up is available.
          </p>
          <a
            href="https://github.com/MilanChaulagain"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            More on GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <Dialog
        open={selectedProject !== undefined}
        onOpenChange={(open) => {
          if (!open) setSelectedProjectSlug(null);
        }}
      >
        {selectedProject && (
          <DialogContent className="max-h-[85vh] overflow-y-auto border-border bg-background sm:max-w-2xl">
            <DialogHeader className="pr-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                {selectedProject.category}
              </p>
              <DialogTitle className="pt-2 text-2xl">{selectedProject.title}</DialogTitle>
              <DialogDescription className="pt-2 leading-6">
                {selectedProject.description}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold">Project scope</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                  {selectedProject.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold">Technology</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((technology) => (
                    <li key={technology} className="rounded-full bg-secondary px-3 py-1 text-xs">
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-sm text-muted-foreground">
                A detailed architecture and lessons-learned case study has not been published yet.
              </p>

              <Button asChild variant="outline">
                <a href={selectedProject.repository} target="_blank" rel="noopener noreferrer">
                  <Github size={16} aria-hidden="true" />
                  Open verified repository
                </a>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default Projects;
