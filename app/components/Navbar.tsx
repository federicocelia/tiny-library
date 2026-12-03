import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b px-6 py-4">
      <Link href="/" className="text-xl font-bold">
        Tiny Library
      </Link>

      <div className="flex gap-4">
        <Link href="/books">Books</Link>
        <Link href="/about">About</Link>
      </div>
    </nav>
  );
}
