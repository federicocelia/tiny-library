import type { ReactNode } from "react";

// Data Types
export type BookCategorySlug =
  | "fiction"
  | "non-fiction"
  | "romance"
  | "fantasy"
  | "thriller"
  | "horror"
  | "historical"
  | "biography"
  | "self-help";

export type Category = {
  id: number;
  slug: BookCategorySlug;
  label: string;
};

export type Book = {
  id: number;
  name: string;
  author: string;
  likes: number;
  image: string;
  category: BookCategorySlug;
  dateAdded: string;
};

export type BooksGridProps = {
  books: Book[];
};

// Page Types
export type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export type BookDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

// Component Types
export type BookCardProps = {
  book: Book;
};

export type PillProps = {
  category: string;
};

export type CategoryPageProps = {
  params: Promise<{
    categoryName: string;
  }>;
};

export type BooksLayoutProps = {
  children: ReactNode;
};
