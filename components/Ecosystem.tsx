import { site } from "@/lib/site";

// Σύνδεση με το οικοσύστημα let's be mindful.
export default function Ecosystem() {
  const e = site.ecosystem;
  return (
    <section className="band-alt" aria-labelledby="eco-title">
      <div className="wrap section split center">
        <div className="stack">
          <p className="eyebrow ink">Μέρος του οικοσυστήματος</p>
          <h2 id="eco-title" className="ink">
            {e.name}
          </h2>
          <p className="serif ink" style={{ fontSize: "clamp(22px, 2.4vw, 28px)" }}>
            {e.tagline}
          </p>
        </div>
        <div className="stack soft">
          <p className="ink">
            Η ενσυνειδητότητα (mindfulness) βρίσκεται στον πυρήνα της ψυχοθεραπευτικής και εκπαιδευτικής μου προσέγγισης.
            Πέρα από την εφαρμογή της στις ατομικές συνεδρίες, έχω δημιουργήσει το project Let&apos;s Be Mindful για την
            προαγωγή της σε ατομικά, κοινωνικά και οργανωσιακά πλαίσια.
          </p>
          <a href={e.href} className="button lift ink" target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>
            Επισκέψου το letsbemindful.gr
          </a>
        </div>
      </div>
    </section>
  );
}
