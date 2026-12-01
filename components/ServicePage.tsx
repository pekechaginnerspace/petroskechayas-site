import Link from "next/link";
import Kanji from "./Kanji";
import Contact from "./Contact";
import ReadingSection from "./ReadingSection";
import JsonLd from "./JsonLd";
import type { Article } from "@/lib/articles";
import { breadcrumbs, faqPage, ids } from "@/lib/seo";
import { site } from "@/lib/site";

type Fact = { term: string; value: string };
type Cell = { title: string; text?: string };
type Step = { title: string; text: string };
type Faq = { q: string; a: React.ReactNode; aText?: string };
type Offer = { title: string; text: string; note?: string };

const NUMS = ["一", "二", "三", "四", "五", "六"];

// Κοινή φόρμα για κάθε σελίδα υπηρεσίας.
export default function ServicePage(props: {
  url: string;
  serviceTypes: string[];
  path: string;
  title: string;
  intro: string;
  kanji: { char: string; meaning: string; label: string };
  facts: Fact[];
  offersTitle: string;
  offers: Offer[];
  listTitle: string;
  list: string[];
  cellsTitle: string;
  cells: Cell[];
  stepsTitle: string;
  steps: Step[];
  quote?: string;
  credentials?: string[];
  faq: Faq[];
  reading: Article[];
  contactTitle: string;
  contactCta: string;
}) {
  const pageUrl = `${site.url}${props.url}`;
  const faqForSchema = props.faq
    .map((f) => ({ q: f.q, a: typeof f.a === "string" ? f.a : (f.aText ?? "") }))
    .filter((f) => f.a && !f.a.startsWith("["));
  return (
    <>
      <JsonLd
        nodes={[
          {
            "@type": "Service",
            "@id": `${pageUrl}#service`,
            name: props.title,
            description: props.intro,
            url: pageUrl,
            serviceType: props.serviceTypes,
            provider: { "@id": ids.practice },
            areaServed: { "@type": "City", name: "Θεσσαλονίκη" },
            availableLanguage: "el",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: props.offersTitle,
              itemListElement: props.offers.map((o) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: o.title, description: o.text },
              })),
            },
          },
          faqPage(faqForSchema),
          breadcrumbs([
            { name: "Αρχική", path: "/" },
            { name: props.title, path: props.url },
          ]),
        ]}
      />
      <section className="wrap section split end" style={{ paddingTop: "clamp(48px, 7vw, 96px)" }}>
        <div className="stack" style={{ gap: 28 }}>
          <Link href="/" className="brush muted ink-load d1" style={{ alignSelf: "flex-start", fontSize: 15 }}>
            ← Αρχική
          </Link>
          <p className="eyebrow ink-load d1">{props.path}</p>
          <h1 className="ink-load d2">{props.title}</h1>
          <p className="lead ink-load d2">{props.intro}</p>
        </div>
        <div className="stack" style={{ gap: 40 }}>
          <Kanji {...props.kanji} compact />
          <dl className="facts ink-load d3">
            {props.facts.map((f) => (
              <div key={f.term}>
                <dt>{f.term}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Τι προσφέρω */}
      <section className="wrap section stack-lg" aria-labelledby="offers-title" style={{ paddingTop: 0 }}>
        <h2 id="offers-title" className="ink">
          {props.offersTitle}
        </h2>
        <ul className="offers">
          {props.offers.map((o) => (
            <li key={o.title} className="ink">
              <h3>{o.title}</h3>
              <p className="soft">{o.text}</p>
              {o.note && <p className="offer-note">{o.note}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="band-alt">
        <div className="wrap section split">
          <div className="stack">
            <h2 className="ink">{props.listTitle}</h2>
            <ul className="lined">
              {props.list.map((item) => (
                <li key={item} className="ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="stack">
            <h2 className="ink">{props.cellsTitle}</h2>
            <div className="cells ink">
              {props.cells.map((c) => (
                <div key={c.title}>
                  {c.text ? <strong>{c.title}</strong> : <span style={{ color: "var(--text)", fontSize: 18 }}>{c.title}</span>}
                  {c.text && <span>{c.text}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band-deep">
        <div className="wrap section stack-lg" style={{ gap: 64 }}>
          <h2 className="ink">{props.stepsTitle}</h2>
          <ol className="steps">
            {props.steps.map((s, i) => (
              <li key={s.title} className="ink">
                <span className="num" aria-hidden="true">
                  {NUMS[i]}
                </span>
                <strong>{s.title}</strong>
                <span className="desc">{s.text}</span>
              </li>
            ))}
          </ol>
          {props.credentials && (
            <ul className="credentials ink">
              {props.credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {props.quote && (
        <section className="quiet" aria-label="Μια σκέψη">
          <p className="statement ink">{props.quote}</p>
        </section>
      )}

      <section className="wrap section faq" style={props.quote ? { paddingTop: 0 } : undefined}>
        <h2 className="ink" style={{ marginBottom: 32 }}>
          Συχνές ερωτήσεις
        </h2>
        {props.faq.map((f) => (
          <details key={f.q} className="ink">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <ReadingSection items={props.reading} />

      <Contact title={props.contactTitle} cta={props.contactCta} />
    </>
  );
}
