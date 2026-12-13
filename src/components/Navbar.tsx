import { Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { getWhatsAppHref, siteConfig, trackWhatsAppClick } from '../config/siteConfig';
import { Link, useRouter } from '../utils/router';

const NAV_LINKS = [
  { label: 'Websites', path: '/website-development' },
  { label: 'Local SEO', path: '/local-seo' },
  { label: 'Automation', path: '/ai-automation' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'About', path: '/about' },
];

export function Navbar() {
  const { currentPath } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E4DC] bg-[#FAF8F3]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#202020] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202020] focus-visible:ring-offset-2"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#202020]"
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

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202020] ${
                  isActive
                    ? 'text-[#202020] underline decoration-[#202020] decoration-1'
                    : 'text-[#555555] hover:text-[#202020] hover:underline hover:decoration-[#E8E4DC]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('navbar_desktop')}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#202020] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#333333] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202020] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inquire on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E8E4DC] bg-white text-[#202020] transition-colors hover:bg-[#F6F4EF] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202020]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#E8E4DC] bg-[#FAF8F3] px-4 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                currentPath === '/' ? 'bg-[#F6F4EF] text-[#202020]' : 'text-[#333333] hover:bg-[#F6F4EF]'
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  currentPath === item.path
                    ? 'bg-[#F6F4EF] text-[#202020]'
                    : 'text-[#333333] hover:bg-[#F6F4EF]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                currentPath === '/contact'
                  ? 'bg-[#F6F4EF] text-[#202020]'
                  : 'text-[#333333] hover:bg-[#F6F4EF]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          <div className="mt-4 border-t border-[#E8E4DC] pt-4">
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick('navbar_mobile');
                setMobileOpen(false);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#202020] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#333333]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
