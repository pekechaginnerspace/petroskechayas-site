import Link from "next/link";
import Seal from "./Seal";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <div className="footer-col">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>Τα κείμενα του site αποτελούν πνευματική ιδιοκτησία του συγγραφέα.</span>
      </div>
      <Seal small />
      <nav aria-label="Δευτερεύον μενού" className="footer-links">
        {site.socials.map((s) => (
          <a key={s.href} href={s.href} className="brush" target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
        <Link href="/plaisio-synedrion" className="brush">
          Πλαίσιο συνεδριών
        </Link>
        <a href={site.ecosystem.href} className="brush" target="_blank" rel="noopener noreferrer">
          letsbemindful.gr
        </a>
      </nav>
    </footer>
  );
}
