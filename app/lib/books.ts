import books from "../data/books.json";
import type { Book } from "../types";

export async function getAllBooks(): Promise<Book[]> {
  return books as Book[];
}

export async function getBookById(id: string | number): Promise<Book> {
  const book = (books as Book[]).find((book) => String(book.id) === String(id));

  if (!book) {
    throw new Error(`Book with id ${id} not found`);
  }

  return book;
}
