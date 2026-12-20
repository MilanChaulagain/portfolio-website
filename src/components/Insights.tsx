import { ArrowUpRight, BookOpen, FlaskConical, FileText } from "lucide-react";
import { publishedInsights } from "@/data/portfolio";

const insightTypes = [
  { icon: FileText, label: "Engineering notes" },
  { icon: FlaskConical, label: "Experiments" },
  { icon: BookOpen, label: "Learning in public" }
];

const Insights = () => (
  <section id="insights" className="scroll-mt-24 border-y border-border/60 bg-card/30 px-6 py-24 md:px-8 lg:py-32">
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-primary">
            05 / Notes from the process
          </p>
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Thoughts, experiments & engineering notes.
          </h2>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {String(publishedInsights.length).padStart(2, "0")} published
        </span>
      </div>

      {publishedInsights.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {publishedInsights.map((insight) => (
            <a
              key={insight.title}
              href={insight.href}
              className="group rounded-xl border border-border/70 bg-background/70 p-6 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                {insight.category}
              </span>
              <h3 className="mt-10 text-xl font-semibold">{insight.title}</h3>
              <span className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground">
                Read note <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      ) : (
        <div className="grid gap-8 rounded-2xl border border-border/70 bg-background/70 p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Editorial desk · No posts yet
            </p>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
              The best notes start with a good question.
            </h3>
            <p className="mt-4 leading-7 text-muted-foreground">
              I haven’t published articles or research explorations here yet. This space is ready
              for practical tutorials, project retrospectives, and ideas worth sharing.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 md:max-w-64 md:justify-end">
            {insightTypes.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground">
                <Icon size={14} className="text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </section>
);

export default Insights;
