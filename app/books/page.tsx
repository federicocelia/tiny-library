import Link from "next/link";

import BookCard from "../components/BookCard";
import { getAllBooks } from "../lib/books";

export default async function BooksPage() {
  const books = await getAllBooks();

  return (
    <main className="px-8 py-12 md:px-12 lg:px-20">
      <div className="mb-12">
        <h1 className="mb-4 text-5xl font-bold">Books</h1>

        <p className="text-lg text-gray-600">
          Browse the Tiny Library collection.
        </p>
      </div>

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
    </main>
  );
}
