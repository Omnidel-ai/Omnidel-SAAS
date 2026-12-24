"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/company";

/** The main pages, with the open one marked. */
export function NavLinks() {
  const here = usePathname();
  return nav.map((n) => (
    <Link key={n.href} href={n.href} aria-current={n.href === here ? "page" : undefined}>
      <span>{n.label}</span>
    </Link>
  ));
}
