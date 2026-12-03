import books from "../data/books.json";
import categories from "../data/categories.json";
import type { Book } from "../types";
import type { Category } from "../types";

export async function getAllBooks(): Promise<Book[]> {
  return books as Book[];
}

export async function getBookById(
  id: string | number,
): Promise<Book | undefined> {
  return (books as Book[]).find((book) => String(book.id) === String(id));
}

export function getRecommendation(book: Book): string {
  const categoryDescriptions: Record<string, string> = {
    fiction: `Readers who enjoy character-driven stories and immersive worlds often appreciate ${book.name}.`,
    "non-fiction": `If you enjoy learning something new while reading, ${book.name} is an excellent choice.`,
    romance: `${book.name} is a great pick for readers who enjoy emotional journeys and memorable relationships.`,
    fantasy: `Fans of imaginative settings and epic adventures will likely enjoy ${book.name}.`,
    thriller: `${book.name} keeps readers engaged with suspense, tension, and unexpected twists.`,
    horror: `Readers looking for atmosphere, mystery, and unsettling moments may find ${book.name} particularly compelling.`,
    historical: `${book.name} offers an engaging way to explore another time period through storytelling.`,
    biography: `Readers interested in real lives and personal journeys may appreciate the perspective found in ${book.name}.`,
    "self-help": `${book.name} provides practical ideas and reflection for readers seeking personal growth.`,
  };

  const popularity =
    book.likes > 1200
      ? "It is one of the most popular books in the Tiny Library collection."
      : book.likes > 800
        ? "It has become a reader favorite among Tiny Library members."
        : "It is a hidden gem that deserves more attention.";

  return `${categoryDescriptions[book.category] ?? `${book.name} offers a unique reading experience.`} Written by ${book.author}, this title showcases the author&apos;s style and perspective. ${popularity}`;
}

export function getAllCategories(): Category[] {
  return categories as Category[];
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return (categories as Category[]).find(
    (category) => category.slug.toLowerCase() === slug.toLowerCase(),
  );
}

export async function getBooksByCategory(
  categorySlug: string,
): Promise<Book[]> {
  const books = await getAllBooks();

  return books.filter(
    (book) => book.category.toLowerCase() === categorySlug.toLowerCase(),
  );
}
