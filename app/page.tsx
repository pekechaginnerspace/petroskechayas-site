import Link from "next/link";
import Image from "next/image";
import Kanji from "@/components/Kanji";
import ServiceTabs from "@/components/ServiceTabs";
import Contact from "@/components/Contact";
import Ecosystem from "@/components/Ecosystem";
import ReadingSection from "@/components/ReadingSection";
import { featured, pick } from "@/lib/articles";
import { site } from "@/lib/site";

const steps = [
  { title: "Η πρώτη επαφή", text: "Στην πρώτη συνεδρία θα κατανοήσουμε τι χρειάζεσαι." },
  {
    title: "Η πορεία",
    text: "Όσο δύσκολο κι είναι αυτό που σε φέρνει εδώ, θα έχουμε στον νου μας και το προς τα πού θα ήθελες να κινηθείς.",
  },
  {
    title: "Η ολοκλήρωση",
    text: "Η ολοκλήρωση του κύκλου συνεδριών έρχεται όταν εμπεδώνεται η αυτοπεποίθηση και η ανθεκτικότητα.",
  },
];

const credentials = [
  "Ψυχολόγος Α.Π.Θ., MSc Γνωστικής Ψυχολογίας και Νευροψυχολογίας",
  "Υποψήφιος Διδάκτωρ Ιατρικής Α.Π.Θ., στον τομέα της Νευροεπιστήμης",
  "Πάνω από 19.000 ώρες ψυχοθεραπευτικής πράξης",
  "Εκπαίδευση στη MBCT από το Oxford Mindfulness Foundation",
  "Εκπαιδευτής Συστημικής Ψυχοθεραπείας, ACT και Mindfulness · Επόπτης ψυχοθεραπευτών",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Psychologist",
  name: site.name,
  url: site.url,
  telephone: "+306973424100",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Λασκαράτου 24",
    postalCode: "54646",
    addressLocality: "Θεσσαλονίκη",
    addressCountry: "GR",
  },
  sameAs: site.socials.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero με δύο μονοπάτια */}
      <section className="wrap hero">
        <Kanji char="息" meaning="ΙΚΙ · ΑΝΑΣΑ" label="ανάσα" className="hero-kanji" />
        <div className="hero-text">
          <p className="eyebrow ink-load d1">{site.role}</p>
          <h1 className="ink-load d2">Εδώ μπορείς να σταθείς, να κατανοήσεις και να επιλέξεις ό,τι σε εξελίσσει.</h1>
        </div>
        <nav aria-label="Από πού θέλεις να ξεκινήσεις" className="paths ink-load d3">
          <Link href="/psychotherapeia" className="path lift">
            <span className="path-label">ΜΟΝΟΠΑΤΙ ΠΡΩΤΟ</span>
            <span className="path-title">Χρειάζομαι έναν χώρο για να ακουστώ</span>
            <span className="path-go">Ψυχοθεραπεία και συμβουλευτική →</span>
          </Link>
          <Link href="/neuropsychologiki-axiologisi" className="path lift">
            <span className="path-label">ΜΟΝΟΠΑΤΙ ΔΕΥΤΕΡΟ</span>
            <span className="path-title">Χρειάζομαι αξιολόγηση</span>
            <span className="path-go">Νευροψυχολογική αξιολόγηση →</span>
          </Link>
        </nav>
      </section>

      {/* Ήσυχη ενότητα: ο κύκλος που αναπνέει */}
      <section className="band-alt quiet" aria-label="Μια ανάσα">
        <div className="breath" aria-hidden="true" />
        <p className="statement ink">
          Η ετοιμότητά μας για την επόμενη χρήσιμη αλλαγή μας έρχεται πράττοντας.
        </p>
        <p className="cue ink">Κάθε αναπνοή και μία νέα αρχή, μία νέα ευκαιρία.</p>
      </section>

      {/* Υπηρεσίες */}
      <section id="services" className="wrap section stack-lg" aria-labelledby="services-title">
        <h2 id="services-title" className="ink">
          Υπηρεσίες
        </h2>
        <ServiceTabs />
      </section>

      {/* Σχετικά */}
      <section id="about" className="wrap section split center" aria-labelledby="about-title">
        <Image
          src="/petros-kechayas.jpg"
          alt="Ο Πέτρος Κεχαγιάς"
          width={1086}
          height={1448}
          sizes="(max-width: 700px) 100vw, 400px"
          className="portrait-img ink"
        />
        <div className="stack" style={{ maxWidth: 560 }}>
          <h2 id="about-title" className="ink">
            Ποιος είμαι
          </h2>
          <p className="soft ink">
            Είμαι ψυχολόγος ΑΠΘ, με άδεια ασκήσεως επαγγέλματος και έδρα τη Θεσσαλονίκη. Δουλεύω με εφήβους, ενήλικες,
            ζευγάρια και οικογένειες, και συνδυάζω την ψυχοθεραπεία με τη νευροψυχολογία. Βλέπω τον άνθρωπο σφαιρικά, ως
            το πιο διαμορφωμένο, διαμορφώσιμο και διαμορφωτικό ον του γνωστού σύμπαντος...
          </p>
          <ul className="lined ink" style={{ fontSize: 16 }}>
            {credentials.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <Link href="/viografiko" className="brush link-accent ink">
            Πλήρες βιογραφικό →
          </Link>
        </div>
      </section>

      {/* Πώς ξεκινάμε */}
      <section className="band-deep">
        <div className="wrap section stack-lg" style={{ gap: 64 }}>
          <h2 className="ink">Τρία στάδια</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="ink">
                <span className="num" aria-hidden="true">
                  {["一", "二", "三"][i]}
                </span>
                <strong>{s.title}</strong>
                <span className="desc">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ReadingSection items={pick(featured.home)} title="Τοποθετήσεις" />

      <Ecosystem />

      <Contact showMeaning />
    </>
  );
}
