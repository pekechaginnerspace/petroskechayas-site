import type { Metadata } from "next";
import Link from "next/link";
import ArticleList from "@/components/ArticleList";
import Kanji from "@/components/Kanji";
import { articles, categories, podcasts, videos } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Άρθρα ψυχικής υγείας",
  description:
    "Άρθρα για το άγχος, την κατάθλιψη, την οικογένεια, την άνοια, την ανάπτυξη των παιδιών και την ψυχολογική ασφάλεια στο διαδίκτυο.",
  path: "/arthra",
  image: "/og/arthra.jpg",
});

export default function ArticlesPage() {
  return (
    <>
      <section className="wrap section split end" style={{ paddingTop: "clamp(48px, 7vw, 96px)" }}>
        <div className="stack" style={{ gap: 28 }}>
          <p className="eyebrow ink-load d1">Ενημερωτικό υλικό</p>
          <h1 className="ink-load d2">Άρθρα ψυχικής υγείας</h1>
          <p className="lead ink-load d2">
            Κείμενα που έγραψα για όσους θέλουν να καταλάβουν λίγο καλύτερα τι συμβαίνει μέσα τους και γύρω τους.
          </p>
        </div>
        <div className="stack" style={{ gap: 32 }}>
          <Kanji char="読" meaning="ΓΙΟΜΙ · ΑΝΑΓΝΩΣΗ" label="ανάγνωση" compact />
          <nav aria-label="Θεματικές" className="chips ink-load d3">
            {categories.map((c) => (
              <a key={c.slug} href={`#${c.slug}`} className="chip">
                {c.name}
              </a>
            ))}
            <a href="#video" className="chip">
              Βίντεο & podcast
            </a>
          </nav>
        </div>
      </section>

      {categories.map((c, i) => (
        <section
          key={c.slug}
          id={c.slug}
          className={i % 2 === 0 ? "band-alt" : undefined}
          aria-labelledby={`${c.slug}-title`}
        >
          <div className="wrap section stack-lg">
            <h2 id={`${c.slug}-title`} className="ink">
              {c.name}
            </h2>
            <ArticleList items={articles.filter((a) => a.category === c.slug)} showCategory={false} />
          </div>
        </section>
      ))}

      <section id="video" className="band-deep" aria-labelledby="video-title">
        <div className="wrap section stack-lg">
          <h2 id="video-title" className="ink">
            Βίντεο & podcast
          </h2>
          <ul className="videos">
            {videos.map((v) => (
              <li key={v.id} className="ink">
                <a
                  href={`https://www.youtube.com/watch?v=${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video lift"
                >
                  <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" />
                  <span>{v.title}</span>
                  <span className="video-go">Δες στο YouTube ↗</span>
                </a>
              </li>
            ))}
          </ul>
          {podcasts.map((p) => (
            <p key={p.url} className="ink" style={{ color: "var(--on-deep-soft)" }}>
              Podcast:{" "}
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="brush" style={{ color: "var(--on-deep)" }}>
                {p.title} ↗
              </a>
            </p>
          ))}
        </div>
      </section>

      <section className="wrap section stack" style={{ alignItems: "center", textAlign: "center" }}>
        <p className="soft ink" style={{ maxWidth: 620 }}>
          Τα άρθρα έχουν ενημερωτικό χαρακτήρα και δεν αντικαθιστούν την προσωπική εκτίμηση από επαγγελματία ψυχικής
          υγείας.
        </p>
        <Link href="/#contact" className="brush link-accent" style={{ alignSelf: "center" }}>
          Θέλεις να μιλήσουμε; →
        </Link>
      </section>
    </>
  );
}
