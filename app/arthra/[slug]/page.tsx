import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import ArticleList from "@/components/ArticleList";
import Contact from "@/components/Contact";
import { articles, categoryName, getArticle } from "@/lib/articles";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/arthra/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, authors: [site.name] },
  };
}

// Άρθρα για τα οποία δείχνουμε γραμμές υποστήριξης στην αρχή.
const SENSITIVE = new Set(["avtoktonikotita"]);

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const related = articles.filter((x) => x.category === a.category && x.slug !== a.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    inLanguage: "el",
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/arthra/${a.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="wrap section prose-wrap" style={{ paddingTop: "clamp(48px, 7vw, 96px)" }}>
        <header className="stack" style={{ gap: 24, marginBottom: 56 }}>
          <Link href={`/arthra#${a.category}`} className="brush muted ink-load d1" style={{ alignSelf: "flex-start", fontSize: 15 }}>
            ← {categoryName(a.category)}
          </Link>
          <h1 className="ink-load d2" style={{ fontSize: "clamp(34px, 4.4vw, 54px)" }}>
            {a.title}
          </h1>
          <p className="muted ink-load d2" style={{ fontSize: 15 }}>
            {site.name} · {a.minutes}′ ανάγνωση
          </p>
        </header>

        {SENSITIVE.has(a.slug) && (
          <aside className="help-box" role="note">
            <strong>Αν σκέφτεσαι να βλάψεις τον εαυτό σου</strong>, δεν χρειάζεται να το περάσεις μόνος ή μόνη. Μπορείς
            να καλέσεις τη Γραμμή Παρέμβασης για την Αυτοκτονία στο <a href="tel:1018">1018</a>, όλο το 24ωρο. Σε άμεσο
            κίνδυνο, κάλεσε το <a href="tel:112">112</a>.
          </aside>
        )}

        <div className="prose">
          <Markdown source={a.body} />
        </div>

        <footer className="article-foot">
          <p className="soft">
            Το κείμενο έχει ενημερωτικό χαρακτήρα και δεν αντικαθιστά την προσωπική εκτίμηση από επαγγελματία ψυχικής
            υγείας.
          </p>
        </footer>
      </article>

      {related.length > 0 && (
        <section className="band-alt" aria-labelledby="related-title">
          <div className="wrap section stack-lg">
            <div className="section-head">
              <h2 id="related-title" className="ink">
                Στην ίδια θεματική
              </h2>
              <Link href="/arthra" className="brush link-accent">
                Όλα τα άρθρα →
              </Link>
            </div>
            <ArticleList items={related} showCategory={false} />
          </div>
        </section>
      )}

      <Contact title="Αν κάτι από όσα διάβασες σε αφορά, ας μιλήσουμε." />
    </>
  );
}
