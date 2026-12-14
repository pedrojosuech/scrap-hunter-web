import { AboutSection } from "@/components/sections/about-section";
import { ActivitiesSection } from "@/components/sections/activities-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExportMarketsSection } from "@/components/sections/export-markets-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MetalsShowcaseSection } from "@/components/sections/metals-showcase-section";
import { ProcessSection } from "@/components/sections/process-section";
import { SITE_CONFIG } from "@/config/site";

export default function HomePage() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.companyName,
    url: siteUrl,
    logo: `${siteUrl}/images/logo-shca-circular.webp`,
    email: SITE_CONFIG.contact.email,
    telephone: SITE_CONFIG.contact.phoneE164,
    foundingDate: String(SITE_CONFIG.foundedYear),
    taxID: SITE_CONFIG.rif,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: "VE",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      <HeroSection />
      <ActivitiesSection />
      <AboutSection />
      <MetalsShowcaseSection />
      <ExportMarketsSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}
