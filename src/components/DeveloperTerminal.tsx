import { useState, type FormEvent } from "react";
import { Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

type TerminalEntry = {
  command: string;
  output: string[];
};

const commandResponses: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  about     Learn about Milan",
    "  skills    Explore listed skills",
    "  projects  View featured projects",
    "  research  Check research updates",
    "  contact   Find contact details",
    "  clear     Clear the terminal"
  ],
  about: [
    "Milan Chaulagain — software developer based in Kathmandu, Nepal.",
    "BSc.CSIT, NIST College."
  ],
  skills: [
    "Languages: JavaScript, TypeScript, C/C++, C# and Java.",
    "Frontend: React, Next.js and Tailwind CSS.",
    "Backend: Node.js, Express, MongoDB and REST APIs."
  ],
  projects: [
    "Yatra Nepal — tourism platform built with the MERN stack.",
    "Learning Management System — React, Express, Tailwind CSS and MongoDB."
  ],
  research: [
    "No research articles or explorations are published on this portfolio yet."
  ],
  contact: [
    "Email: mchaulagain57@gmail.com",
    "Use the Contact section to prepare an email draft."
  ]
};

const suggestedCommands = ["help", "about", "skills", "projects", "research", "contact"];

const DeveloperTerminal = () => {
  const [command, setCommand] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);

  const runCommand = (rawCommand: string) => {
    const normalizedCommand = rawCommand.trim().toLowerCase();
    if (!normalizedCommand) return;

    setCommand("");

    if (normalizedCommand === "clear") {
      setEntries([]);
      return;
    }

    const output = commandResponses[normalizedCommand] ?? [
      `Command not found: ${normalizedCommand}`,
      "Type help to see the available commands."
    ];

    setEntries((currentEntries) => [
      ...currentEntries,
      { command: normalizedCommand, output }
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCommand(command);
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-[#090b10] shadow-2xl shadow-black/20">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
            <Terminal size={16} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Developer Terminal</h3>
            <p className="font-mono text-[10px] text-muted-foreground">milan@portfolio:~</p>
          </div>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Interactive demo · v1.0
        </span>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div
          id="terminal-output"
          role="log"
          aria-label="Terminal output"
          aria-live="polite"
          className="max-h-64 min-h-28 space-y-4 overflow-y-auto font-mono text-xs leading-6"
        >
          <div className="space-y-1 text-muted-foreground">
            <p>Welcome to Milan&apos;s Developer Terminal.</p>
            <p>Type a command to explore the portfolio.</p>
          </div>

          {entries.map((entry, index) => (
            <div key={`${entry.command}-${index}`} className="space-y-1">
              <p className="break-all text-primary">
                <span className="text-emerald-400">$</span> {entry.command}
              </p>
              <div className="space-y-1 whitespace-pre-wrap break-words text-muted-foreground">
                {entry.output.map((line, lineIndex) => (
                  <p key={`${line}-${lineIndex}`}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="terminal-command" className="sr-only">
            Enter a terminal command
          </label>
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-md border border-border/70 bg-background/70 px-3 focus-within:ring-2 focus-within:ring-ring">
            <span className="font-mono text-emerald-400" aria-hidden="true">$</span>
            <input
              id="terminal-command"
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              aria-controls="terminal-output"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent py-3 font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground"
              placeholder="Type help and press Enter"
            />
          </div>
          <Button type="submit" className="sm:px-5">
            Run
          </Button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs text-muted-foreground">Try:</span>
          {suggestedCommands.map((suggestedCommand) => (
            <Button
              key={suggestedCommand}
              type="button"
              size="sm"
              variant="outline"
              className="h-8 px-2.5 font-mono text-[10px]"
              onClick={() => runCommand(suggestedCommand)}
            >
              {suggestedCommand}
            </Button>
          ))}
        </div>

        <p className="text-[11px] leading-5 text-muted-foreground">
          A small interactive concept—not a connection to a real server.
        </p>
      </div>
    </div>
  );
};

export default DeveloperTerminal;
