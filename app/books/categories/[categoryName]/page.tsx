import BooksGrid from "@/app/components/BooksGrid";
import { getBooksByCategory, getCategoryBySlug } from "@/app/lib/books";
import { notFound } from "next/navigation";
import type { CategoryPageProps } from "@/app/types";

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categoryName } = await params;
  const category = getCategoryBySlug(categoryName);

  if (!category) {
    notFound();
  }

  const booksInCategory = await getBooksByCategory(categoryName);

  return (
    <section className="space-y-8">
      <div className="mb-12">
        <h1 className="mb-4 text-5xl font-bold">{category.label}</h1>

        <p className="text-lg text-gray-600">
          {booksInCategory.length} books found
        </p>
      </div>

      <BooksGrid books={booksInCategory} />
    </section>
  );
}
