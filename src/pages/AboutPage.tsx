import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { getWhatsAppHref, trackWhatsAppClick } from '../config/siteConfig';
import { targetIndustries, whyChoosePoints } from '../data/agencyData';
import { Link } from '../utils/router';
import { usePageSeo } from '../utils/seo';

export function AboutPage() {
  const [studioImgError, setStudioImgError] = useState(false);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ];

  usePageSeo({
    title: 'About Infinit Automation | Digital Agency in Faisalabad, Pakistan',
    description:
      'Learn about Infinit Automation—our business philosophy, approach to website development, practical AI automation, and commitment to businesses in Faisalabad and Pakistan.',
    path: '/about',
    breadcrumbs,
  });

  return (
    <>
      <section className="bg-[#FAF8F3] pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-[#777777]">
                About Infinit Automation · Faisalabad, Punjab
              </p>
              <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#202020] sm:text-5xl [text-wrap:balance]">
                A Focused Digital Partner for Growing Businesses
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#555555]">
                Infinit Automation is a digital agency based in Faisalabad, Punjab, Pakistan. We
                partner with small and medium-sized businesses to build clear, credible websites,
                strengthen local search foundations, and automate everyday customer communication.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={getWhatsAppHref(
                    'Hello Infinit Automation, I would like to connect with your team.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('about_hero')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#202020] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#333333] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Inquire on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E8E4DC] bg-white px-6 py-3.5 text-sm font-semibold text-[#202020] transition-colors hover:bg-[#F6F4EF] whitespace-nowrap"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white p-2">
                {!studioImgError ? (
                  <picture>
                    <source
                      srcSet="/src/assets/images/agency_studio_workspace_1797074473898.webp"
                      type="image/webp"
                    />
                    <img
                      src="/src/assets/images/agency_studio_workspace_1797074473898.jpg"
                      alt="Infinit Automation digital agency workspace in Faisalabad for website planning and automation design"
                      width={1376}
                      height={768}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setStudioImgError(true)}
                      className="aspect-[16/9] w-full rounded-xl object-cover"
                    />
                  </picture>
                ) : (
                  <div className="flex aspect-[16/9] w-full items-center justify-center rounded-xl bg-[#F6F4EF] p-8 text-center">
                    <p className="font-display text-lg font-semibold text-[#202020]">
                      Infinit Automation · Faisalabad
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy, Mission & Vision */}
      <section className="border-t border-[#E8E4DC] bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] p-7">
              <h2 className="font-display text-xl font-semibold text-[#202020]">
                Business Philosophy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                Digital tools should solve real commercial problems. Rather than selling inflated
                feature lists or complicated software, we focus on clean presentation, effortless
                customer contact, and dependable execution.
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] p-7">
              <h2 className="font-display text-xl font-semibold text-[#202020]">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                To help local businesses in Faisalabad and across Pakistan replace outdated or
                missing online presences with modern websites and practical automation that win
                customer trust and save operational time.
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] p-7">
              <h2 className="font-display text-xl font-semibold text-[#202020]">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                To be a long-term digital partner known for honest advice, refined craftsmanship,
                solid technical SEO foundations, and practical workflows that grow alongside each
                client&apos;s business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach to Website Development & Automation */}
      <section className="border-t border-[#E8E4DC] bg-[#F6F4EF] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-[#E8E4DC] bg-white p-7 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#202020]">
                Our Approach to Website Development
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                We start by understanding your customers and the questions they ask before making
                an enquiry. From there, we build responsive, fast-loading pages with structured
                service explanations, clean typography,{' '}
                <Link
                  to="/local-seo"
                  className="font-medium text-[#202020] underline underline-offset-4 hover:text-[#555555]"
                >
                  local SEO foundations
                </Link>
                , and prominent WhatsApp and contact pathways.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  to="/website-development"
                  className="text-[#202020] underline underline-offset-4 hover:text-[#555555]"
                >
                  Website Development Services
                </Link>
                <Link
                  to="/portfolio"
                  className="text-[#202020] underline underline-offset-4 hover:text-[#555555]"
                >
                  Explore Design Concepts
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-[#E8E4DC] bg-white p-7 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#202020]">
                Our Approach to Automation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                Automation only works when it feels natural to your team and customers. We focus on
                practical integrations—qualifying incoming enquiries, organizing leads cleanly,
                sending timely appointment reminders, and streamlining{' '}
                <Link
                  to="/ai-automation"
                  className="font-medium text-[#202020] underline underline-offset-4 hover:text-[#555555]"
                >
                  AI and WhatsApp automation workflows
                </Link>{' '}
                without disrupting how you already serve clients.
              </p>
              <div className="mt-4 text-xs font-semibold">
                <Link
                  to="/contact"
                  className="text-[#202020] underline underline-offset-4 hover:text-[#555555]"
                >
                  Discuss Your Business Requirements
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#E8E4DC] bg-white p-7 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-[#202020]">
              Industries We Serve in Faisalabad &amp; Across Pakistan
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
              Our agency works primarily with small and medium-sized service and commercial
              businesses, including {targetIndustries.join(', ')}, as well as international clients
              seeking dependable web development and automation support.
            </p>
          </div>
        </div>
      </section>

      {/* Why Businesses Work With Us */}
      <section className="border-t border-[#E8E4DC] bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202020]">
            Why Businesses Work With Us
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoosePoints.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[#202020]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection whatsappMessage="Hello Infinit Automation, I read about your agency and would like to discuss a project." />
    </>
  );
}
