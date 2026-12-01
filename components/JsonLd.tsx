import { graph } from "@/lib/seo";

// Δομημένα δεδομένα schema.org για τις μηχανές αναζήτησης.
export default function JsonLd({ nodes }: { nodes: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(...nodes).replace(/</g, "\\u003c") }} />;
}
