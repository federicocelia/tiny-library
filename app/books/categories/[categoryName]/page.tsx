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
      <div>
        <h1 className="text-4xl font-bold">{category.label}</h1>

        <p className="text-muted-foreground mt-2">
          {booksInCategory.length} books found
        </p>
      </div>

      <BooksGrid books={booksInCategory} />
    </section>
  );
}
