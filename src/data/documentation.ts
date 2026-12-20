import categoryData from "./backend/categories.json";
import documentData from "./backend/documents.json";

export type DocumentationCategory = {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
};

export type DocumentationDocument = {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  tags: string[];
  published: boolean;
  featured: boolean;
  order: number;
  description?: string;
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
  readingTime?: number;
  updatedAt?: string;
  contentPath?: string;
};

type DocumentGroup = {
  categoryId: string;
  topics: string[];
};

export const documentationCategories = categoryData as DocumentationCategory[];

const slugify = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const documentationDocuments: DocumentationDocument[] = (
  documentData as DocumentGroup[]
).flatMap(({ categoryId, topics }) =>
  topics.map((title, index) => ({
    id: `${categoryId}-${slugify(title)}`,
    title,
    slug: slugify(title),
    categoryId,
    tags: [categoryId],
    published: false,
    featured: false,
    order: index + 1
  }))
);

export const publishedDocuments = documentationDocuments.filter((document) => document.published);
