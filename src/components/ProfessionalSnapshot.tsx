import { ArrowDownRight, BookOpen, Code2, Lightbulb, Users } from "lucide-react";
import { profile } from "@/data/portfolio";

const snapshots = [
  {
    icon: BookOpen,
    label: "Academic foundation",
    detail: `${profile.education.degree} · ${profile.education.institution}`
  },
  {
    icon: Code2,
    label: "Project practice",
    detail: "Building and documenting full-stack web projects."
  },
  {
    icon: Lightbulb,
    label: "Engineering interests",
    detail: "Backend systems, AI applications, data, and software architecture."
  },
  {
    icon: Users,
    label: "Open to",
    detail: "Thoughtful conversations and international collaboration."
  }
];

const ProfessionalSnapshot = () => (
  <section id="about" className="scroll-mt-24 px-6 py-24 md:px-8 lg:py-32">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <div>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-primary">
          01 / A little about me
        </p>
        <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          A practical builder. A <span className="text-muted-foreground">curious engineer.</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
          I’m building my foundation through computer-science education, hands-on web projects,
          and deliberate exploration of emerging systems. I value clear engineering decisions
          and turning curiosity into useful work.
        </p>
        <a
          href="#journey"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          View my background <ArrowDownRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {snapshots.map(({ icon: Icon, label, detail }, index) => (
          <article
            key={label}
            className="group rounded-xl border border-border/70 bg-card/60 p-6 transition-colors hover:border-primary/40 hover:bg-card"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
              <Icon size={20} className="text-primary" aria-hidden="true" />
            </div>
            <h3 className="text-base font-semibold">{label}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
          </article>
        ))}
      </div>
      <p className="border-t border-border/70 pt-5 text-sm text-muted-foreground lg:col-start-2">
        <span className="font-medium text-foreground">Working principles</span>
        <span aria-hidden="true"> · </span>
        Collaboration, continuous learning, and practical problem-solving.
      </p>
    </div>
  </section>
);

export default ProfessionalSnapshot;
