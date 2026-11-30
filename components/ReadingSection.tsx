import Link from "next/link";
import ArticleList from "./ArticleList";
import type { Article } from "@/lib/articles";

// «Για να διαβάσεις» — άρθρα σχετικά με τη σελίδα.
export default function ReadingSection({ items, title = "Για να διαβάσεις" }: { items: Article[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="wrap section stack-lg" aria-labelledby="reading-title">
      <div className="section-head">
        <h2 id="reading-title" className="ink">
          {title}
        </h2>
        <Link href="/arthra" className="brush link-accent">
          Όλα τα άρθρα →
        </Link>
      </div>
      <ArticleList items={items} />
    </section>
  );
}
