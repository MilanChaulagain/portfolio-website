import { useEffect, useState } from "react";
import { ListTree } from "lucide-react";

export type TableOfContentsItem = {
  id: string;
  title: string;
  level: 2 | 3;
};

type TableOfContentsProps = {
  items: TableOfContentsItem[];
  mode: "desktop" | "mobile";
};

const TableOfContents = ({ items, mode }: TableOfContentsProps) => {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    setActiveId(items[0]?.id ?? "");
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((heading): heading is HTMLElement => heading !== null);
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleHeading = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        if (visibleHeading) setActiveId(visibleHeading.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.25, 0.6] }
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  if (mode === "mobile") {
    return (
      <details className="mb-5 border-y border-border/70 py-3 xl:hidden">
        <summary className="flex cursor-pointer items-center gap-2 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ListTree size={16} aria-hidden="true" />
          On this page
        </summary>
        <TocLinks items={items} activeId={activeId} />
      </details>
    );
  }

  return (
    <aside className="hidden xl:block" aria-label="Table of contents">
      <div className="sticky top-28">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          On this page
        </p>
        <TocLinks items={items} activeId={activeId} />
      </div>
    </aside>
  );
};

const TocLinks = ({ items, activeId }: { items: TableOfContentsItem[]; activeId: string }) => (
  <nav aria-label="Table of contents">
    {items.length > 0 ? (
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
              className={`block border-l py-1.5 text-xs leading-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                item.level === 3 ? "pl-5" : "pl-3"
              } ${
                activeId === item.id
                  ? "border-primary font-medium text-primary"
                  : "border-border/70 text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-xs leading-5 text-muted-foreground">
        Headings will appear here as documentation is published.
      </p>
    )}
  </nav>
);

export default TableOfContents;
