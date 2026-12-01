import type { Metadata, Viewport } from "next";
import { Commissioner, Literata, Yuji_Boku } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnsoProgress from "@/components/EnsoProgress";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { person, website } from "@/lib/seo";
import "./globals.css";

const sans = Commissioner({
  subsets: ["latin", "greek"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Literata({
  subsets: ["latin", "greek"],
  weight: ["300", "400"],
  variable: "--font-serif",
  display: "swap",
});

const brush = Yuji_Boku({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-brush",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "health",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "el_GR",
    siteName: site.name,
    title: `${site.name} · ${site.role}`,
    description: site.description,
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.role}`,
    description: site.description,
    images: ["/og/default.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f3ef",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el" className={`${sans.variable} ${serif.variable} ${brush.variable}`}>
      <body>
        <JsonLd nodes={[website, person]} />
        <a className="skip" href="#main">
          Μετάβαση στο περιεχόμενο
        </a>
        <div className="washi" aria-hidden="true" />
        <EnsoProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
