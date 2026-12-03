import Image from "next/image";
import { notFound } from "next/navigation";

import Pill from "@/app/components/Pill";
import { getBookById, getRecommendation } from "@/app/lib/books";
import type { BookDetailPageProps } from "@/app/types";

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { id } = await params;

  const book = await getBookById(id);

  if (!book) {
    notFound();
  }
  const recommendation = getRecommendation(book);

  const formattedDate = new Date(book.dateAdded).toLocaleDateString("en-US");

  return (
    <main className="px-8 py-12 md:px-12 lg:px-20">
      <section className="flex flex-col gap-12 lg:flex-row lg:items-start">
        {/* Cover */}

        <div className="flex-1">
          <Image
            src={book.image}
            alt={book.name}
            width={800}
            height={1200}
            priority
            className="w-full rounded-lg object-cover"
          />
        </div>

        {/* Details */}

        <div className="flex-1 lg:max-w-md">
          <div className="mb-6 flex items-center gap-2 text-gray-500">
            <span className="text-xl">♡</span>
            <span>{book.likes}</span>
          </div>

          <h1 className="mb-4 text-5xl font-bold">{book.name}</h1>

          <div className="mb-6">
            <Pill category={book.category} />
          </div>

          <p className="mb-6 text-2xl text-gray-700">{book.author}</p>

          <p className="mb-10 text-gray-500">Added on {formattedDate}</p>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold">
              Why you might like this book
            </h2>

            <p className="leading-relaxed text-gray-700">{recommendation}</p>
          </section>
        </div>
      </section>
    </main>
  );
}
