import data from "./articles.json";

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  minutes: number;
  body: string;
};

export const categories: { slug: string; name: string }[] = data.categories;
export const articles: Article[] = data.articles;
export const videos: { title: string; id: string }[] = data.videos;
export const podcasts: { title: string; url: string }[] = data.podcasts;

export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? "";
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

// Άρθρα που προβάλλονται στην αρχική και στις σελίδες υπηρεσιών.
export const featured = {
  home: [
    "pos-einai-to-na-zeis-me-ena-syneches-agchos",
    "i-oikogeneia-os-desmos-ki-os-desmotis",
    "poia-einai-ta-prota-simadia-tis-anoias",
  ],
  therapy: [
    "ti-einai-i-katathlipsi",
    "pos-vionoume-to-penthos-kai-tin-apoleia",
    "i-dynami-tou-na-allazeis",
  ],
  neuro: [
    "poia-einai-ta-prota-simadia-tis-anoias",
    "oi-allages-stin-prosopikotita-se-enan-astheni-me-anoia",
    "kaki-scholiki-epidosi-giati",
  ],
};

export const pick = (slugs: string[]) => slugs.map(getArticle).filter((a): a is Article => Boolean(a));
