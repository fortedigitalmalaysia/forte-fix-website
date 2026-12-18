import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#39B5FF] px-5 py-10 text-black md:py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center text-center">

        {/* Official Forte Fix social media links. */}

        <div className="flex items-center justify-center gap-4">

          {/* Facebook */}
          <a href="https://www.facebook.com/fortefix.my/" target="_blank" rel="noopener noreferrer" aria-label="Facebook (opens in a new tab)" className="inline-flex items-center justify-center transition-opacity hover:opacity-60">
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14 24V13h4l.6-4H14V6.5C14 5.3 14.4 4 16.5 4H19V.4C18.3.2 16.8 0 15 0 11 0 8.5 2.4 8.5 6.8V9H5v4h3.5v11H14Z" />
            </svg>
          </a>

          {/* Instagram */}
          <a href="https://www.instagram.com/fortefix.my/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)" className="inline-flex items-center justify-center transition-opacity hover:opacity-60">
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4.5" />
              <circle
                cx="18"
                cy="6"
                r="1"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </a>

          {/* TikTok */}
          <a href="https://www.tiktok.com/@fortefix.my" target="_blank" rel="noopener noreferrer" aria-label="TikTok (opens in a new tab)" className="inline-flex items-center justify-center transition-opacity hover:opacity-60">
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14 0h4c.3 3.2 2.3 5.2 5 5.7v4c-1.9 0-3.6-.7-5-1.8V17a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3V0Z" />
            </svg>
          </a>

        </div>

        <Link
          href="/warranty"
          className="mt-6 text-sm font-medium underline! underline-offset-4 transition-opacity hover:opacity-60"
        >
          Warranty Terms &amp; Conditions
        </Link>

        <p className="mt-3 text-sm leading-relaxed">
          Copyright &copy; 2026 Forte Fix - All Rights Reserved.
        </p>
        <p className="mt-3 text-center text-xs leading-relaxed text-[#163B55]">
          Website designed &amp; developed by{" "}
          <a
            href="https://wa.me/60165846313?text=Hi%20Forte%20Digital%2C%20saya%20nampak%20website%20Forte%20Fix%20dan%20berminat%20nak%20buat%20website.%20Boleh%20saya%20tahu%20pakej%20yang%20ditawarkan%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-black! transition-opacity hover:opacity-60 hover:underline"
          >
            Forte Digital Malaysia
          </a>
        </p>

      </div>
    </footer>
  );
}