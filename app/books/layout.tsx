import CategoryNav from "../components/CategoryNav";
import { getAllCategories } from "../lib/books";
import BooksSearch from "../components/BooksSearch";
import type { BooksLayoutProps } from "../types/index";

export default function BooksLayout({ children }: BooksLayoutProps) {
  const categories = getAllCategories();

  return (
    <div className="px-8 py-12 md:px-12 lg:px-20">
      {/* Mobile Navigation */}
      <CategoryNav categories={categories} mobile />
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-end">
        <BooksSearch />
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:grid lg:grid-cols-[220px_1fr] lg:gap-12 xl:grid-cols-[240px_1fr]">
        <aside className="pt-4">
          <CategoryNav categories={categories} />
        </aside>

        <main>{children}</main>
      </div>

      {/* Mobile Content */}
      <div className="lg:hidden">{children}</div>
    </div>
  );
}
