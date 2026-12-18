import type { Metadata } from "next";
import SiteHeader from "@/components/layout/site-header";

import FindUsSection from "@/components/sections/find-us-section";
import StoreScheduleSection from "@/components/sections/store-schedule-section";

export const metadata: Metadata = {
  title: "Find Us - Phone Repair in Taman Connaught, Cheras",
  description:
    "Visit Forte Fix at IKON Connaught, Taman Connaught, Cheras, Kuala Lumpur. View our store location, opening hours and monthly off day notices.",
  alternates: {
    canonical: "/find-us",
  },
  openGraph: {
    title: "Find Forte Fix in Cheras",
    description:
      "Visit our phone repair store at IKON Connaught, Taman Connaught, Kuala Lumpur.",
    url: "/find-us",
    images: ["/images/store/storefront.webp"],
  },
};

export default function FindUsPage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-white">
        <FindUsSection />
        <StoreScheduleSection />
      </main>

      
    </>
  );
}