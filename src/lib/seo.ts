import type { Metadata } from "next";
import { SITE } from "@/lib/constants/site";
import { AREAS } from "@/lib/constants/areas";
import { SERVICES } from "@/lib/constants/services";
import { FAQS, type Faq } from "@/lib/constants/copy";

type JsonLd = Record<string, unknown>;

/**
 * Next merges metadata shallowly, so a page that doesn't set `openGraph` /
 * `twitter` inherits the layout's — including its homepage `url`. Spread this
 * into a page's metadata so og:url matches the page's canonical.
 */
export function buildPageSocial(page: {
  title: string;
  description: string;
  path: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const title = `${page.title} | ${SITE.name}`;
  return {
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE.name,
      title,
      description: page.description,
      url: page.path,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [SITE.ogImage],
    },
  };
}

// Area entries that would duplicate or muddy the structured data: parent areas
// whose sub-areas are listed separately, near-duplicates and non-residential
// landmarks. They stay in the visible UI list.
const SCHEMA_AREA_EXCLUDE = new Set<string>([]);

const areaServed = [
  { "@type": "City", name: "Dhaka" },
  ...AREAS.filter((name) => !SCHEMA_AREA_EXCLUDE.has(name)).map((name) => ({
    "@type": "Place",
    name: `${name}, Dhaka`,
  })),
];

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: SITE.address.street,
  addressRegion: SITE.address.city,
  addressLocality: SITE.address.city,
  postalCode: SITE.address.postalCode,
  addressCountry: "BD",
};

const geo = {
  "@type": "GeoCoordinates",
  latitude: SITE.address.geo.latitude,
  longitude: SITE.address.geo.longitude,
};

/** WebSite structured data — site-level entity for the homepage. */
export function buildWebSiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "en-US",
  };
}

/**
 * AutomotiveRepair structured data — primary local business entity for the homepage.
 * Pass the live service titles so `serviceType` matches the pages on the site;
 * falls back to the static catalog.
 */
export function buildAutoRepairJsonLd(serviceTitles?: string[]): JsonLd {
  const titles = serviceTitles?.length ? serviceTitles : SERVICES.map((s) => s.title);
  return {
    "@context": "https://schema.org",
    "@type": "AutomotiveRepair",
    "@id": `${SITE.url}/#localbusiness`,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    image: `${SITE.url}${SITE.ogImage}`,
    telephone: SITE.contact.phone,
    email: SITE.contact.email,
    address: postalAddress,
    geo,
    hasMap: SITE.address.googleBusinessUrl,
    sameAs: [SITE.address.googleBusinessUrl],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
          "https://schema.org/Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    priceRange: "৳3,000+",
    areaServed,
    serviceType: titles.map((title) => `${title} Dhaka`),
  };
}

/** FAQPage structured data. Defaults to the homepage FAQ section. */
export function buildFaqJsonLd(faqs: Faq[] = FAQS): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

/** Service structured data — for dedicated /services/[slug] pages. */
export function buildServiceJsonLd(service: { name: string; description: string; path: string }): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: service.name,
    description: service.description,
    url: `${SITE.url}${service.path}`,
    provider: {
      "@type": "AutomotiveRepair",
      "@id": `${SITE.url}/#localbusiness`,
      name: SITE.name,
      url: SITE.url,
      telephone: SITE.contact.phone,
      image: `${SITE.url}${SITE.ogImage}`,
      address: postalAddress,
      geo,
    },
    areaServed,
  };
}

/** BlogPosting structured data — for dedicated /blog/[slug] pages. */
export function buildArticleJsonLd(post: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `${SITE.url}${post.path}`,
    image: post.image ? [post.image] : undefined,
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    author: { "@type": "Organization", name: post.authorName || SITE.name },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.url}${SITE.ogImage}` },
    },
  };
}

/** BreadcrumbList — for non-home pages (used in a later turn). */
export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}
