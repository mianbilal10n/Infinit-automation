import { Check, Compass, FileSearch, Globe, MapPin, MessageCircle, Search } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { getWhatsAppHref, trackWhatsAppClick } from '../config/siteConfig';
import { LOCAL_SEO_FAQS } from '../data/seoRoutes';
import { Link } from '../utils/router';
import { usePageSeo } from '../utils/seo';

const SEO_COMPONENTS = [
  {
    title: 'Website SEO Foundations',
    description:
      'Clean semantic HTML5 structure, logical H1/H2/H3 hierarchy, fast rendering, and accessible navigation.',
    icon: Globe,
  },
  {
    title: 'Local Keyword Research',
    description:
      'Identifying how prospective clients in Faisalabad and across Pakistan search for your specific services.',
    icon: Search,
  },
  {
    title: 'On-Page Optimization',
    description:
      'Unique page titles, accurate meta descriptions, descriptive image alt text, and natural service copy.',
    icon: FileSearch,
  },
  {
    title: 'Technical SEO',
    description:
      'Canonical URLs, clean URL paths, XML sitemap, robots.txt configuration, and valid JSON-LD structured data.',
    icon: Compass,
  },
  {
    title: 'Google Business Profile Guidance',
    description:
      'Practical guidance on aligning your business categories, service area, and website link when your profile is set up.',
    icon: MapPin,
  },
  {
    title: 'Local Landing Pages & Search Console Setup',
    description:
      'Purpose-built service pages and readiness for Google Search Console indexing and sitemap submission.',
    icon: Check,
  },
];

export function LocalSeoPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Local SEO Services', path: '/local-seo' },
  ];

  usePageSeo({
    path: '/local-seo',
    breadcrumbs,
    faqItems: LOCAL_SEO_FAQS,
  });

  return (
    <>
      <section className="bg-[#FAF8F3] pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />

          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-[#777777]">
              Local SEO Faisalabad · SEO Services Faisalabad · Local Business SEO Pakistan
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#202020] sm:text-5xl [text-wrap:balance]">
              Local SEO Services for Faisalabad &amp; Pakistani Businesses
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#555555] sm:text-lg">
              Having a website is only the first step—customers looking for your services need to
              find it easily. Our{' '}
              <strong className="font-semibold text-[#202020]">Local SEO Faisalabad</strong>{' '}
              approach focuses on clean technical foundations, natural local service pages, and
              honest search optimization practices.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={getWhatsAppHref(
                  'Hello Infinit Automation, I would like to discuss Local SEO Services for my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('local_seo_hero')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#202020] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#333333] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>
              <Link
                to="/website-development"
                className="inline-flex items-center justify-center rounded-lg border border-[#E8E4DC] bg-white px-6 py-3.5 text-sm font-semibold text-[#202020] transition-colors hover:bg-[#F6F4EF] whitespace-nowrap"
              >
                See Website Development
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E8E4DC] bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202020]">
              How We Structure Local Business SEO in Pakistan
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#555555]">
              Our <strong className="font-semibold text-[#202020]">SEO Services Faisalabad</strong>{' '}
              cover the structural, content, and technical elements search engines rely on when
              evaluating local service businesses.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SEO_COMPONENTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E4DC] bg-white">
                    <Icon className="h-5 w-5 text-[#202020]" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-4 text-lg font-semibold text-[#202020]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555555]">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E8E4DC] bg-[#F6F4EF] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#E8E4DC] bg-white p-6 sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-[#202020]">
              An Honest Approach to Search Visibility
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#555555]">
              Search rankings depend on competition, domain history, consistent business information,
              and ongoing content quality. For that reason, Infinit Automation never makes
              unrealistic promises or guarantees first-page Google rankings. Instead, our{' '}
              <strong className="font-semibold text-[#202020]">
                Local Business SEO Pakistan
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-[#202020]">
                Google Business Profile Optimization in Faisalabad
              </strong>{' '}
              work ensures your website avoids technical obstacles, clarifies service areas honestly
              for eligible businesses, and supports ongoing Search Console and analytics monitoring.
            </p>
            <div className="mt-6 flex flex-wrap gap-5 border-t border-[#E8E4DC] pt-5 text-sm">
              <Link
                to="/website-development"
                className="font-semibold text-[#202020] underline underline-offset-4 hover:text-[#555555]"
              >
                Website Development Services
              </Link>
              <Link
                to="/ai-automation"
                className="font-semibold text-[#202020] underline underline-offset-4 hover:text-[#555555]"
              >
                AI &amp; WhatsApp Automation
              </Link>
              <Link
                to="/contact"
                className="font-semibold text-[#202020] underline underline-offset-4 hover:text-[#555555]"
              >
                Contact Our SEO Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={LOCAL_SEO_FAQS}
        heading="Local SEO Questions"
        backgroundClass="bg-white"
      />

      <FinalCtaSection whatsappMessage="Hello Infinit Automation, I want to learn more about Local SEO Services in Faisalabad." />
    </>
  );
}
