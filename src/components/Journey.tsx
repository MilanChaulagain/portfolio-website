import { ArrowDownRight, GraduationCap } from "lucide-react";
import { profile } from "@/data/portfolio";

const Journey = () => (
  <section id="journey" className="scroll-mt-24 px-6 py-24 md:px-8 lg:py-32">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-primary">
          06 / Background
        </p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          The foundation behind the work.
        </h2>
        <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
          A concise record of the education and projects currently documented on this portfolio.
        </p>
      </div>

      <div className="relative border-l border-border pl-7 sm:pl-10">
        <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
        <article className="pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
            {profile.education.period} · Education
          </p>
          <div className="mt-4 flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
              <GraduationCap size={20} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{profile.education.degree}</h3>
              <p className="mt-1 text-muted-foreground">{profile.education.institution}</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Academic focus: {profile.education.focus}.
              </p>
            </div>
          </div>
        </article>
        <a
          href="#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Explore the projects <ArrowDownRight size={16} aria-hidden="true" />
        </a>
        <p className="mt-7 max-w-xl text-xs leading-5 text-muted-foreground">
          This timeline can grow as additional professional milestones are ready to share.
        </p>
      </div>
    </div>
  </section>
);

export default Journey;
