import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="relative z-20 w-full bg-transparent">
      <nav
        aria-label="Main navigation"
        className="grid min-h-[80px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 md:min-h-[110px] md:px-[4%]"
      >
        <div className="flex justify-start">
          <Link
            href="/"
            className="text-xs font-extrabold tracking-[2px] transition-colors hover:text-brand-primary md:text-lg"
          >
            Home
          </Link>
        </div>

        <Link
          href="/"
          aria-label="Forte Fix homepage"
          className="block"
        >
          <div className="relative h-[55px] w-[100px] md:h-[80px] md:w-[155px]">
            <Image
              src="/images/branding/forte-fix-logo.png"
              alt="Forte Fix"
              fill
              sizes="(min-width: 768px) 155px, 100px"
              className="object-contain"
              loading="eager"
            />
          </div>
        </Link>

        <div className="flex justify-end">
          <Link
            href="/find-us"
            className="text-xs font-extrabold tracking-[2px] transition-colors hover:text-brand-primary md:text-lg"
          >
            Find Us
          </Link>
        </div>
      </nav>
    </header>
  );
}