import Link from "next/link";
import Image from "next/image";

import NavLink from "./NavLink";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b px-6 py-4">
      <Link
        href="/"
        className="transition-colors duration-200 hover:text-orange-500 focus:outline-none focus:text-orange-500"
      >
        <Image
          src="/tinylibrary-logo.webp"
          alt="Tiny Library Logo"
          width={120}
          height={120}
          priority
        />
      </Link>

      <div className="flex gap-6">
        <NavLink href="/books" matchPrefix>
          Books
        </NavLink>

        <NavLink href="/about">About</NavLink>
      </div>
    </nav>
  );
}
