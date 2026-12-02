// Όλα τα στοιχεία επικοινωνίας σε ένα σημείο.

export const site = {
  name: "Πέτρος Κεχαγιάς",
  role: "Ψυχολόγος · Ψυχοθεραπευτής · Νευροψυχολόγος",
  url: "https://petroskechayas.gr",
  description:
    "Ψυχοθεραπεία, συμβουλευτική και νευροψυχολογική αξιολόγηση στη Θεσσαλονίκη (Ντεπώ) και online. Πέτρος Κεχαγιάς, MSc Ψυχολόγος, Νευροψυχολόγος.",
  phone: "697 342 4100",
  phoneHref: "tel:+306973424100",
  phoneNote: "και σε Viber, WhatsApp",
  email: "pekechag@gmail.com",
  emailHref: "mailto:pekechag@gmail.com",
  address: "Λασκαράτου 24, 54646 (Ντεπώ), Θεσσαλονίκη",
  mapHref: "https://www.google.com/maps/search/?api=1&query=%CE%9B%CE%B1%CF%83%CE%BA%CE%B1%CF%81%CE%AC%CF%84%CE%BF%CF%85+24+%CE%98%CE%B5%CF%83%CF%83%CE%B1%CE%BB%CE%BF%CE%BD%CE%AF%CE%BA%CE%B7",
  online: "Online συνεδρίες μέσω Google Meet, Messenger, Viber ή WhatsApp",
  // Σελίδα κράτησης ραντεβού του Google Calendar.
  bookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2znmxSQHfOSZSfVN_ah2PbnhHPd5wfCT765qa88VWsgoBALeNV1YvzHCKBINd0xZl2PoKnfOZ6?gv=true",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/Kechayas.psychologos" },
    { label: "Facebook", href: "https://www.facebook.com/petroskechayas.gr" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/petroskechayas/" },
  ],
  ecosystem: {
    name: "let's be mindful",
    href: "https://www.letsbemindful.gr",
    tagline: "Στο εδώ. Στο τώρα. Στο μετά.",
  },
  newsletterUrl: "https://www.mindgarden.gr/newsletter",
};

export const bookingHref = site.bookingUrl || "/#contact";
export const bookingExternal = site.bookingUrl.startsWith("http");

export const nav = [
  { href: "/psychotherapeia", label: "Ψυχοθεραπεία" },
  { href: "/neuropsychologiki-axiologisi", label: "Νευροψυχολογία" },
  { href: "/arthra", label: "Άρθρα" },
  { href: "/viografiko", label: "Βιογραφικό" },
  { href: "/#contact", label: "Επικοινωνία" },
];
