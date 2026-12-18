import type { Metadata } from "next";
import SiteHeader from "@/components/layout/site-header";
import { businessInfo } from "@/data/business-info";

export const metadata: Metadata = {
  title: "Repair Warranty Terms & Conditions",
  description:
    "Read Forte Fix repair warranty coverage, exclusions, claim procedures and extended warranty enquiry information.",
  alternates: {
    canonical: "/warranty",
  },
  openGraph: {
    title: "Forte Fix Repair Warranty Terms & Conditions",
    description:
      "Understand your repair warranty coverage and exclusions.",
    url: "/warranty",
    images: ["/images/branding/forte-fix-logo.png"],
  },
};

const coverage = [
  {
    number: "01",
    title: "LCD Replacement",
    terms: [
      "Customers are required to install a screen protector immediately after LCD replacement to protect the screen from scratches and physical damage.",
      "Cracks and scratches, including minor and major scratches, are not covered under the repair warranty.",
      "The absence of a screen protector alone does not automatically invalidate the warranty for unrelated functional defects.",
    ],
  },
  {
    number: "02",
    title: "Battery Replacement",
    terms: [
      "Battery swelling or bloating is not covered under our repair warranty.",
      "If the battery shows signs of swelling or bloating, stop using and charging the device immediately and contact our team for assistance.",
    ],
  },
  {
    number: "03",
    title: "Outer Glass Repair",
    terms: [
      "Warranty covers touch functionality only.",
    ],
  },
  {
    number: "04",
    title: "Motherboard Repair",
    terms: [
      "Warranty covers the same issue that was previously repaired.",
    ],
  },
];

const exclusions = [
  "Backglass replacement.",
  "Housing replacement.",
  "Software repair.",
  "Water damage.",
  "Warranty sticker opened or removed by another repair shop.",
  "Damage or issues unrelated to the repaired parts.",
];

const claimSteps = [
  "Prepare your repair invoice or proof of repair.",
  "Contact our team regarding the warranty issue.",
  "Bring your device to Forte Fix for inspection.",
  "Our technician will assess the issue and determine the applicable warranty coverage.",
  "Our team will advise you on the appropriate resolution.",
];

function whatsappLink(message: string) {
  return `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function WarrantyPage() {
  const extendedWarrantyUrl = whatsappLink(
    "Hi Forte Fix! I would like to enquire about extended warranty options for my device repair."
  );

  const warrantyAssistanceUrl = whatsappLink(
    "Hi Forte Fix! I would like to request assistance regarding my repair warranty."
  );

  return (
    <>
      <SiteHeader />

      <main className="bg-white">

        <section className="bg-[#EDF5FF] px-5 py-12 text-center md:py-16">
          <div className="mx-auto max-w-[850px]">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#0876B5]">
              <svg
                aria-hidden="true"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>

            <h1 className="text-[30px] font-black leading-tight text-black md:text-[42px]">
              Warranty Terms &amp; Conditions
            </h1>

            <p className="mx-auto mt-4 max-w-[600px] text-sm leading-relaxed text-neutral-600 md:text-base">
              Please read our repair warranty terms carefully
              to understand your warranty coverage and exclusions.
            </p>

          </div>
        </section>

        <div className="mx-auto max-w-[1000px] px-5 py-10 md:px-8 md:py-14">

          <section aria-labelledby="coverage-heading">
            <h2
              id="coverage-heading"
              className="mb-5 text-2xl font-bold text-black md:text-[28px]"
            >
              Warranty Coverage
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {coverage.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 md:p-6"
                >
                  <div className="mb-4 flex items-center gap-3">

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF5FF] text-sm font-bold text-[#0876B5]">
                      {item.number}
                    </span>

                    <h3 className="text-lg font-bold text-black">
                      {item.title}
                    </h3>

                  </div>

                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-700 md:text-base">
                    {item.terms.map((term) => (
                      <li key={term}>{term}</li>
                    ))}
                  </ul>

                </article>
              ))}
            </div>

            <p className="mt-5 rounded-xl bg-[#F5F9FD] p-4 text-sm leading-relaxed text-neutral-700">
              Our repair warranty applies only to the parts
              that were repaired or replaced. Other unrelated
              damage or issues are not covered.
            </p>
          </section>

          <section
            aria-labelledby="exclusions-heading"
            className="mt-10 border-t border-neutral-200 pt-8"
          >
            <h2
              id="exclusions-heading"
              className="mb-4 text-2xl font-bold text-black"
            >
              Warranty Exclusions
            </h2>

            <p className="mb-4 text-sm text-neutral-600 md:text-base">
              The following are not covered under our repair warranty:
            </p>

            <ul className="space-y-3">
              {exclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-neutral-700 md:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 font-bold text-red-700"
                  >
                    &times;
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="period-heading"
            className="mt-10 border-t border-neutral-200 pt-8"
          >
            <h2
              id="period-heading"
              className="mb-3 text-2xl font-bold text-black"
            >
              Warranty Period
            </h2>

            <p className="text-sm leading-relaxed text-neutral-700 md:text-base">
              Please refer to the warranty expiry date stated
              on your repair invoice. Warranty periods may vary
              depending on the repair and parts provided.
              Please contact our team if you require clarification.
            </p>
          </section>

          <section
            aria-labelledby="claim-heading"
            className="mt-10 border-t border-neutral-200 pt-8"
          >
            <h2
              id="claim-heading"
              className="mb-5 text-2xl font-bold text-black"
            >
              Warranty Claim Procedure
            </h2>

            <ol className="space-y-4">
              {claimSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDF5FF] text-sm font-bold text-[#0876B5]"
                  >
                    {index + 1}
                  </span>

                  <p className="pt-1 text-sm leading-relaxed text-neutral-700 md:text-base">
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-5 text-sm leading-relaxed text-neutral-600">
              Please contact us within your stated warranty
              period for assistance with a warranty claim.
            </p>
          </section>

          <section
            aria-labelledby="acknowledgement-heading"
            className="mt-10 border-t border-neutral-200 pt-8"
          >
            <h2
              id="acknowledgement-heading"
              className="mb-3 text-2xl font-bold text-black"
            >
              Customer Acknowledgement
            </h2>

            <p className="text-sm leading-relaxed text-neutral-700 md:text-base">
              By signing the repair invoice, the customer
              acknowledges that they have read, understood
              and agreed to the applicable warranty terms.
            </p>
          </section>

          <section
            aria-labelledby="extended-heading"
            className="mt-10 rounded-2xl border border-[#C9E6FF] bg-[#EDF5FF] p-6 md:p-8"
          >
            <h2
              id="extended-heading"
              className="text-xl font-bold text-black md:text-2xl"
            >
              Interested in Extended Warranty?
            </h2>

            <p className="mt-3 max-w-[650px] text-sm leading-relaxed text-neutral-700 md:text-base">
              Interested in extended warranty coverage for
              your device repair? Please contact our team to
              enquire about available extended warranty options,
              eligibility, coverage and applicable charges.
            </p>

            <a
              href={extendedWarrantyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#39B5FF] px-6 py-3 text-center text-sm font-bold text-black transition-colors hover:bg-[#8DD6FF] sm:w-auto"
            >
              Enquire About Extended Warranty
            </a>
          </section>

          <section
            aria-labelledby="assistance-heading"
            className="mt-5 rounded-2xl bg-[#F5F5F5] p-6 text-center md:p-8"
          >
            <h2
              id="assistance-heading"
              className="text-xl font-bold text-black md:text-2xl"
            >
              Need Warranty Assistance?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">
              Contact our team for assistance with your repair warranty.
            </p>

            <a
              href={warrantyAssistanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#25D366] px-6 py-3 text-center text-sm font-bold text-black transition-colors hover:bg-[#20BD5A] sm:w-auto"
            >
              Contact Us via WhatsApp
            </a>
          </section>

          <div className="mt-8 border-t border-neutral-200 pt-6">
            <p className="text-xs leading-relaxed text-neutral-500 md:text-sm">
              Nothing in these warranty terms limits or
              excludes any statutory consumer rights under
              applicable Malaysian law.
            </p>

            <p className="mt-3 text-xs text-neutral-500">
              Last updated: 18 December 2026
            </p>
          </div>

        </div>
      </main>
    </>
  );
}