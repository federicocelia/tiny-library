import BooksGrid from "../components/BooksGrid";
import { getAllBooks } from "../lib/books";
import type { BooksPageProps } from "../types/index";

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const books = await getAllBooks();

  const params = await searchParams;
  const query = params.query ?? "";

  const filteredBooks = query
    ? books.filter((book) => {
        const searchTerm = query.toLowerCase();

        return (
          book.name.toLowerCase().includes(searchTerm) ||
          book.author.toLowerCase().includes(searchTerm)
        );
      })
    : books;

  return (
    <main>
      <div className="mb-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="mb-4 text-4xl font-bold lg:text-5xl">Books</h1>

            <p className="text-lg text-gray-600">
              Browse the Tiny Library collection.
            </p>
          </div>
        </div>
      </div>

      {filteredBooks.length > 0 ? (
        <>
          <p className="mb-8 text-sm uppercase tracking-wider text-gray-500">
            {filteredBooks.length} book
            {filteredBooks.length !== 1 ? "s" : ""} found
          </p>

          <BooksGrid books={filteredBooks} />
        </>
      ) : query ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
          <h2 className="mb-4 text-2xl font-semibold">No books found</h2>

          <p className="text-gray-600">
            No books matched <span className="font-medium">{query}</span>. Try
            searching for a different title, author, or keyword.
          </p>
        </div>
      ) : (
        <BooksGrid books={books} />
      )}
    </main>
  );
}
