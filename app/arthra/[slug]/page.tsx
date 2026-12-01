import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import ArticleList from "@/components/ArticleList";
import Contact from "@/components/Contact";
import { articles, categoryName, getArticle } from "@/lib/articles";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { breadcrumbs, clip, ids, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const meta = pageMeta({
    title: a.title,
    description: clip(a.excerpt),
    path: `/arthra/${a.slug}`,
    image: `/og/arthra-${a.slug}.jpg`,
    type: "article",
  });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", authors: [site.name], section: categoryName(a.category) },
  };
}

// Άρθρα για τα οποία δείχνουμε γραμμές υποστήριξης στην αρχή.
const SENSITIVE = new Set(["avtoktonikotita"]);

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const related = articles.filter((x) => x.category === a.category && x.slug !== a.slug).slice(0, 3);

  const url = `${site.url}/arthra/${a.slug}`;
  const schema = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: a.title,
      description: clip(a.excerpt),
      inLanguage: "el",
      image: `${site.url}/og/arthra-${a.slug}.jpg`,
      articleSection: categoryName(a.category),
      wordCount: Math.round(a.minutes * 200),
      author: { "@id": ids.person },
      publisher: { "@id": ids.person },
      isPartOf: { "@id": ids.website },
      mainEntityOfPage: url,
    },
    breadcrumbs([
      { name: "Αρχική", path: "/" },
      { name: "Άρθρα", path: "/arthra" },
      { name: categoryName(a.category), path: `/arthra#${a.category}` },
      { name: a.title, path: `/arthra/${a.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd nodes={schema} />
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
