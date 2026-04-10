import { services } from "@/lib/siteData";

export default function StructuredData() {
  // NOTE: URL ve adres alanları placeholder. Domain netleşince güncelleyebiliriz.
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Arhan Isı & Sistemleri",
      url: "https://arhanisi.com",
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Arhan Isı & Sistemleri",
      url: "https://arhanisi.com",
      telephone: "+90 543 631 54 84",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Zuhuratbaba Mah. Hüdaverdi Sk. Eken Apartmanı No:31",
        addressLocality: "Bakırköy",
        addressRegion: "İstanbul",
        addressCountry: "TR",
      },
      areaServed: "İstanbul, TR",
      makesOffer: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.description,
        },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
