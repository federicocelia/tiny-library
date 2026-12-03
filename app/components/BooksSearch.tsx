import Form from "next/form";

import type { BooksSearchProps } from "../types";

export default function BooksSearch({ query = "" }: BooksSearchProps) {
  return (
    <Form action="/books" className="w-full lg:w-[320px] xl:w-[360px]">
      <input
        type="text"
        name="query"
        defaultValue={query}
        placeholder="Search for a book"
        className="w-full rounded-full border border-gray-400 bg-white px-6 py-3 text-sm focus:border-orange-500 focus:outline-none"
      />
    </Form>
  );
}
