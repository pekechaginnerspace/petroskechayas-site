"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Seal from "./Seal";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="wrap site-header">
      <Link href="/" className="brand">
        <Seal />
        <span>{site.name}</span>
      </Link>
      <nav aria-label="Κύριο μενού" className="site-nav">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="brush"
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
