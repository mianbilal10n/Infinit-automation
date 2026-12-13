import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppHref, trackWhatsAppClick } from '../config/siteConfig';
import { Link } from '../utils/router';

interface FinalCtaSectionProps {
  whatsappMessage?: string;
}

export function FinalCtaSection({ whatsappMessage }: FinalCtaSectionProps) {
  return (
    <section className="border-t border-[#E8E4DC] bg-[#FFFFFF] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-wide text-[#777777]">
          Faisalabad, Punjab · Serving Businesses Across Pakistan
        </p>
        <h2 className="font-display mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
          Ready to Build a Stronger Online Presence?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#555555]">
          Let&apos;s discuss your business goals and create a digital solution that works for your
          business.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={getWhatsAppHref(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('final_cta')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#202020] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#333333] whitespace-nowrap sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Inquire on WhatsApp</span>
          </a>
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-6 py-3 text-sm font-semibold text-[#202020] transition-colors duration-150 hover:bg-[#F6F4EF] whitespace-nowrap sm:w-auto"
          >
            <span>Contact Our Team</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
