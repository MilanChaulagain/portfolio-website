import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ChevronRight, CircleDashed } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import DocsSidebar from "@/components/knowledge-hub/DocsSidebar";
import TableOfContents, {
  type TableOfContentsItem
} from "@/components/knowledge-hub/TableOfContents";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import {
  documentationCategories,
  documentationDocuments,
  publishedDocuments
} from "@/data/documentation";

const BackendKnowledgeHub = () => {
  const { categoryId, slug } = useParams();
  const [query, setQuery] = useState("");
  const [expandedCategoryIds, setExpandedCategoryIds] = useState(["foundations"]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>([]);
  const readerRef = useRef<HTMLDivElement>(null);

  const selectedDocument = documentationDocuments.find(
    (document) => document.categoryId === categoryId && document.slug === slug
  );
  const selectedCategory = documentationCategories.find(
    (category) => category.id === selectedDocument?.categoryId
  );
  const invalidDocumentRoute = Boolean(categoryId || slug) && !selectedDocument;

  useEffect(() => {
    document.documentElement.classList.add("docs-theme");
    return () => document.documentElement.classList.remove("docs-theme");
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousDescription = description?.content;
    const previousCanonical = canonical?.href;
    const pageTitle = selectedDocument
      ? `${selectedDocument.title} | Backend Engineering`
      : "Backend Engineering Knowledge Hub | Milan Chaulagain";

    document.title = pageTitle;
    if (description) {
      description.content = selectedDocument
        ? `${selectedDocument.title} is a draft topic in Milan Chaulagain's backend engineering knowledge hub.`
        : "Milan's working notes on backend engineering, Python, Django, databases, and software architecture.";
    }
    if (canonical) {
      canonical.href = `https://www.milanchaulagain.com.np${window.location.pathname}`;
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
      if (canonical && previousCanonical !== undefined) {
        canonical.href = previousCanonical;
      }
    };
  }, [selectedDocument]);

  useEffect(() => {
    if (!selectedDocument) return;
    setExpandedCategoryIds((current) =>
      current.includes(selectedDocument.categoryId)
        ? current
        : [...current, selectedDocument.categoryId]
    );
  }, [selectedDocument]);

  useEffect(() => {
    const root = readerRef.current;
    if (!root) return;

    const headings = Array.from(root.querySelectorAll<HTMLElement>("h2[id], h3[id]"));
    setTableOfContents(
      headings.map((heading) => ({
        id: heading.id,
        title: heading.textContent?.trim() ?? "",
        level: heading.tagName === "H3" ? 3 : 2
      }))
    );
  }, [selectedDocument, invalidDocumentRoute]);

  const draftCount = documentationDocuments.length - publishedDocuments.length;
  const initialTopics = useMemo(
    () => documentationDocuments.filter((document) => document.categoryId === "foundations").slice(0, 3),
    []
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="px-4 pb-20 pt-24 sm:px-6 lg:pt-28">
        <div
          className={`mx-auto grid max-w-[1600px] items-start gap-5 xl:gap-8 ${
            sidebarCollapsed
              ? "lg:grid-cols-[4.25rem_minmax(0,1fr)] xl:grid-cols-[4.25rem_minmax(0,1fr)_13rem]"
              : "lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)_13rem]"
          }`}
        >
          <DocsSidebar
            categories={documentationCategories}
            documents={documentationDocuments}
            selectedDocument={selectedDocument}
            query={query}
            onQueryChange={setQuery}
            expandedCategoryIds={expandedCategoryIds}
            setExpandedCategoryIds={setExpandedCategoryIds}
            collapsed={sidebarCollapsed}
            onToggleCollapsed={() => setSidebarCollapsed((current) => !current)}
          />

          <div
            ref={readerRef}
            id="documentation-reader"
            className="min-w-0 rounded-xl border border-border/75 bg-card/45 px-5 py-6 shadow-sm sm:px-8 sm:py-9 lg:px-10"
          >
            <TableOfContents items={tableOfContents} mode="mobile" />

            {invalidDocumentRoute ? (
              <article className="mx-auto max-w-[76ch] py-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
                  Backend Engineering
                </p>
                <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                  Topic not found
                </h1>
                <p className="mt-4 leading-7 text-muted-foreground">
                  That topic isn’t in the documentation index.
                </p>
                <Link
                  to="/docs/backend"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                  Return to the Knowledge Hub
                </Link>
              </article>
            ) : selectedDocument && selectedCategory ? (
              <article className="mx-auto max-w-[76ch] py-2">
                <nav aria-label="Breadcrumb" className="mb-8">
                  <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <li>
                      <Link to="/docs/backend" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        Knowledge Hub
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li>{selectedCategory.title}</li>
                  </ol>
                </nav>

                <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
                  {selectedCategory.title}
                </p>
                <h1 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
                  {selectedDocument.title}
                </h1>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-medium text-primary">
                    <CircleDashed size={13} aria-hidden="true" />
                    Draft
                  </span>
                  <span>Not published</span>
                </div>

                <div className="mt-10 border-y border-border/70 py-7">
                  <h2 id="publication-status" className="font-serif text-2xl font-medium">
                    Publication status
                  </h2>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    This topic is part of the planned learning path, but its article hasn’t been
                    written yet. It isn’t presented as published documentation.
                  </p>
                </div>

                <section className="py-7">
                  <h2 id="planned-content" className="font-serif text-2xl font-medium">
                    What will go here
                  </h2>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    When I publish this note, it will include the explanation, examples, and
                    references needed to make the topic useful on its own.
                  </p>
                </section>
              </article>
            ) : (
              <article className="mx-auto max-w-[76ch] py-2">
                <nav aria-label="Breadcrumb" className="mb-8">
                  <ol className="flex items-center gap-2 text-xs text-muted-foreground">
                    <li>
                      <Link to="/" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        Home
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page">Knowledge Hub</li>
                  </ol>
                </nav>

                <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
                  A work in progress
                </p>
                <h1 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
                  Backend Engineering
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                  I’m putting together notes on how web applications work, how data moves through
                  them, and the choices behind a dependable backend. This library is being built
                  one topic at a time.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-border/70 py-4 text-sm text-muted-foreground">
                  <BookOpen size={16} className="text-primary" aria-hidden="true" />
                  <span>{documentationCategories.length} categories</span>
                  <span aria-hidden="true">·</span>
                  <span>{draftCount} topics in draft</span>
                  <span aria-hidden="true">·</span>
                  <span>{publishedDocuments.length} published</span>
                </div>

                <section className="mt-10">
                  <h2 id="start-here" className="font-serif text-2xl font-medium sm:text-3xl">
                    Start here
                  </h2>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    These are the first subjects I’m planning to write about. They’re drafts for
                    now; open one to see its status.
                  </p>
                  <ul className="mt-5 divide-y divide-border/70 border-y border-border/70">
                    {initialTopics.map((document) => (
                      <li key={document.id}>
                        <Link
                          to={`/docs/backend/${document.categoryId}/${document.slug}`}
                          className="group flex min-h-14 items-center justify-between gap-4 py-3 text-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <span>{document.title}</span>
                          <span className="flex items-center gap-2 text-xs text-muted-foreground group-hover:text-primary">
                            Draft
                            <ChevronRight size={15} aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-10 border-t border-border/70 pt-7">
                  <h2 id="publishing-notes" className="font-serif text-2xl font-medium">
                    A note on what’s here
                  </h2>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    The sidebar maps out the subjects I want to cover. Items marked “Draft” are
                    navigation metadata only; I’ll publish each article after its content is ready.
                  </p>
                </section>
              </article>
            )}
          </div>

          <TableOfContents items={tableOfContents} mode="desktop" />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BackendKnowledgeHub;
