import { MessageCircle } from 'lucide-react';
import { getWhatsAppHref, trackWhatsAppClick } from '../config/siteConfig';

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Inquire on WhatsApp"
      onClick={() => trackWhatsAppClick('floating_button')}
      className="fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 rounded-lg bg-[#15803D] px-4 text-xs font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#166534] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Inquire on WhatsApp</span>
    </a>
  );
}
