import { baseURL, home, person } from "@/resources";

/** Structured data for search engines. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: our own data, with "<" escaped
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

export const business = {
  "@type": "ProfessionalService",
  "@id": `${baseURL}/#business`,
  name: "MakeWise Digital Solutions",
  alternateName: "MakeWise",
  url: baseURL,
  description: home.description,
  logo: `${baseURL}/images/logo.png`,
  image: `${baseURL}/images/logo.png`,
  telephone: "+917012080365",
  email: person.email,
  address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
  areaServed: [{ "@type": "State", name: "Kerala" }, { "@type": "Country", name: "India" }],
  knowsLanguage: ["en", "ml"],
  priceRange: "₹₹",
};
