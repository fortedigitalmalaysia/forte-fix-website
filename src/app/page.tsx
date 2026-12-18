import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_MY",
    siteName: "Forte Fix",
    url: "/",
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
};

import HeroSection from "@/components/sections/hero-section";
import WhyChooseUsSection from "@/components/sections/why-choose-us-section";
import OurServicesSection from "@/components/sections/our-services-section";
import CustomerReviewsSection from "@/components/sections/customer-reviews-section";
import PaymentPartnersSection from "@/components/sections/payment-partners-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <WhyChooseUsSection />
      <OurServicesSection />
      <CustomerReviewsSection />
      <PaymentPartnersSection />
    </main>
  );
}