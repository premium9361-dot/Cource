import { BRAND_INFO } from '../config/siteData';

export function WhatsAppFloat() {
  return (
    <div className="fixed bottom-3 right-3 z-40 flex items-center sm:bottom-6 sm:right-6">
      <a
        href={BRAND_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp-এ যোগাযোগ করুন"
        className="group relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/85 bg-gradient-to-br from-[#28E666] to-[#11B348] text-white shadow-[0_8px_26px_rgba(17,179,72,0.45)] transition-all duration-200 hover:scale-105 hover:shadow-[0_12px_32px_rgba(17,179,72,0.55)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:h-[58px] sm:w-[58px]"
      >
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-[#041B52] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
          WhatsApp সাপোর্ট
        </span>

        <svg
          viewBox="0 0 32 32"
          className="relative z-10 h-6 w-6 fill-current sm:h-7 sm:w-7"
          aria-hidden="true"
        >
          <path d="M16.01 2.67c-7.36 0-13.34 5.98-13.34 13.34 0 2.35.61 4.64 1.78 6.66L2.57 29.5l7.01-1.84a13.28 13.28 0 0 0 6.43 1.66h.01c7.35 0 13.33-5.98 13.33-13.34 0-3.56-1.39-6.91-3.91-9.42A13.24 13.24 0 0 0 16.01 2.67Zm7.77 18.92c-.33.92-1.91 1.76-2.64 1.87-.68.1-1.54.14-2.49-.16-.58-.18-1.32-.43-2.27-.84-3.99-1.72-6.6-5.73-6.8-6-.2-.27-1.62-2.16-1.62-4.12 0-1.96 1.03-2.92 1.39-3.32.36-.4.79-.5 1.06-.5.26 0 .53 0 .76.01.24.01.57-.09.89.68.33.79 1.12 2.74 1.22 2.94.1.2.17.43.03.7-.13.26-.2.43-.4.66-.2.23-.42.52-.6.7-.2.2-.41.41-.17.81.23.4 1.03 1.7 2.21 2.75 1.52 1.35 2.8 1.77 3.2 1.97.4.2.63.17.87-.1.23-.26.99-1.15 1.26-1.55.26-.4.53-.33.89-.2.36.13 2.31 1.09 2.71 1.29.4.2.66.3.76.46.1.17.1.96-.23 1.88Z" />
        </svg>
      </a>
    </div>
  );
}
