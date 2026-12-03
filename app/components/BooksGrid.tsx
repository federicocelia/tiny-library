import Link from "next/link";

import BookCard from "./BookCard";
import type { Book } from "../types";

type BooksGridProps = {
  books: Book[];
};

export default function BooksGrid({ books }: BooksGridProps) {
  return (
    <section
      className="
        grid
        gap-10
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
    >
      {books.map((book) => (
        <Link href={`/books/${book.id}`} key={book.id}>
          <BookCard book={book} />
        </Link>
      ))}
    </section>
  );
}
