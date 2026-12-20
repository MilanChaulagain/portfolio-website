import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Expertise", id: "expertise" },
  { name: "Projects", id: "projects" },
  { name: "Lab", id: "lab" },
  { name: "Contact", id: "contact" }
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
            className="group flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 font-mono text-sm font-semibold text-primary">
              MC
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-tight">{profile.name}</span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground sm:block">
                Software · AI · Data
              </span>
            </span>
          </a>

          <ul className="hidden list-none items-center gap-1 p-0 lg:flex">
            {navItems.map((item) => {
              const isActive = isDocsPage ? item.id === "docs" : activeSection === item.id;
              const className = `rounded-md px-3 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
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

          <div className="hidden lg:block">
            <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a href={`mailto:${profile.email}`}>Let’s connect</a>
            </Button>
          </div>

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
              const className = `rounded-md px-3 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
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
          <Button asChild className="mt-3 w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <a href={`mailto:${profile.email}`} onClick={closeMenu}>
              Let’s connect
            </a>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
