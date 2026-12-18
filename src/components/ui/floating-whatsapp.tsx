import { businessInfo } from "@/data/business-info";

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${businessInfo.whatsappNumber}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Forte Fix on WhatsApp (opens in a new tab)"
      title="Chat with Forte Fix"
      className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-[max(16px,env(safe-area-inset-right))] z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary text-white shadow-lg transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary md:bottom-6 md:right-6 md:h-16 md:w-16"
    >
      <svg
        aria-hidden="true"
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />

        <circle cx="8.5" cy="11.5" r=".6" fill="currentColor" />
        <circle cx="12.5" cy="11.5" r=".6" fill="currentColor" />
        <circle cx="16.5" cy="11.5" r=".6" fill="currentColor" />
      </svg>
    </a>
  );
}