"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  customerReviews,
  googleReviewSummary,
} from "@/data/customer-reviews";

export default function CustomerReviewsSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  function scrollReviews(direction: number) {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const card = carousel.firstElementChild;

    if (!card) return;

    const distance = card.getBoundingClientRect().width + 24;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    carousel.scrollBy({
      left: distance * direction,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="relative isolate overflow-hidden bg-neutral-700 px-5 py-10 text-white md:px-8 md:py-14"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/reviews/reviews-background.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_75%]"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative mx-auto max-w-[1150px]">
        <h2
          id="customer-reviews-heading"
          className="mx-auto max-w-[900px] text-center text-[26px] font-bold leading-tight md:text-[32px] lg:text-[36px]"
        >
          What Our Customers Say About Our Mobile Phone Repair Service
        </h2>

        <div className="mx-auto mt-5 flex max-w-[650px] flex-col items-center justify-center gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex shrink-0 items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 48 48"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.24 5.48-4.76 7.18l7.73 6C44.42 38.03 46.98 31.9 46.98 24.55z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59A14.41 14.41 0 0 1 9.75 24c0-1.59.27-3.13.78-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
            </div>

            <span className="text-4xl font-black">
              {googleReviewSummary.rating.toFixed(1)}
            </span>
          </div>

          <div>
            <p className="text-sm font-medium md:text-base">
              {googleReviewSummary.businessName}
            </p>

            <div
              aria-label="Overall Google rating: 4.9 out of 5"
              className="text-xl tracking-wide text-[#FACC15]"
            >
              <span aria-hidden="true">
                {"\u2605".repeat(5)}
              </span>
            </div>

            <p className="text-sm md:text-base">
              {googleReviewSummary.totalReviews} Google Reviews
            </p>
          </div>
        </div>

        <p className="mt-5 text-center text-sm font-medium text-white/90">
          Featured Customer Reviews
        </p>

        <div className="mt-4 flex items-center gap-2 md:gap-4">
          <button
            type="button"
            aria-label="Previous customer review"
            onClick={() => scrollReviews(-1)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:bg-white/20 md:h-11 md:w-11"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div
            ref={carouselRef}
            role="region"
            aria-label="Featured customer review carousel"
            tabIndex={0}
            className="flex min-w-0 flex-1 snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {customerReviews.map((review) => (
              <article
                key={review.id}
                className="flex min-h-[260px] w-full shrink-0 snap-start flex-col items-center rounded-lg bg-white px-4 py-5 text-center text-neutral-900 shadow-md sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] lg:px-5"
              >
                <div
                  aria-hidden="true"
                  style={{ backgroundColor: review.avatarColor }}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-medium text-white"
                >
                  {review.name.charAt(0).toUpperCase()}
                </div>

                <div
                  aria-label={`${review.rating} out of 5 stars`}
                  className="mt-2 text-lg tracking-wide text-[#CA8A04]"
                >
                  <span aria-hidden="true">
                    {"\u2605".repeat(review.rating)}
                  </span>
                </div>

                <h3 className="mt-2 text-base font-bold">
                  {review.name}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-700">
                  {review.text}
                </p>

                <p className="mt-4 border-t border-neutral-200 pt-3 text-xs font-medium text-neutral-500">
                  Google Review
                </p>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next customer review"
            onClick={() => scrollReviews(1)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:bg-white/20 md:h-11 md:w-11"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="mt-4 text-center">
          <a
            href={googleReviewSummary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-neutral-900! transition-colors hover:bg-neutral-200"
          >
            View All Google Reviews

            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M13 5h6v6" />
              <path d="m19 5-9 9" />
              <path d="M19 13v6H5V5h6" />
            </svg>
          </a>

          <p className="mt-3 text-xs text-white/90">
            Google rating and review count as of 17 December 2026.
          </p>
        </div>
      </div>
    </section>
  );
}