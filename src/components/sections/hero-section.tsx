import FreeRepairEstimate from "@/components/ui/free-repair-estimate";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/layout/site-header";

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="bg-white">
      <SiteHeader />

      <div className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#EAF7FF] to-[#39B5FF] lg:bg-none lg:bg-white lg:flex lg:min-h-[480px] lg:items-center">

        <div className="absolute inset-0 -z-10 hidden lg:block">
          <Image
            src="/images/hero/hero-background.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 100vw, 1px"
            className="object-cover object-center"
            loading="eager"
          />
        </div>

        <div className="relative z-10 w-full px-6 pt-10 pb-4 sm:px-10 lg:w-[43%] lg:py-8 xl:px-[4%]">

          <div className="mb-4 h-1 w-16 rounded-full bg-[#39B5FF]" />

          <h1
            id="hero-heading"
            className="text-[36px] font-black leading-[1.12] text-black sm:text-[44px] lg:text-[38px] xl:text-[44px]"
          >
            Best Mobile<br />Phone Repair
            <span className="mt-1 block text-[#0876B5]">
              In Cheras
            </span>
          </h1>

          <p className="mt-4 max-w-[380px] text-base leading-relaxed text-neutral-800 md:text-base xl:text-lg">
            Expert phone repairs for cracked screens, battery
            issues, and more&mdash;Fast and convenient solutions
            just a click away!
          </p>

          <div className="mt-6 flex flex-wrap gap-3">

            <FreeRepairEstimate />

            <Link
              href="/find-us"
              className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-black bg-white/70 px-6 py-4 text-sm font-bold text-black transition-colors hover:bg-black hover:text-white"
            >
              Find a Technician
            </Link>

          </div>
        </div>

        <div className="relative -mt-2 aspect-[4/3] w-full overflow-hidden lg:hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#EAF7FF] to-transparent" />
          <Image
            src="/images/hero/hero-background.webp"
            alt="Forte Fix technician repairing a smartphone using a microscope"
            fill
            sizes="(min-width: 1024px) 1px, 100vw"
            className="object-cover object-right"
            loading="eager"
          />
        </div>

      </div>
    </section>
  );
}