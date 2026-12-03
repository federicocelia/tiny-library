import BooksGrid from "../components/BooksGrid";
import { getAllBooks } from "../lib/books";

export default async function BooksPage() {
  const books = await getAllBooks();

  const filteredBooks = books;

  return (
    <main>
      <div className="mb-12">
        <h1 className="mb-4 text-5xl font-bold">Books</h1>

        <p className="text-lg text-gray-600">
          Browse the Tiny Library collection.
        </p>
      </div>

      <BooksGrid books={filteredBooks} />
    </main>
  );
}
