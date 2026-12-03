import type { ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*                                 Data Models                                */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                               Layout Props                                 */
/* -------------------------------------------------------------------------- */

export type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export type BooksLayoutProps = {
  children: ReactNode;
  activeCategory: string;
};

/* -------------------------------------------------------------------------- */
/*                                Page Props                                  */
/* -------------------------------------------------------------------------- */

export type BookDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export type CategoryPageProps = {
  params: Promise<{
    categoryName: string;
  }>;
};

export type BooksPageProps = {
  searchParams: Promise<{
    query?: string;
  }>;
};

/* -------------------------------------------------------------------------- */
/*                              Component Props                               */
/* -------------------------------------------------------------------------- */

export type BookCardProps = {
  book: Book;
};

export type BooksGridProps = {
  books: Book[];
};

export type PillProps = {
  category: string;
};

export type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  matchPrefix?: boolean;
};

export type CategoryNavProps = {
  categories: {
    slug: string;
    label: string;
  }[];
  mobile?: boolean;
};

export type BooksSearchProps = {
  query?: string;
};
