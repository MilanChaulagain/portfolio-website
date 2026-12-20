import { useEffect, useState } from "react";
import { ArrowUpRight, Bot, Cpu, Database, Network, Server } from "lucide-react";
import { explorationTopics } from "@/data/portfolio";
import DeveloperTerminal from "@/components/DeveloperTerminal";

const icons = {
  cpu: Cpu,
  server: Server,
  network: Network,
  database: Database,
  research: Bot
} as const;

const EngineeringLab = () => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const selectedTopicDetails = explorationTopics.find((topic) => topic.title === selectedTopic);

  useEffect(() => {
    const selectTopicFromHash = () => {
      const selected = explorationTopics.find(
        (topic) =>
          `#lab-topic-${topic.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}` ===
          window.location.hash
      );
      if (selected) setSelectedTopic(selected.title);
    };

    selectTopicFromHash();
    window.addEventListener("hashchange", selectTopicFromHash);
    return () => window.removeEventListener("hashchange", selectTopicFromHash);
  }, []);

  return (
    <section id="lab" className="scroll-mt-24 px-6 py-24 md:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-primary">
            04 / Curiosity in practice
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Inside my engineering lab.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
            A living map of the questions and systems I’m interested in exploring. These topics
            describe curiosity, not claimed proficiency.
          </p>
        </div>

        <div className="grid items-start gap-8 xl:grid-cols-[1fr_0.9fr]">
          <div>
            <div className="grid gap-3 sm:grid-cols-2">
              {explorationTopics.map((topic) => {
                const Icon = icons[topic.icon];
                const isSelected = selectedTopic === topic.title;

                return (
                  <button
                    key={topic.title}
                    id={`lab-topic-${topic.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTopic(isSelected ? null : topic.title)}
                    className={`group min-h-28 rounded-xl border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isSelected
                        ? "border-primary/60 bg-primary/10"
                        : "border-border/70 bg-card/50 hover:border-primary/40 hover:bg-card"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-4">
                      <Icon size={18} className="text-primary" aria-hidden="true" />
                      <ArrowUpRight
                        size={15}
                        className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-5 block text-sm font-medium">{topic.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 min-h-24 rounded-xl border border-border/60 bg-card/30 p-5" aria-live="polite">
              {selectedTopicDetails ? (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                    Exploring
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {selectedTopicDetails.description}
                  </p>
                </>
              ) : (
                <p className="text-sm leading-6 text-muted-foreground">
                  Select a topic to see what I’m curious about.
                </p>
              )}
            </div>
          </div>

          <DeveloperTerminal />
        </div>
      </div>
    </section>
  );
};

export default EngineeringLab;
