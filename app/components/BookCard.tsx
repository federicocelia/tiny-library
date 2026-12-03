import Image from "next/image";
import Pill from "./Pill";
import type { BookCardProps } from "../types";

export default function BookCard({ book }: BookCardProps) {
  return (
    <article
      className="
       overflow-hidden
    rounded-lg
    border
    border-gray-300
    bg-white
    transition-all
    duration-300
    hover:-translate-y-1
    hover:border-orange-100
    hover:shadow-[0_4px_16px_rgba(249,115,22,0.15)]
    focus-within:border-orange-500
    focus-within:shadow-[0_4px_16px_rgba(249,115,22,0.15)]"
    >
      <Image
        src={book.image}
        alt={book.name}
        width={400}
        height={600}
        className="h-72 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="mb-3 text-2xl font-bold leading-tight">{book.name}</h2>

        <p className="mb-4 text-xl text-gray-700">{book.author}</p>

        <div className="mb-4">
          <Pill category={book.category} />
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <span className="text-xl">♡</span>
          <span>{book.likes}</span>
        </div>
      </div>
    </article>
  );
}
