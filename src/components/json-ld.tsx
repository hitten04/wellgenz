import { site } from "@/lib/site";

type JsonLdData = Record<string, unknown>;

// Escape "<" so a value can never close the script element early.
function serialize(data: JsonLdData) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ data }: { data: JsonLdData }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(data) }} />;
}

export const organizationId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

export const siteGraph: JsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/wellgenz-logo-transparent.png` },
      sameAs: Object.values(site.socials),
      address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: site.url,
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};

export function breadcrumbs(items: { name: string; path: string }[]): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? site.url : `${site.url}${item.path}`,
    })),
  };
}
