"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type MouseEvent } from "react";
import Seal from "./Seal";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  // Μετάβαση στην ενότητα επικοινωνίας: κάθε σελίδα έχει τη δική της στο τέλος,
  // οπότε πηγαίνουμε εκεί άμεσα, χωρίς φόρτωση της αρχικής και χωρίς αργή κύλιση.
  const goToContact = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const target = document.getElementById("contact");
    e.preventDefault();
    if (target) {
      jumpTo(target);
      history.replaceState(null, "", "#contact");
    } else {
      router.push("/#contact");
    }
  };

  // Όταν φτάνουμε σε σελίδα με #contact, εξασφαλίζουμε ότι καταλήγουμε εκεί.
  useEffect(() => {
    if (window.location.hash !== "#contact") return;
    const t = window.setTimeout(() => {
      const target = document.getElementById("contact");
      if (target) jumpTo(target);
    }, 60);
    return () => window.clearTimeout(t);
  }, [pathname]);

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
            onClick={item.href === "/#contact" ? goToContact : undefined}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function jumpTo(target: HTMLElement) {
  // Στόχος: να φαίνονται ο τίτλος και το κουμπί «Κλείσε ραντεβού» μαζί.
  const heading = target.querySelector<HTMLElement>("h2") ?? target;
  const button = target.querySelector<HTMLElement>(".button");
  let y = heading.getBoundingClientRect().top + window.scrollY - 48;
  if (button) {
    const buttonBottom = button.getBoundingClientRect().bottom + window.scrollY;
    if (buttonBottom - y > window.innerHeight - 32) y = buttonBottom - window.innerHeight + 32;
  }
  window.scrollTo({ top: Math.max(0, y), behavior: "instant" as ScrollBehavior });
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
}
