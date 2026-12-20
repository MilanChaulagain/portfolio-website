import { ArrowDown, ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const Hero = () => (
  <section
    id="home"
    className="relative isolate flex min-h-[92svh] scroll-mt-24 items-center overflow-hidden border-b border-border/60 px-6 pb-16 pt-28 md:px-8 lg:pb-20 lg:pt-32"
  >
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-48 top-20 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute -right-36 top-1/4 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.14)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.14)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
    </div>

    <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
      <div className="relative z-10 max-w-3xl">
        <p className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-primary sm:text-xs">
          <span className="h-px w-8 bg-primary" />
          {profile.eyebrow}
        </p>

        <h1 className="text-[clamp(2.7rem,7vw,5.8rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
          {profile.headline.lead}{" "}
          <span className="bg-gradient-to-r from-blue-400 via-primary to-violet-400 bg-clip-text text-transparent">
            {profile.headline.accent}
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
          {profile.introduction}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="min-h-12 bg-primary px-6 text-primary-foreground hover:bg-primary/90">
            <a href="#projects">
              Explore my work <ArrowRight size={17} aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="min-h-12 border-border bg-background/40 px-6">
            <a href="#contact">Let’s collaborate</a>
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={15} className="text-primary" aria-hidden="true" />
            {profile.location}
          </span>
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Milan Chaulagain on GitHub (opens in a new tab)"
              className="rounded-full border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Milan Chaulagain on LinkedIn (opens in a new tab)"
              className="rounded-full border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
              className="rounded-full border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[34rem]">
        <div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full border border-primary/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[17%] rounded-full border border-dashed border-border/80"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 520 520"
          className="absolute inset-0 h-full w-full text-primary/45"
          fill="none"
        >
          <path d="M92 154 188 208 337 103 415 235 321 361 150 377 92 154Z" stroke="currentColor" strokeWidth="1" />
          <path d="m188 208 133 153M188 208l152 6m-19-111 19 111" stroke="currentColor" strokeWidth="1" />
          <circle cx="92" cy="154" r="4" fill="currentColor" />
          <circle cx="188" cy="208" r="5" fill="currentColor" />
          <circle cx="337" cy="103" r="4" fill="currentColor" />
          <circle cx="415" cy="235" r="5" fill="currentColor" />
          <circle cx="321" cy="361" r="4" fill="currentColor" />
          <circle cx="150" cy="377" r="4" fill="currentColor" />
        </svg>

        <div className="relative aspect-square">
          <div className="absolute inset-[22%] overflow-hidden rounded-full border border-white/10 bg-card p-2 shadow-[0_0_80px_-28px_hsl(var(--primary)/0.55)]">
            <div className="relative h-full w-full rounded-full">
              <img
                src="/images/profilepic.jpg"
                alt={profile.name}
                className="h-full w-full rounded-full object-cover"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-background/45 via-transparent to-transparent" />
            </div>
          </div>

          <div className="absolute left-[3%] top-[29%] rounded-lg border border-border/80 bg-background/90 px-3 py-2 shadow-xl backdrop-blur">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Explore</p>
            <p className="mt-1 text-xs font-medium">Backend systems</p>
          </div>
          <div className="absolute right-[1%] top-[23%] rounded-lg border border-border/80 bg-background/90 px-3 py-2 shadow-xl backdrop-blur">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Study</p>
            <p className="mt-1 text-xs font-medium">AI + data</p>
          </div>
          <div className="absolute bottom-[17%] right-[8%] rounded-lg border border-border/80 bg-background/90 px-3 py-2 shadow-xl backdrop-blur">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Build</p>
            <p className="mt-1 text-xs font-medium">Useful software</p>
          </div>
        </div>
        <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Curiosity → experiments → useful systems
        </p>
      </div>
    </div>

    <a
      href="#about"
      aria-label="Scroll to about Milan"
      className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 rounded-full border border-border p-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:block"
    >
      <ArrowDown size={16} aria-hidden="true" />
    </a>
  </section>
);

export default Hero;
