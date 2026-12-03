import NavLink from "./NavLink";
import type { CategoryNavProps } from "../types";

export default function CategoryNav({
  categories,
  mobile = false,
}: CategoryNavProps) {
  if (mobile) {
    return (
      <nav className="mb-10 overflow-x-auto border-b border-gray-200 pb-4 lg:hidden">
        <ul className="flex min-w-max gap-8">
          <li>
            <NavLink
              href="/books"
              className="text-sm font-medium uppercase tracking-wider text-gray-600 transition-colors hover:text-orange-500"
              activeClassName="text-orange-500"
            >
              All
            </NavLink>
          </li>

          {categories.map((category) => (
            <li key={category.slug}>
              <NavLink
                href={`/books/categories/${category.slug}`}
                className="text-sm font-medium uppercase tracking-wider text-gray-600 transition-colors hover:text-orange-500"
                activeClassName="text-orange-500"
              >
                {category.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav>
      <ul className="space-y-6">
        <li>
          <NavLink
            href="/books"
            className="block pl-4 text-sm font-medium uppercase tracking-wider text-gray-700 transition-colors hover:text-orange-500"
            activeClassName="border-l-2 border-orange-500 text-orange-500"
          >
            All
          </NavLink>
        </li>

        {categories.map((category) => (
          <li key={category.slug}>
            <NavLink
              href={`/books/categories/${category.slug}`}
              className="block pl-4 text-sm font-medium uppercase tracking-wider text-gray-700 transition-colors hover:text-orange-500"
              activeClassName="border-l-2 border-orange-500 text-orange-500"
            >
              {category.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
