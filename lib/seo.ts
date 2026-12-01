import type { Metadata } from "next";
import { site } from "./site";

// Κοινές ρυθμίσεις SEO: canonical, Open Graph, Twitter και δομημένα δεδομένα.

export const ids = {
  website: `${site.url}/#website`,
  person: `${site.url}/#person`,
  practice: `${site.url}/#practice`,
};

export function pageMeta({
  title,
  description,
  path,
  image = "/og/default.jpg",
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  absoluteTitle?: boolean;
}): Metadata {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url,
      siteName: site.name,
      locale: "el_GR",
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

// Περικοπή περιγραφής στους ~155 χαρακτήρες, σε όριο λέξης.
export function clip(text: string, max = 155) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return t.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: it.path === "/" ? site.url : `${site.url}${it.path}`,
  })),
});

export const faqPage = (faq: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const person = {
  "@type": "Person",
  "@id": ids.person,
  name: site.name,
  url: site.url,
  image: `${site.url}/petros-kechayas.jpg`,
  jobTitle: "Ψυχολόγος, Νευροψυχολόγος, Ψυχοθεραπευτής",
  description: "MSc Ψυχολόγος, Νευροψυχολόγος, Ψυχοθεραπευτής, Εκπαιδευτής & Επόπτης",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης" },
  knowsAbout: [
    "Ψυχοθεραπεία",
    "Νευροψυχολογία",
    "Νευροψυχολογική αξιολόγηση",
    "Θεραπεία Αποδοχής και Δέσμευσης (ACT)",
    "Συστημική Ψυχοθεραπεία",
    "Ενσυνειδητότητα (Mindfulness)",
    "MBCT",
  ],
  worksFor: { "@id": ids.practice },
  sameAs: [...site.socials.map((s) => s.href), site.ecosystem.href],
};

export const practice = {
  "@type": ["Psychologist", "MedicalBusiness"],
  "@id": ids.practice,
  name: `${site.name} · Ψυχολόγος`,
  url: site.url,
  image: `${site.url}/petros-kechayas.jpg`,
  logo: `${site.url}/icon.png`,
  description: site.description,
  telephone: "+306973424100",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Λασκαράτου 24",
    addressLocality: "Θεσσαλονίκη",
    addressRegion: "Κεντρική Μακεδονία",
    postalCode: "54646",
    addressCountry: "GR",
  },
  geo: { "@type": "GeoCoordinates", latitude: 40.5977829, longitude: 22.9547914 },
  hasMap: site.mapHref,
  areaServed: [{ "@type": "City", name: "Θεσσαλονίκη" }, { "@type": "Country", name: "Ελλάδα" }],
  availableLanguage: ["el"],
  founder: { "@id": ids.person },
  employee: { "@id": ids.person },
  sameAs: site.socials.map((s) => s.href),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Υπηρεσίες",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ψυχοθεραπεία", url: `${site.url}/psychotherapeia` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Συμβουλευτική", url: `${site.url}/psychotherapeia` } },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Νευροψυχολογική αξιολόγηση", url: `${site.url}/neuropsychologiki-axiologisi` },
      },
    ],
  },
};

export const website = {
  "@type": "WebSite",
  "@id": ids.website,
  url: site.url,
  name: site.name,
  inLanguage: "el",
  publisher: { "@id": ids.person },
};

export const graph = (...nodes: object[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
