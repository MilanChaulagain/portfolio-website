
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Braces,
  Database,
  Workflow,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import "../styles/Hero.css";

const TechBackdrop = () => (
  <div className="hero-backdrop" aria-hidden="true">
    {/* Atmospheric lighting */}
    <div className="hero-backdrop__glow hero-backdrop__glow--one" />
    <div className="hero-backdrop__glow hero-backdrop__glow--two" />

    {/* Perspective grid */}
    <div className="hero-backdrop__grid" />

    {/* Animated circuit pathways */}
    <svg
      className="hero-backdrop__circuit"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <g className="circuit-base">
        <path d="M-40 170 H180 Q220 170 220 210 V265 H390" />
        <path d="M-30 595 H140 L210 525 H340 L390 475 H500" />
        <path d="M520 -30 V100 H650 L710 160 H820" />
        <path d="M770 0 V125 H900 L970 195 H1130" />
        <path d="M890 370 H1020 L1080 310 H1280 L1340 250 H1490" />
        <path d="M900 650 H1080 L1140 590 H1260 L1320 530 H1490" />
        <path d="M360 800 V710 H470 L530 650 H650" />
      </g>

      {/* Moving light along the pathways */}
      <g className="circuit-flow">
        <path d="M-40 170 H180 Q220 170 220 210 V265 H390" />
        <path d="M-30 595 H140 L210 525 H340 L390 475 H500" />
        <path d="M770 0 V125 H900 L970 195 H1130" />
        <path d="M890 370 H1020 L1080 310 H1280 L1340 250 H1490" />
        <path d="M900 650 H1080 L1140 590 H1260 L1320 530 H1490" />
      </g>

      {/* Connection nodes */}
      <g className="circuit-nodes">
        <circle cx="220" cy="265" r="3" />
        <circle cx="390" cy="265" r="3" />
        <circle cx="390" cy="475" r="3" />
        <circle cx="710" cy="160" r="3" />
        <circle cx="970" cy="195" r="3" />
        <circle cx="1080" cy="310" r="3" />
        <circle cx="1140" cy="590" r="3" />
        <circle cx="1260" cy="530" r="3" />
      </g>
    </svg>

    {/* Floating technical elements */}
    <div className="hero-float hero-float--backend">
      <span className="hero-float__icon">
        <Braces size={17} />
      </span>
      <span className="hero-float__text">
        <strong>BACKEND</strong>
        <small>Engineering</small>
      </span>
    </div>

    <div className="hero-float hero-float--data">
      <span className="hero-float__icon">
        <Database size={17} />
      </span>
      <span className="hero-float__text">
        <strong>DATA</strong>
        <small>Systems</small>
      </span>
    </div>

    <div className="hero-float hero-float--workflow">
      <span className="hero-float__icon">
        <Workflow size={17} />
      </span>
      <span className="hero-float__text">
        <strong>AI / ML</strong>
        <small>Intelligence</small>
      </span>
    </div>

    {/* A subtle ambient light passing through the scene */}
    <div className="hero-backdrop__light-pass" />
  </div>
);

const Hero = () => (
  <section
    id="home"
    className="hero-section relative isolate scroll-mt-24 overflow-hidden border-b border-border/60 px-6 pb-20 pt-32 md:px-8 lg:pb-24 lg:pt-36"
  >
    <TechBackdrop />

    <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.7fr] lg:gap-20">
      {/* Introduction */}
      <div className="relative z-10 max-w-3xl">
        <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">
          <span className="hero-status-dot" />
          {profile.eyebrow}
        </p>

        <h1 className="max-w-3xl text-[clamp(2.8rem,7.2vw,6.1rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
          Engineering ideas into{" "}
          <span className="hero-title-highlight">
            intelligent digital experiences.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
          I’m Milan, a technology enthusiast exploring backend engineering,
          artificial intelligence, and data systems. I enjoy building
          practical applications, understanding how systems work, and
          sharing what I learn.
        </p>

        {/* Primary actions */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="min-h-12 bg-primary px-6 text-primary-foreground hover:bg-primary/90"
          >
            <a href="#projects">
              Explore My Work
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="min-h-12 border-border bg-background/40 px-6 backdrop-blur-sm"
          >
            <a href="/docs/backend">Explore Knowledge Hub</a>
          </Button>
        </div>

        {/* Location and social links */}
        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin
              size={15}
              className="text-primary"
              aria-hidden="true"
            />
            {profile.location}
          </span>

          <div className="flex items-center gap-2" aria-label="Professional links">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="hero-social-link"
            >
              <Github size={17} aria-hidden="true" />
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="hero-social-link"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
              className="hero-social-link"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Profile photograph */}
      <div className="hero-portrait-wrap relative mx-auto w-full max-w-[25rem] lg:justify-self-end">
        <div className="hero-portrait-decoration" aria-hidden="true" />

        <figure className="relative">
          <div className="hero-portrait-frame">
            <img
              src="/images/profilepic.jpg"
              alt={`Portrait of ${profile.name}`}
              className="aspect-[4/5] w-full rounded-[1.5rem] border border-border/70 bg-card object-cover object-center"
              fetchPriority="high"
            />
          </div>

          <figcaption className="mt-4 flex items-center justify-between gap-4 text-xs text-muted-foreground">
            <span>{profile.name}</span>
            <span className="font-mono uppercase tracking-[0.12em]">
              Learn · Build · Share
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

export default Hero;
