import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b px-6 py-4">
      <Link href="/">
        <Image
          src="/tinylibrary-logo.webp"
          alt="Tiny Library Logo"
          width={120}
          height={120}
          priority
        />
      </Link>

      <div className="flex gap-6">
        <Link href="/books">Books</Link>
        <Link href="/about">About</Link>
      </div>
    </nav>
  );
}
