import { useEffect, useState } from "react";
import { Facebook, Github, Linkedin, Menu, X, Youtube } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Insights", id: "insights" },
  { name: "Contact", id: "contact" }
];

const socialLinks = [
  { name: "YouTube", href: profile.links.youtube, icon: Youtube },
  { name: "LinkedIn", href: profile.links.linkedin, icon: Linkedin },
  { name: "GitHub", href: profile.links.github, icon: Github },
  { name: "Facebook", href: profile.links.facebook, icon: Facebook }
];

const Navigation = () => {
  const location = useLocation();
  const isDocsPage = location.pathname.startsWith("/docs");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    setIsOpen(false);
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();

    if (isDocsPage) {
      setActiveSection("docs");
      return;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        const mostVisible = visibleSections.sort(
          (first, second) => second.intersectionRatio - first.intersectionRatio
        )[0];
        if (mostVisible) setActiveSection(mostVisible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.1, 0.3, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [isDocsPage]);

  const closeMenu = () => setIsOpen(false);
  const sectionHref = (id: string) =>
    location.pathname === "/" ? `#${id}` : `/#${id}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-border/80 bg-background/90 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "border-transparent bg-background/60 backdrop-blur-md"
      }`}
    >
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex h-[4.5rem] items-center justify-between gap-5">
          <a
            href={sectionHref("home")}
            onClick={closeMenu}
            className="group flex min-w-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold uppercase tracking-[0.14em] sm:text-lg">
                {profile.name}
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:block">
                Software · AI · Data systems
              </span>
            </span>
          </a>

          <ul className="hidden list-none items-center gap-1 p-0 lg:flex">
            {navItems.map((item) => {
              const isActive = isDocsPage ? item.id === "docs" : activeSection === item.id;
              const className = `rounded-md px-2.5 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`;

              return (
                <li key={item.id}>
                  {item.id === "docs" ? (
                    <Link to="/docs/backend" aria-current={isActive ? "page" : undefined} className={className}>
                      {item.name}
                      <span className={`mx-auto mt-1 block h-px transition-all ${isActive ? "w-4 bg-primary" : "w-0 bg-transparent"}`} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={sectionHref(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={className}
                    >
                      {item.name}
                      <span className={`mx-auto mt-1 block h-px transition-all ${isActive ? "w-4 bg-primary" : "w-0 bg-transparent"}`} aria-hidden="true" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <ul aria-label="Social profiles" className="hidden list-none items-center gap-1 p-0 lg:flex">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} (opens in a new tab)`}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-11 w-11 lg:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </Button>
        </div>

        <div id="mobile-navigation" hidden={!isOpen} className="border-t border-border/70 pb-5 pt-3 lg:hidden">
          <div className="grid gap-1">
            {navItems.map((item) => {
              const isActive = isDocsPage ? item.id === "docs" : activeSection === item.id;
              const className = `rounded-md px-3 py-3 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-card hover:text-foreground"
              }`;

              return (
                item.id === "docs" ? (
                  <Link
                    key={item.id}
                    to="/docs/backend"
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMenu}
                    className={className}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.id}
                    href={sectionHref(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    onClick={closeMenu}
                    className={className}
                  >
                    {item.name}
                  </a>
                )
              );
            })}
          </div>
          <ul aria-label="Social profiles" className="mt-5 flex list-none items-center gap-2 border-t border-border/70 pt-4 lg:hidden">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} (opens in a new tab)`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
