"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLinkProps } from "../types";

export default function NavLink({
  href,
  children,
  matchPrefix = false,
  className = "",
}: NavLinkProps) {
  const pathname = usePathname();

  const isActive = matchPrefix ? pathname.startsWith(href) : pathname === href;

  return (
    <Link
      href={href}
      className={`${className} ${
        isActive
          ? "text-orange-500"
          : "hover:text-orange-500 focus:text-orange-500"
      }`}
    >
      {children}
    </Link>
  );
}
