import Link from "next/link";
import type { Article } from "@/lib/articles";
import { categoryName } from "@/lib/articles";

// Λίστα άρθρων με γραμμές, χωρίς κάρτες.
export default function ArticleList({ items, showCategory = true }: { items: Article[]; showCategory?: boolean }) {
  return (
    <ul className="article-list">
      {items.map((a) => (
        <li key={a.slug} className="ink">
          <Link href={`/arthra/${a.slug}`} className="article-row">
            <span className="article-meta">
              {showCategory && <span>{categoryName(a.category)}</span>}
              <span>{a.minutes}′ ανάγνωση</span>
            </span>
            <span className="article-title">{a.title}</span>
            <span className="article-excerpt">{a.excerpt}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
