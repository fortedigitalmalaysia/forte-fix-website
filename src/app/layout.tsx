import type { Metadata } from "next";
import SiteFooter from "@/components/layout/site-footer";
import FloatingWhatsApp from "@/components/ui/floating-whatsapp";
import "./globals.css";

const siteUrl = "https://www.fortefix.my";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Forte Fix | Phone Repair Specialist in Cheras",
    template: "%s | Forte Fix",
  },

  description:
    "Forte Fix provides professional phone repair services in Cheras, Kuala Lumpur, including screen replacement, battery replacement, backglass and motherboard repair.",

  applicationName: "Forte Fix",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: "en_MY",
    siteName: "Forte Fix",
    title: "Forte Fix | Phone Repair Specialist in Cheras",
    description:
      "Professional phone repair services in Cheras, Kuala Lumpur. Contact our team for a free repair estimate.",
    images: [
      {
        url: "/images/hero/hero-background.png",
        alt: "Forte Fix Phone Repair Specialist",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Forte Fix | Phone Repair Specialist in Cheras",
    description:
      "Professional smartphone repair services in Cheras, Kuala Lumpur.",
    images: ["/images/hero/hero-background.png"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: "Forte Fix",
  url: siteUrl,
  image: `${siteUrl}/images/store/storefront.webp`,
  logo: `${siteUrl}/images/branding/forte-fix-logo.png`,
  description:
    "Professional smartphone repair services in Cheras, Kuala Lumpur.",
  telephone: "+601128324796",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "L3-42, IKON Connaught, Jalan Cerdas, Taman Connaught",
    addressLocality: "Kuala Lumpur",
    addressRegion: "Federal Territory of Kuala Lumpur",
    addressCountry: "MY",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 3.0814151,
    longitude: 101.7314845,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "18:00",
    },
  ],
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=3.0814151%2C101.7314845",
  sameAs: [
    "https://www.facebook.com/fortefix.my/",
    "https://www.instagram.com/fortefix.my/",
    "https://www.tiktok.com/@fortefix.my",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-scroll-behavior="smooth" lang="en">
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <div className="flex-1">{children}</div>

        <SiteFooter />

        <FloatingWhatsApp />
      </body>
    </html>
  );
}