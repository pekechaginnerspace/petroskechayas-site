"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const services = [
  {
    id: "therapy",
    label: "Ψυχοθεραπεία",
    lead: "Για δυσκολίες που βαραίνουν εσένα ή τις σχέσεις σου, και για μοτίβα που επαναλαμβάνονται.",
    body: "Ατομική ψυχοθεραπεία και θεραπεία ζεύγους, με βάση τη Συστημική Θεραπεία, τη Θεραπεία Εστιασμένη στις Λύσεις, τη Θεραπεία Αποδοχής και Δέσμευσης (ACT) και το mindfulness.",
    link: "Για την ψυχοθεραπεία →",
    href: "/psychotherapeia",
  },
  {
    id: "counselling",
    label: "Συμβουλευτική",
    lead: "Δεν χρειάζεται να υπάρχει κάποια δυσκολία. Όλοι μπορούν να επωφεληθούν.",
    body: "Υποστήριξη για τη λήψη αποφάσεων, την αυτοβελτίωση και την ανάπτυξη ικανοτήτων. Ατομικά, οικογενειακά ή ομαδικά, δια ζώσης ή online.",
    link: "Για τη συμβουλευτική →",
    href: "/psychotherapeia",
  },
  {
    id: "neuro",
    label: "Νευροψυχολογική αξιολόγηση",
    lead: "Μια καθαρή εικόνα για τη μνήμη, την προσοχή και τη σκέψη σου.",
    body: "Νευροψυχολογική και μαθησιακή αξιολόγηση, αξιολόγηση νοημοσύνης, διερεύνηση ΔΕΠΥ σε ενήλικες, διαχείριση άνοιας και γνωστική αποκατάσταση.",
    link: "Για την αξιολόγηση →",
    href: "/neuropsychologiki-axiologisi",
  },
];

export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = services[active];

  // Πλοήγηση με τα βελάκια, όπως ορίζει το WAI-ARIA για tabs.
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = services.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <div className="stack-lg">
      <div role="tablist" aria-label="Υπηρεσίες" className="tablist">
        {services.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-controls={`panel-${x.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className="tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div
        key={s.id}
        role="tabpanel"
        id={`panel-${s.id}`}
        aria-labelledby={`tab-${s.id}`}
        className="split tabpanel"
      >
        <p className="panel-lead">{s.lead}</p>
        <div className="stack soft">
          <p>{s.body}</p>
          <Link href={s.href} className="brush link-accent">
            {s.link}
          </Link>
        </div>
      </div>
    </div>
  );
}
