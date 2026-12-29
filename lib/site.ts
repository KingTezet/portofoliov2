export const SITE_URL = "https://www.mochsugihnugraha.my.id";
export const NAME = "Moch Sugih Nugraha";
export const DESCRIPTION =
  "Moch Sugih Nugraha is a frontend engineer from Sumedang, Indonesia, building fast, accessible web products with React, Next.js, TypeScript and Supabase.";

// Rendered on the homepage only: it carries contact details that /work must not have.
export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: NAME,
      alternateName: ["Moch. Sugih Nugraha", "Sugih Nugraha"],
      url: SITE_URL,
      image: `${SITE_URL}/profile-sugih.jpg`,
      jobTitle: "Frontend Engineer",
      description: DESCRIPTION,
      email: "mailto:mochsugihnugraha@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Sumedang", addressRegion: "Jawa Barat", addressCountry: "ID" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Sebelas April" },
      knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "WebXR", "Three.js"],
      sameAs: [
        "https://github.com/KingTezet",
        "https://www.linkedin.com/in/moch-sugih-nugraha/",
        "https://instagram.com/sugihnugrahaa",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: NAME,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};
