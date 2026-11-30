import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap contact" style={{ minHeight: "60vh" }}>
      <img src="/enso.png" alt="" aria-hidden="true" className="contact-enso" style={{ opacity: 0.5 }} />
      <h1>Αυτή η σελίδα δεν υπάρχει.</h1>
      <Link href="/" className="button lift">
        Επιστροφή στην αρχική
      </Link>
    </section>
  );
}
