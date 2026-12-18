import Image from "next/image";
import { businessInfo } from "@/data/business-info";

export default function FindUsSection() {
  const whatsappUrl = `https://wa.me/${businessInfo.whatsappNumber}`;

  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=3.0814151%2C101.7314845";

  return (
    <section
      aria-labelledby="find-us-heading"
      className="bg-white px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-[1200px]">

        <h1
          id="find-us-heading"
          className="text-center text-[36px] font-bold leading-tight text-black md:text-[48px]"
        >
          Find Us
        </h1>

        <p className="mt-3 text-center text-base text-neutral-600 md:text-lg">
          Visit our phone repair store in Cheras.
        </p>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-16">

          <div className="relative order-first aspect-[4/3] w-full overflow-hidden rounded-2xl lg:order-last">

            <Image
              src="/images/store/storefront.webp"
              alt="Forte Fix phone repair store at IKON Connaught, Cheras"
              fill
              sizes="(max-width: 1023px) 100vw, 600px"
              className="object-cover"
              preload
            />

          </div>

          <div className="flex min-w-0 flex-col items-start">

            <h2 className="text-[28px] font-bold text-black md:text-[34px]">
              {businessInfo.name} (Cheras)
            </h2>

            <div className="mt-6 flex items-start gap-4">

              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0876B5"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-1 shrink-0"
              >
                <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>

              <address className="text-base not-italic leading-relaxed text-neutral-700 md:text-lg">
                {businessInfo.address.unit}<br />
                {businessInfo.address.street}<br />
                {businessInfo.address.city},{" "}
                {businessInfo.address.region}<br />
                {businessInfo.address.country}
              </address>

            </div>

            <div className="mt-8 flex items-start gap-4">

              <svg
                aria-hidden="true"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0876B5"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-1 shrink-0"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>

              <div>

                <h3 className="text-xl font-bold text-black">
                  Opening Hours
                </h3>

                <p className="mt-3 text-base text-neutral-700">
                  Monday - Sunday
                </p>

                <p className="mt-1 text-2xl font-bold text-black">
                  {businessInfo.openingHours}
                </p>

                <p className="mt-2 text-base text-neutral-700">
                  Walk-ins &amp; appointments welcome.
                </p>

                <p className="mt-2 text-sm text-neutral-500">
                  Subject to monthly off day notices.
                </p>

              </div>

            </div>

            <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#25D366] px-5 py-3 font-bold text-[#083D20]! transition-colors hover:bg-[#20BD5A]"
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6a8.5 8.5 0 1 1 16.3-3.9Z" />
                  <path d="M8 8c0 4 4 8 8 8" />
                  <path d="m8 8 2 2m4 4 2 2" />
                </svg>

                WhatsApp Us
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#39B5FF] px-5 py-3 font-bold text-black! transition-colors hover:bg-[#28A7F0]"
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m21 3-7 18-3.5-7.5L3 10l18-7Z" />
                </svg>

                Get Directions
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}