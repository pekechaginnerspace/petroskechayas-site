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
            Η δουλειά μου στο γραφείο συνεχίζεται στο let&apos;s be mindful: ένα οικοσύστημα για την ψυχική, νοητική και
            κοινωνική υγεία, με εφαρμογές ενσυνειδητότητας, podcast καθοδηγούμενων διαλογισμών και εκπαίδευση για
            ειδικούς ψυχικής υγείας.
          </p>
          <a href={e.href} className="button lift ink" target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>
            Επισκέψου το letsbemindful.gr
          </a>
        </div>
      </div>
    </section>
  );
}
