// Δημιουργεί τις εικόνες κοινοποίησης (Open Graph, 1200×630) στο public/og/.
// Τρέξε: node scripts/og.mjs   (χρειάζεται Playwright και σύνδεση για τις Google Fonts)
import { createRequire } from "node:module";
import { readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const SEAL = `<svg class="seal" xmlns="http://www.w3.org/2000/svg" viewBox="42 14 960 960" width="960" height="960"><rect x="42" y="14" width="960" height="960" fill="#2D4A7C"/><path d="M208.3 71.4 H836.6 V511.8 H628.8 V213.4 H495.7 L353 511.8 H208.3 Z" fill="#FFFFFF"/><rect x="208.3" y="511.8" width="142.7" height="406.6" fill="#B83D2F"/><polygon points="351,511.8 623,511.8 351,680.8" fill="#FFFFFF"/><polygon points="351,680.8 578.2,918.4 351,918.4" fill="#FFFFFF"/><circle cx="777.4" cy="859.2" r="59.4" fill="#FFFFFF"/></svg>`;

const { chromium } = createRequire(import.meta.url)("playwright");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "og");
mkdirSync(out, { recursive: true });

const data = JSON.parse(readFileSync(join(root, "lib", "articles.json"), "utf8"));
const photo = "data:image/jpeg;base64," + readFileSync(join(root, "public", "petros-kechayas.jpg")).toString("base64");
const washi = "data:image/png;base64," + readFileSync(join(root, "public", "washi.png")).toString("base64");
const catName = Object.fromEntries(data.categories.map((c) => [c.slug, c.name]));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const page = ({ eyebrow, title, kanji, meaning, withPhoto }) => `<!doctype html><html lang="el"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,300;7..72,400&family=Commissioner:wght@400;500&family=Yuji+Boku&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#F4F3EF;color:#18233A;font-family:Commissioner,sans-serif;position:relative;overflow:hidden}
.washi{position:absolute;inset:0;background:url(${washi});background-size:400px;opacity:.55;mix-blend-mode:multiply}
.wrap{position:absolute;inset:0;display:flex}
.text{flex:1;padding:72px 64px 64px 80px;display:flex;flex-direction:column}
.eyebrow{font-size:20px;letter-spacing:.2em;text-transform:uppercase;color:#2D4A7C;font-weight:500}
h1{font-family:Literata,serif;font-weight:300;font-size:${withPhoto ? 64 : 58}px;line-height:1.13;margin-top:28px}
.foot{margin-top:auto;display:flex;align-items:center;gap:18px;font-family:Literata,serif;font-size:26px}
.seal{width:52px;height:52px;display:block;border-radius:4px;flex:none}
.url{margin-left:auto;font-family:Commissioner,sans-serif;font-size:20px;color:#515C74}
.photo{width:420px;height:630px;object-fit:cover}
.kanji{width:300px;display:flex;align-items:center;justify-content:center;gap:18px;border-left:1px solid #C3CCD8}
.kanji b{font-family:'Yuji Boku',serif;font-weight:400;font-size:200px;color:#B0392B;line-height:1}
.kanji i{writing-mode:vertical-rl;font-style:normal;font-size:18px;letter-spacing:.3em;color:#515C74}
</style></head><body><div class="washi"></div><div class="wrap">
<div class="text"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1>
<div class="foot">${SEAL}Πέτρος Κεχαγιάς${withPhoto ? "" : '<span class="url">petroskechayas.gr</span>'}</div></div>
${withPhoto ? `<img class="photo" src="${photo}">` : `<div class="kanji"><i>${esc(meaning)}</i><b>${kanji}</b></div>`}
</div></body></html>`;

const cards = [
  { file: "default", eyebrow: "Ψυχολόγος · Ψυχοθεραπευτής · Νευροψυχολόγος", title: "Ψυχοθεραπεία και νευροψυχολογική αξιολόγηση στη Θεσσαλονίκη", withPhoto: true },
  { file: "psychotherapeia", eyebrow: "Θεσσαλονίκη · διά ζώσης ή online", title: "Ψυχοθεραπεία και συμβουλευτική", kanji: "心", meaning: "ΚΑΡΔΙΑ ΚΑΙ ΝΟΥΣ" },
  { file: "neuropsychologiki-axiologisi", eyebrow: "Θεσσαλονίκη · παιδιά και ενήλικες", title: "Νευροψυχολογική αξιολόγηση", kanji: "知", meaning: "ΓΝΩΣΗ" },
  { file: "arthra", eyebrow: "Ενημερωτικό υλικό", title: "Άρθρα ψυχικής υγείας", kanji: "読", meaning: "ΑΝΑΓΝΩΣΗ" },
  { file: "viografiko", eyebrow: "Βιογραφικό", title: "MSc Ψυχολόγος, Νευροψυχολόγος, Ψυχοθεραπευτής, Εκπαιδευτής & Επόπτης", withPhoto: true },
  ...data.articles.map((a) => ({ file: `arthra-${a.slug}`, eyebrow: catName[a.category], title: a.title, kanji: "読", meaning: "ΑΝΑΓΝΩΣΗ" })),
];

const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cards) {
  await p.setContent(page(c), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(out, `${c.file}.jpg`), type: "jpeg", quality: 86 });
}
await browser.close();
console.log(`${cards.length} εικόνες στο public/og/`);
