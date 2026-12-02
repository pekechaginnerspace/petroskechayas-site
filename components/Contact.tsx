import Link from "next/link";
import { bookingExternal, bookingHref, site } from "@/lib/site";

// Κλείσιμο κάθε σελίδας: το enso ολοκληρώνεται και καλεί σε επικοινωνία.
export default function Contact({
  title = "Η ζωή δεν είναι κάτι που μας συμβαίνει. Η ζωή είναι κάτι που φτιάχνουμε. Ξεκινάμε;",
  cta = "Κλείσε ραντεβού",
  id = "contact",
  showMeaning = false,
}: {
  title?: string;
  cta?: string;
  id?: string;
  showMeaning?: boolean;
}) {
  const ext = bookingExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <section id={id} className="wrap contact" aria-labelledby={`${id}-title`}>
      <img src="/enso.png" alt="" aria-hidden="true" className="contact-enso enso-mask" />
      {showMeaning && (
        <p className="enso-meaning ink">
          Στη φιλοσοφία του zen, ο κύκλος enso σχεδιάζεται με πινέλο, μονομιάς, χωρίς διακοπή, ακόμη κι αν μοιάζει ατελής.
        </p>
      )}
      <h2 id={`${id}-title`} className="ink" style={{ maxWidth: 680 }}>
        {title}
      </h2>
      <a href={bookingHref} className="button lift" {...ext}>
        {cta}
      </a>
      <div className="contact-grid">
        <div>
          <span className="contact-label">Γραφείο</span>
          <a className="brush" href={site.mapHref} target="_blank" rel="noopener noreferrer">
            {site.address}
          </a>
        </div>
        <div>
          <span className="contact-label">Τηλέφωνο</span>
          <a className="brush" href={site.phoneHref}>
            {site.phone}
          </a>
          <span className="muted">{site.phoneNote}</span>
        </div>
        <div>
          <span className="contact-label">Email</span>
          <a className="brush" href={site.emailHref}>
            {site.email}
          </a>
        </div>
        <div>
          <span className="contact-label">Online</span>
          <span>{site.online}</span>
        </div>
      </div>
      <div className="contact-newsletter">
        <span className="contact-label">Newsletter</span>
        <p className="soft">
          Προσκλήσεις σε εργαστήρια, ψυχοεκπαιδευτικό υλικό και νέα από το {site.ecosystem.name}, στο email σου.
        </p>
        <a className="button-ghost lift" href={site.newsletterUrl} target="_blank" rel="noopener noreferrer">
          Γράψου στο newsletter
        </a>
      </div>
      <Link href="/plaisio-synedrion" className="brush link-accent" style={{ alignSelf: "center", fontSize: 16 }}>
        Διάβασε το πλαίσιο των συνεδριών →
      </Link>
    </section>
  );
}
