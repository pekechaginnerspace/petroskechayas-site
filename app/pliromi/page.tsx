import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Πληρωμή μέσω IRIS",
  description: "Πληρωμή συνεδρίας μέσω IRIS με σάρωση του κωδικού QR από την εφαρμογή της τράπεζάς σου.",
  alternates: { canonical: "/pliromi" },
  robots: { index: false },
};

export default function PaymentPage() {
  return (
    <section className="wrap contact" style={{ paddingTop: "clamp(48px, 7vw, 96px)" }}>
      <p className="eyebrow ink-load d1">Πληρωμή</p>
      <h1 className="ink-load d2">Πληρωμή μέσω IRIS</h1>
      <p className="lead ink-load d2" style={{ maxWidth: 560 }}>
        Άνοιξε την εφαρμογή της τράπεζάς σου, διάλεξε πληρωμή μέσω IRIS και σάρωσε τον κωδικό.
      </p>
      <img
        src="/iris-qr.png"
        alt="Κωδικός QR για πληρωμή μέσω IRIS στον Πέτρο Κεχαγιά"
        width={245}
        height={245}
        className="ink-load d3"
        style={{ background: "#fff", padding: 16, border: "1px solid var(--line)" }}
      />
      <Link href="/plaisio-synedrion" className="brush link-accent" style={{ alignSelf: "center" }}>
        Το πλαίσιο των συνεδριών →
      </Link>
    </section>
  );
}
