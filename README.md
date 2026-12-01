# petroskechayas.gr

Το site του ιδιωτικού γραφείου. Next.js (App Router), στατικές σελίδες, έτοιμο για Vercel.

## Σελίδες

| Διαδρομή | Περιεχόμενο |
|---|---|
| `/` | Αρχική: δύο μονοπάτια, ήσυχη ενότητα, υπηρεσίες (tabs), ποιος είμαι, βήματα, άρθρα, let's be mindful, επικοινωνία |
| `/psychotherapeia` | Ψυχοθεραπεία και συμβουλευτική (心) |
| `/neuropsychologiki-axiologisi` | Νευροψυχολογική αξιολόγηση (知) |
| `/arthra` | Όλα τα άρθρα ανά θεματική, βίντεο και podcast (読) |
| `/arthra/[slug]` | Κάθε άρθρο σε δική του σελίδα (44 άρθρα) |
| `/viografiko` | Πλήρες βιογραφικό (道) |
| `/plaisio-synedrion` | Πλαίσιο συνεδριών: απόρρητο, διάρκεια, κόστος, ακυρώσεις |
| `/pliromi` | Πληρωμή μέσω IRIS (κωδικός QR) |

Οι παλιές διευθύνσεις (π.χ. `/summary_kechayas.html`) ανακατευθύνονται αυτόματα στις νέες, ώστε να μη χαθούν σύνδεσμοι και θέσεις στο Google (`next.config.ts`).

## Πού αλλάζω τι

- **`lib/site.ts`**: τηλέφωνο, email, διεύθυνση, σύνδεσμος ραντεβού, social, let's be mindful.
- **`lib/articles.json`**: τα κείμενα των άρθρων (μεταφέρθηκαν από το παλιό site). Τα άρθρα που προβάλλονται σε αρχική και υπηρεσίες ορίζονται στο `lib/articles.ts`.
- **`app/viografiko/page.tsx`**: το βιογραφικό.
- **Σελίδες υπηρεσιών**: `app/psychotherapeia/page.tsx`, `app/neuropsychologiki-axiologisi/page.tsx`.
- **Πορτραίτο**: όπου βλέπεις `[ΠΟΡΤΡΑΙΤΟ]`.
- **`public/enso.png`**: όταν έχεις το δικό σου enso, αντικατέστησέ το με PNG διάφανου φόντου ίδιου ονόματος.

## Τοπικά

```bash
npm install
npm run dev
```

Άνοιξε http://localhost:3000

## Ανέβασμα στο Vercel

1. Ανέβασε τον φάκελο σε ένα GitHub repository.
2. Στο vercel.com: **Add New → Project**, διάλεξε το repository και πάτα **Deploy**.
3. Στο project: **Settings → Domains**, πρόσθεσε `petroskechayas.gr` και `www.petroskechayas.gr`.
4. Πέρασε τις DNS εγγραφές που δείχνει το Vercel (A για το `petroskechayas.gr`, CNAME για το `www`) στο Papaki. Το παλιό site μένει ενεργό μέχρι να αλλάξουν.

## Αισθητική

- Παλέτα «Ινδικό» με κόκκινο της σφραγίδας (μεταβλητές στην αρχή του `app/globals.css`).
- Γραμματοσειρές: Literata (τίτλοι), Commissioner (κείμενο), Yuji Boku (καλλιγραφία).
- Κίνηση: μελάνι που απλώνεται, enso που ζωγραφίζεται, κύκλος που αναπνέει, πινελιά στο hover. Όλα σβήνουν όταν η συσκευή έχει «μειωμένη κίνηση».

## SEO

- Τίτλοι, περιγραφές, canonical, Open Graph και Twitter ορίζονται με το `pageMeta()` στο `lib/seo.ts`.
- Δομημένα δεδομένα (schema.org): WebSite, Person, Psychologist/MedicalBusiness, Service, FAQPage, Article, ProfilePage, BreadcrumbList.
- Εικόνες κοινοποίησης (1200×630) στο `public/og/`. Αν αλλάξουν τίτλοι άρθρων ή η φωτογραφία, ξαναφτιάξ' τες με `node scripts/og.mjs`.
