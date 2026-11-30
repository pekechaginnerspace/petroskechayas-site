import type { NextConfig } from "next";

// Ανακατευθύνσεις από τις διευθύνσεις του παλιού site, ώστε να μη χαθούν
// σύνδεσμοι και θέσεις στο Google.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/summary_kechayas.html", destination: "/viografiko", permanent: true },
      { source: "/services_kechayas.html", destination: "/psychotherapeia", permanent: true },
      { source: "/articles_videos_kechayas.html", destination: "/arthra", permanent: true },
      { source: "/kechayas_contact.html", destination: "/#contact", permanent: true },
      { source: "/framework.html", destination: "/plaisio-synedrion", permanent: true },
      { source: "/irispayment.html", destination: "/pliromi", permanent: true },
      { source: "/mymind_app.html", destination: "https://mymind.letsbemindful.gr", permanent: true },
      { source: "/mindfulfill_me.html", destination: "https://mindfulfillme.letsbemindful.gr", permanent: true },
      { source: "/retreat.html", destination: "https://retreats.letsbemindful.gr", permanent: true },
      { source: "/mindful_ikigai.html", destination: "https://workshops.letsbemindful.gr", permanent: true },
      { source: "/:page(kentroenso|twotrees|parentschool).html", destination: "https://www.letsbemindful.gr", permanent: true },
    ];
  },
};

export default nextConfig;
