import type { Metadata } from "next";

export const siteUrl = "https://localfirstonline.com";

export const seoPages = {
  "/website-development": {
    title: "Website Design & Development in Colorado | LocalFirst",
    description: "Custom websites for local businesses, with clear messaging, mobile-friendly design, and a direct path to contact. Explore LocalFirst’s work and talk to Nick.",
    type: "WebPage",
  },
  "/google-business-profile-visual-refresh": {
    title: "Google Business Profile Photos Denver & Aurora | LocalFirst",
    description:
      "Refresh your Google Business Profile with on-site business photos and short videos in Denver and Aurora. Show customers what you offer. Talk to Nick today.",
    type: "WebPage",
  },
  "/": {
    title: "Food Photography & Video in Denver & Aurora | LocalFirst",
    description:
      "On-site food photography and video in Denver and Aurora. Show your dishes, drinks, and specials on your Google Business Profile. Plan a shoot with Nick today.",
    type: "WebPage",
  },
  "/about": {
    title: "About Nicholas Molina | LocalFirst Colorado Photography",
    description:
      "Meet Nicholas Molina, founder of LocalFirst. He helps Colorado businesses show customers what they offer through on-site photos, video, and profile updates.",
    type: "AboutPage",
  },
  "/contact": {
    title: "Contact LocalFirst | Denver Photography & Profile Updates",
    description:
      "Call or text Nicholas about the $255 Holiday Special for a Google Business Profile Visual Refresh in Denver and Aurora. Fresh on-site photos for your business.",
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
    alt: path === "/" ? "Local restaurant food photography by Nick at LocalFirst" : path === "/website-development" ? "Custom website design by LocalFirst" : "LocalFirst on-site photography and Google Business Profile visual showcase",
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
      email: "nick.molina@icloud.com",
      founder: { "@type": "Person", name: "Nicholas Molina" },
      description: "LocalFirst helps Colorado businesses improve what customers see on Google with on-site photos, video, and a Google Business Profile visual refresh.",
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
      ["google-business-profile", "Google Business Profile visual refresh"],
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
        name: "Google Business Profile Visual Refresh",
        serviceType: "On-site business photography, short-form video, and Google Business Profile visual update",
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: ["Denver, Colorado", "Aurora, Colorado"],
        offers: {
          "@type": "Offer",
          price: "255",
          priceCurrency: "USD",
          url,
          description: "Holiday Special · One-time Google Business Profile Visual Refresh",
        },
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Visual Refresh", item: url },
        ],
      },
    } : {}),
  };
}
