import type { Metadata } from "next";

export const siteUrl = "https://localfirstonline.com";

export const seoPages = {
  "/website-development": {
    title: "Website Design & Development in Colorado | LocalFirst",
    description: "Custom websites for local businesses, with clear messaging, mobile-friendly design, and a direct path to contact. Explore LocalFirst’s work and talk to Nick.",
    type: "WebPage",
  },
  "/google-business-profile-visual-refresh": {
    title: "What’s Included: Google Business Profile Management, Denver",
    description:
      "A year of Google Business Profile management includes optimization, weekly posts, review replies, a half-day photo and video shoot and a 360° Street View tour.",
    type: "WebPage",
  },
  "/": {
    title: "Google Business Profile Management Denver | LocalFirst",
    description:
      "One year of Google Business Profile management for $1,000. A half-day photo and video shoot, a $1,500 value, and a 360° Google Street View tour are included.",
    type: "WebPage",
  },
  "/about": {
    title: "About Nicholas Molina | LocalFirst Google Business Profiles",
    description:
      "Meet Nicholas Molina, founder of LocalFirst. He manages Google Business Profiles for Colorado businesses and photographs and films them on-site, in person.",
    type: "AboutPage",
  },
  "/contact": {
    title: "Contact LocalFirst | Google Business Profile Management",
    description:
      "Call or text Nicholas about a year of Google Business Profile management in Denver and Aurora. A half-day photo and video shoot and a 360° tour are included.",
    type: "ContactPage",
  },
  "/first-impressions": {
    title: "First Impressions | Denver & Aurora Videos by LocalFirst",
    description:
      "See what local businesses offer through LocalFirst video visits in Denver and Aurora. Help customers feel confident taking the next step. Contact Nicholas.",
    type: "CollectionPage",
  },
  "/privacy": {
    title: "Privacy Policy | LocalFirst",
    description:
      "How LocalFirst handles information: no tracking on this site, and exactly what the Google Business Profile tool accesses, stores, and never does with a client's Google data.",
    type: "WebPage",
  },
  "/terms": {
    title: "Terms of Service | LocalFirst",
    description:
      "The terms for LocalFirst photography, video, Google Business Profile management, and website work in Denver and Aurora, Colorado.",
    type: "WebPage",
  },
  "/google-business-profile-resources": {
    title: "Google Business Profile Guides by Industry | LocalFirst",
    description:
      "Open Google's 2026 Business Profile playbooks for restaurants, hotels, tours, attractions, and service businesses, with practical takeaways for each industry.",
    type: "CollectionPage",
  },
} as const;

export type SeoPath = keyof typeof seoPages;

export function pageMetadata(path: SeoPath): Metadata {
  const { title, description } = seoPages[path];
  const images = [{
    url: `${siteUrl}${path === "/" ? "/media/restaurant-home/social.jpg" : path === "/website-development" ? "/media/website-portfolio/v1/localfirst-desktop.webp" : "/media/localfirst-poster.jpg"}`,
    width: path === "/" ? 1200 : path === "/website-development" ? 1280 : 1920,
    height: path === "/" ? 630 : path === "/website-development" ? 720 : 1080,
    alt: path === "/" ? "Local business photography by Nick at LocalFirst" : path === "/website-development" ? "Custom website design by LocalFirst" : "LocalFirst Google Business Profile management and on-site photography",
  }];

  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}${path === "/" ? "" : path}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${path === "/" ? "" : path}`,
      siteName: "LocalFirst",
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

// Owner-supplied business details, merged into the existing entity so page and
// service references remain connected. Self-serving review stars are omitted.
export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#organization`,
      name: "LocalFirst",
      url: siteUrl,
      logo: `${siteUrl}/media/localfirst-logo-web.webp`,
      image: `${siteUrl}/media/localfirst-poster.jpg`,
      telephone: "+1-303-524-0591",
      email: "nick@localfirstonline.com",
      founder: { "@type": "Person", name: "Nicholas Molina" },
      description: "LocalFirst manages Google Business Profiles for Colorado businesses: profile optimization, ongoing management, review replies, weekly Google posts, a professional half-day photography and video shoot, and a 360° Google Street View interior tour.",
      currenciesAccepted: "USD",
      paymentAccepted: "Cash, Credit Card",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2590 Welton St Ste 200",
        addressLocality: "Denver",
        addressRegion: "CO",
        postalCode: "80205-4268",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 39.75341179999999,
        longitude: -104.9795588,
      },
      openingHoursSpecification: [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      }],
      areaServed: ["Denver", "Lakewood", "Aurora", "Littleton", "Thornton", "Centennial", "Wheat Ridge"].map(name => ({ "@type": "Place", name })),
      sameAs: [
        "https://www.facebook.com/LocalFirstOnline",
        "https://www.linkedin.com/in/nickmolina",
        "https://www.instagram.com/LocalFirst_Media",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "LocalFirst",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
    },
    ...[
      ["photography", "On-site business photography"],
      ["video", "Business video"],
      ["360-imagery", "360 virtual tour imagery"],
      ["google-business-profile", "Google Business Profile management"],
    ].map(([slug, name]) => ({
      "@type": "Service",
      "@id": `${siteUrl}/#service-${slug}`,
      name,
      serviceType: name,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: ["Denver, Colorado", "Aurora, Colorado"],
      url: slug === "google-business-profile" ? `${siteUrl}/google-business-profile-visual-refresh` : siteUrl,
    })),
  ],
};

export function pageSchema(path: SeoPath) {
  const page = seoPages[path];
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@type": page.type,
    "@id": `${url}/#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-US",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    ...(path === "/website-development" ? {
      mainEntity: {
        "@type": "Service",
        name: "Website design and development",
        serviceType: "Custom website design and development for local businesses",
        provider: { "@id": `${siteUrl}/#organization` },
        url,
      },
    } : {}),
    ...(path === "/google-business-profile-visual-refresh" ? {
      mainEntity: {
        "@type": "Service",
        "@id": `${siteUrl}/#service-google-business-profile`,
        name: "Google Business Profile Management",
        serviceType: "Google Business Profile management with on-site photography and video",
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: ["Denver, Colorado", "Aurora, Colorado"],
        offers: {
          "@type": "Offer",
          price: "1000",
          priceCurrency: "USD",
          url,
          description: "12 months of complete Google Business Profile management. A professional half-day photography and video shoot, a $1,500 value, and a 360° Google Street View tour of your interior are both included at no additional cost.",
        },
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "What’s Included", item: url },
        ],
      },
    } : {}),
  };
}
