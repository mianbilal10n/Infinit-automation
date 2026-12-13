import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { getWhatsAppHref, siteConfig, trackWhatsAppClick } from '../config/siteConfig';
import { Link } from '../utils/router';

export function Footer() {
  return (
    <footer className="border-t border-[#E8E4DC] bg-[#F6F4EF] text-[#333333]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#202020]"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#202020]"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.75" />
                <path
                  d="M7.5 14.5C7.5 12.2 9.2 10.5 11.2 10.5C12.7 10.5 13.7 11.4 14.3 12.5C14.9 13.6 15.9 14.5 17.4 14.5C18.9 14.5 19.5 13.3 19.5 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <circle cx="8" cy="8.5" r="1.25" fill="currentColor" />
              </svg>
              <span>{siteConfig.brandName}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#555555]">
              Website development, custom design, local SEO, and practical AI automation solutions
              for small and medium-sized businesses in Faisalabad and across Pakistan.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-[#777777]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#555555]" aria-hidden="true" />
              <span>{siteConfig.serviceArea} · {siteConfig.secondaryMarket}</span>
            </div>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#202020]">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/website-development"
                  className="text-[#555555] transition-colors hover:text-[#202020]"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  to="/local-seo"
                  className="text-[#555555] transition-colors hover:text-[#202020]"
                >
                  Local SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-automation"
                  className="text-[#555555] transition-colors hover:text-[#202020]"
                >
                  AI & Workflow Automation
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="text-[#555555] transition-colors hover:text-[#202020]"
                >
                  Portfolio & Concepts
                </Link>
              </li>
            </ul>
          </div>

          {/* Agency & Direct Enquiry */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-[#202020]">Agency & Enquiries</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-[#555555] transition-colors hover:text-[#202020]">
                  About Infinit Automation
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#555555] transition-colors hover:text-[#202020]">
                  Contact & Enquiry Form
                </Link>
              </li>
              <li className="text-[#777777]">
                Email:{' '}
                {siteConfig.contactEmail ? (
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-[#202020] underline underline-offset-4"
                  >
                    {siteConfig.contactEmail}
                  </a>
                ) : (
                  <span>Official email placeholder (use form or WhatsApp)</span>
                )}
              </li>
            </ul>

            <div className="mt-5">
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('footer')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#202020] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#333333] whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E8E4DC] pt-6 text-xs text-[#777777] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
          <p>infinitautomation.online · Project pricing quoted in {siteConfig.currency}</p>
        </div>
      </div>
    </footer>
  );
}
