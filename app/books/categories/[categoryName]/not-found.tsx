import Link from "next/link";

export default function NotFound() {
  return (
    <main className="px-8 py-24 text-center">
      <h1 className="mb-6 text-5xl font-bold">Book Not Found</h1>

      <p className="mb-8 text-gray-600">
        The book you are looking for does not exist.
      </p>

      <Link
        href="/books"
        className="inline-block border border-black px-6 py-3 hover:bg-black hover:text-white"
      >
        Back to Books
      </Link>
    </main>
  );
}
