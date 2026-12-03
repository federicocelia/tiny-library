import Link from "next/link";
import type { ReactNode } from "react";

import { getAllCategories } from "../lib/books";

type BooksLayoutProps = {
  children: ReactNode;
};

export default function BooksLayout({ children }: BooksLayoutProps) {
  const categories = getAllCategories();

  return (
    <div className="px-8 py-12 md:px-12 lg:px-20">
      {/* Mobile Category Navigation */}
      <nav className="mb-10 overflow-x-auto border-b border-gray-200 pb-4 lg:hidden">
        <ul className="flex min-w-max gap-8">
          <li>
            <Link
              href="/books"
              className="text-sm font-medium uppercase tracking-wider text-orange-500"
            >
              All
            </Link>
          </li>

          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/books/categories/${category.slug}`}
                className="text-sm font-medium uppercase tracking-wider text-gray-600 transition-colors hover:text-orange-500"
              >
                {category.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop Layout */}
      <div className="hidden lg:grid lg:grid-cols-[220px_1fr] lg:gap-12 xl:grid-cols-[240px_1fr]">
        <aside className="pt-4">
          <nav>
            <ul className="space-y-6">
              <li>
                <Link
                  href="/books"
                  className="block border-l-2 border-orange-500 pl-4 text-sm font-medium uppercase tracking-wider text-orange-500"
                >
                  All
                </Link>
              </li>

              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/books/categories/${category.slug}`}
                    className="block pl-4 text-sm font-medium uppercase tracking-wider text-gray-700 transition-colors hover:text-orange-500"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div>{children}</div>
      </div>

      {/* Mobile Content */}
      <div className="lg:hidden">{children}</div>
    </div>
  );
}
