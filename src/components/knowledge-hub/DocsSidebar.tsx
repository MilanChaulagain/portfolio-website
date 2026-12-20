import { useState, type Dispatch, type SetStateAction } from "react";
import {
  BookOpen,
  Braces,
  ChevronDown,
  ChevronRight,
  Code2,
  Database,
  Layers3,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Server,
  Shield
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet";
import type { DocumentationCategory, DocumentationDocument } from "@/data/documentation";

const categoryIcons = {
  server: Server,
  code: Code2,
  layers: Layers3,
  braces: Braces,
  database: Database,
  blocks: Layers3,
  shield: Shield,
  network: Network
};

type DocsSidebarProps = {
  categories: DocumentationCategory[];
  documents: DocumentationDocument[];
  selectedDocument?: DocumentationDocument;
  query: string;
  onQueryChange: (value: string) => void;
  expandedCategoryIds: string[];
  setExpandedCategoryIds: Dispatch<SetStateAction<string[]>>;
  collapsed: boolean;
  onToggleCollapsed: () => void;
};

const DocsSidebar = ({
  categories,
  documents,
  selectedDocument,
  query,
  onQueryChange,
  expandedCategoryIds,
  setExpandedCategoryIds,
  collapsed,
  onToggleCollapsed
}: DocsSidebarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleCategories = categories.filter((category) => {
    if (!normalizedQuery) return true;
    return (
      category.title.toLowerCase().includes(normalizedQuery) ||
      documents.some(
        (document) =>
          document.categoryId === category.id &&
          (document.title.toLowerCase().includes(normalizedQuery) ||
            document.slug.includes(normalizedQuery))
      )
    );
  });

  const sidebarContent = (
    isCollapsed: boolean,
    variant: "desktop" | "mobile",
    onNavigate?: () => void
  ) => (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-border/70 px-4 py-4">
        {!isCollapsed && (
          <div className="min-w-0">
            <p className="font-serif text-lg font-medium">Knowledge Hub</p>
            <p className="mt-1 text-xs text-muted-foreground">Backend engineering notes</p>
          </div>
        )}
        {isCollapsed && <BookOpen size={20} className="mx-auto text-primary" aria-hidden="true" />}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onToggleCollapsed}
          aria-label={isCollapsed ? "Expand documentation sidebar" : "Collapse documentation sidebar"}
          aria-expanded={!isCollapsed}
          className="hidden h-9 w-9 shrink-0 lg:inline-flex"
        >
          {isCollapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
        </Button>
      </div>

      {!isCollapsed && (
        <div className="border-b border-border/70 p-3">
          <label htmlFor={`docs-topic-search-${variant}`} className="sr-only">
            Search documentation topics
          </label>
          <div className="relative">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id={`docs-topic-search-${variant}`}
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Find a topic"
              className="h-10 border-border/80 bg-background/70 pl-9 text-sm"
            />
          </div>
        </div>
      )}

      <nav aria-label="Backend documentation" className="min-h-0 flex-1 overflow-y-auto p-2">
        {visibleCategories.map((category) => {
          const Icon = categoryIcons[category.icon as keyof typeof categoryIcons] ?? BookOpen;
          const categoryDocuments = documents
            .filter((document) => {
              if (document.categoryId !== category.id) return false;
              if (!normalizedQuery || category.title.toLowerCase().includes(normalizedQuery)) return true;
              return (
                document.title.toLowerCase().includes(normalizedQuery) ||
                document.slug.includes(normalizedQuery)
              );
            })
            .sort((first, second) => first.order - second.order);
          const isOpen =
            expandedCategoryIds.includes(category.id) ||
            Boolean(normalizedQuery && categoryDocuments.length > 0);

          if (isCollapsed) {
            return (
              <button
                key={category.id}
                type="button"
                title={category.title}
                aria-label={`Expand sidebar to browse ${category.title}`}
                onClick={onToggleCollapsed}
                className={`my-1 flex h-11 w-full items-center justify-center rounded-md transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  selectedDocument?.categoryId === category.id ? "bg-primary/10 text-primary" : "text-muted-foreground"
                }`}
              >
                <Icon size={18} aria-hidden="true" />
              </button>
            );
          }

          return (
            <Collapsible
              key={category.id}
              open={isOpen}
              onOpenChange={(open) =>
                setExpandedCategoryIds((current) =>
                  open
                    ? Array.from(new Set([...current, category.id]))
                    : current.filter((id) => id !== category.id)
                )
              }
              className="mb-1"
            >
              <CollapsibleTrigger asChild>
                <button
                  type="button"
                  className="flex min-h-10 w-full items-center gap-2 rounded-md px-2 text-left text-sm font-medium hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`${isOpen ? "Collapse" : "Expand"} ${category.title}`}
                >
                  <Icon size={16} className="shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{category.title}</span>
                  {isOpen ? (
                    <ChevronDown size={15} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                  ) : (
                    <ChevronRight size={15} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                  )}
                </button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <ul className="ml-4 mt-1 space-y-0.5 border-l border-border/70 pl-2">
                  {categoryDocuments.map((document) => {
                    const isActive = selectedDocument?.id === document.id;
                    return (
                      <li key={document.id}>
                        <Link
                          to={`/docs/backend/${document.categoryId}/${document.slug}`}
                          aria-current={isActive ? "page" : undefined}
                          onClick={onNavigate}
                          className={`flex items-start gap-2 rounded-md px-2 py-2 text-xs leading-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isActive
                              ? "bg-primary/10 font-medium text-primary"
                              : "text-muted-foreground hover:bg-card hover:text-foreground"
                          }`}
                        >
                          <span className="min-w-0 flex-1">{document.title}</span>
                          {!document.published && (
                            <span className="shrink-0 rounded border border-border/80 px-1 py-0.5 text-[9px] uppercase tracking-wide text-muted-foreground">
                              Draft
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </CollapsibleContent>
            </Collapsible>
          );
        })}
        {normalizedQuery && visibleCategories.length === 0 && (
          <p className="px-3 py-6 text-sm text-muted-foreground" role="status">
            No topics match “{query}”.
          </p>
        )}
      </nav>
    </div>
  );

  return (
    <>
      <aside
        aria-label="Documentation navigation sidebar"
        className={`hidden min-h-[calc(100vh-7rem)] flex-col overflow-hidden rounded-xl border border-border/80 bg-card/60 lg:flex ${
          collapsed ? "w-[4.25rem]" : "w-[17rem]"
        }`}
      >
        {sidebarContent(collapsed, "desktop")}
      </aside>

      <div className="lg:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button type="button" variant="outline" className="w-full justify-start gap-3 bg-card/60">
              <PanelLeftOpen size={17} aria-hidden="true" />
              Browse backend topics
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex w-[min(88vw,340px)] flex-col gap-0 border-border bg-background p-0">
            <SheetTitle className="sr-only">Backend documentation navigation</SheetTitle>
            <SheetDescription className="sr-only">
              Search categories and open a backend topic.
            </SheetDescription>
            {sidebarContent(false, "mobile", () => setMobileOpen(false))}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default DocsSidebar;
