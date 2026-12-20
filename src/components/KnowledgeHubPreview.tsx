import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { documentationDocuments } from "@/data/documentation";

const firstTopics = documentationDocuments.slice(0, 3);

const KnowledgeHubPreview = () => (
  <section id="docs" className="scroll-mt-24 border-b border-border/60 px-6 py-24 md:px-8 lg:py-28">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
      <div>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-primary">
          THE KNOWLEDGE HUB
        </p>
        <h2 className="max-w-xl font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
          Notes are better when they’re shared.
        </h2>
        <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
          I’m building a home for the backend concepts I’m studying. The first notes are still in
          progress, but the topic map is there to explore.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-7 min-h-12 bg-primary px-6 text-primary-foreground hover:bg-primary/90"
        >
          <Link to="/docs/backend">
            Visit the Knowledge Hub <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      </div>

      <div className="rounded-2xl border border-border/70 bg-card/40 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <BookOpen size={19} className="text-primary" aria-hidden="true" />
          <h3 className="font-serif text-xl font-medium">First subjects on the list</h3>
        </div>
        <ul className="mt-5 divide-y divide-border/70 border-y border-border/70">
          {firstTopics.map((topic) => (
            <li key={topic.id}>
              <Link
                to={`/docs/backend/${topic.categoryId}/${topic.slug}`}
                className="flex min-h-14 items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{topic.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground">In progress</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          These are planned topics, not published articles.
        </p>
      </div>
    </div>
  </section>
);

export default KnowledgeHubPreview;
