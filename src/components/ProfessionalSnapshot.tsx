
import { useEffect, useRef } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Lightbulb,
  Users,
} from "lucide-react";

import { profile } from "@/data/portfolio";
import "../styles/ProfessionalSnapshot.css"

const snapshots = [
  {
    icon: BookOpen,
    label: "Academic foundation",
    category: "EDUCATION",
    detail: `${profile.education.degree} · ${profile.education.institution}`,
  },
  {
    icon: Code2,
    label: "Learning by building",
    category: "APPROACH",
    detail:
      "Turning concepts into practical applications through experimentation and hands-on projects.",
  },
  {
    icon: Lightbulb,
    label: "Areas of curiosity",
    category: "INTERESTS",
    detail:
      "Backend engineering, AI applications, data systems, and software architecture.",
  },
  {
    icon: Users,
    label: "Open to collaboration",
    category: "CONNECTIONS",
    detail:
      "Good questions, thoughtful conversations, knowledge sharing, and meaningful collaboration.",
  },
];

const ProfessionalSnapshot = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll<HTMLElement>("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section relative scroll-mt-24 overflow-hidden px-6 py-24 md:px-8 lg:py-32"
    >
      <div className="about-container relative z-10 mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="about-header grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          <div data-reveal className="about-reveal">
            <p className="about-eyebrow">
              <span className="about-eyebrow-line" />
              A LITTLE ABOUT ME
              <span className="about-section-number">01 / PROFILE</span>
            </p>

            <h2 className="about-heading">
              Curious about technology.
              <span> Here to build useful things.</span>
            </h2>
          </div>

          <div
            data-reveal
            className="about-introduction about-reveal"
            style={{ transitionDelay: "120ms" }}
          >
            <p>
              My computer science studies gave me a starting point;
              hands-on projects keep me learning. I’m interested in
              how software works beneath the surface, and I try to
              turn that curiosity into things people can use.
            </p>

            <a href="#journey" className="about-journey-link">
              <span>Explore my journey</span>
              <span className="about-journey-icon">
                <ArrowDownRight size={16} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        {/* Information cards */}
        <div className="about-content">
          <div className="about-grid">
            {snapshots.map(({ icon: Icon, label, category, detail }, index) => (
              <article
                key={label}
                data-reveal
                className={`about-card about-reveal about-card--${index + 1}`}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="about-card-top">
                  <span className="about-card-number">
                    0{index + 1}
                  </span>

                  <span className="about-card-category">
                    {category}
                  </span>

                  <span className="about-card-icon">
                    <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>

                <div className="about-card-body">
                  <h3>{label}</h3>
                  <p>{detail}</p>
                </div>

                <div className="about-card-footer">
                  <span className="about-card-indicator" />
                  <span>MORE ABOUT ME</span>

                  <ArrowUpRight
                    className="about-card-arrow"
                    size={16}
                    aria-hidden="true"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Working principles */}
        <div
          data-reveal
          className="about-principles about-reveal"
        >
          <div className="about-principles-label">
            <span className="about-principles-dot" />
            HOW I APPROACH MY WORK
          </div>

          <p>
            Collaboration
            <span>·</span>
            Continuous learning
            <span>·</span>
            Practical problem-solving
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalSnapshot;
