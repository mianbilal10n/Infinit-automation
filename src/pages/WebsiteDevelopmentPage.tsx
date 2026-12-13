import { Check, Globe, MessageCircle, Server, ShieldCheck, Smartphone, Wrench } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { getWhatsAppHref, trackWhatsAppClick } from '../config/siteConfig';
import { WEBSITE_DEV_FAQS } from '../data/seoRoutes';
import { Link, useRouter } from '../utils/router';
import { usePageSeo } from '../utils/seo';

const DELIVERABLES = [
  {
    title: 'Business Website Design',
    description:
      'Custom page layouts structured around your services, target customers, and clear conversion paths—never generic templates.',
    icon: Globe,
  },
  {
    title: 'Responsive Development',
    description:
      'Clean, fast-loading builds verified across mobile phones, tablets, and desktop screens so visitors never struggle to read or tap.',
    icon: Smartphone,
  },
  {
    title: 'Custom Domain Setup',
    description:
      'Complete assistance connecting your .com, .pk, or .online domain, configuring DNS records, and enabling HTTPS security.',
    icon: ShieldCheck,
  },
  {
    title: 'Website Hosting Configuration',
    description:
      'Modern, reliable hosting deployment setup with fast page delivery and clean static or full-stack architecture.',
    icon: Server,
  },
  {
    title: 'Contact Forms & WhatsApp Integration',
    description:
      'Validated enquiry forms paired with direct "Inquire on WhatsApp" triggers so prospects can reach your team immediately.',
    icon: MessageCircle,
  },
  {
    title: 'Basic Technical SEO & Maintenance',
    description:
      'Clean heading hierarchy, page titles, XML sitemap, and optional ongoing maintenance plans for updates and stability.',
    icon: Wrench,
  },
];

export function WebsiteDevelopmentPage() {
  const { currentPath } = useRouter();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Website Development', path: '/website-development' },
  ];

  usePageSeo({
    path: currentPath,
    canonicalPath: '/website-development',
    breadcrumbs,
    faqItems: WEBSITE_DEV_FAQS,
  });

  return (
    <>
      <section className="bg-[#FAF8F3] pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />

          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-[#777777]">
              Website Design Faisalabad · Business Website Development Pakistan
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#202020] sm:text-5xl [text-wrap:balance]">
              Professional Website Development in Faisalabad
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#555555] sm:text-lg">
              Looking for a dependable{' '}
              <strong className="font-semibold text-[#202020]">
                Professional Website Designer in Faisalabad
              </strong>{' '}
              who focuses on clarity and real business enquiries? Infinit Automation designs and
              develops custom business websites tailored for companies in Faisalabad and across
              Pakistan—with transparent project proposals quoted in PKR.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={getWhatsAppHref(
                  'Hello Infinit Automation, I would like to inquire about Website Development for my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('website_dev_hero')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#202020] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#333333] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center rounded-lg border border-[#E8E4DC] bg-white px-6 py-3.5 text-sm font-semibold text-[#202020] transition-colors hover:bg-[#F6F4EF] whitespace-nowrap"
              >
                View Concept Designs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E8E4DC] bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202020]">
              Everything Needed for a Complete Business Website
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#555555]">
              Our <strong className="font-semibold text-[#202020]">Website Development Faisalabad</strong>{' '}
              and <strong className="font-semibold text-[#202020]">Website Design Faisalabad</strong>{' '}
              services cover design, technical implementation, and launch essentials under one roof.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERABLES.map((item) => {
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
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202020]">
                Designed for Credibility &amp; Local Enquiries
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#555555]">
                Whether you run a contracting firm, interior studio, cleaning service, educational
                institute, or retail brand,{' '}
                <strong className="font-semibold text-[#202020]">
                  Business Website Development in Faisalabad and across Pakistan
                </strong>{' '}
                should prioritize clarity, mobile speed, and visitor-to-enquiry conversion. As a
                dedicated{' '}
                <strong className="font-semibold text-[#202020]">
                  Website Development Company in Faisalabad
                </strong>
                , we guide you from page architecture and{' '}
                <strong className="font-semibold text-[#202020]">
                  Custom Website Design in Faisalabad
                </strong>{' '}
                through domain connection and post-launch support.
              </p>
              <div className="mt-6 flex flex-wrap gap-5 text-sm">
                <Link
                  to="/local-seo"
                  className="font-semibold text-[#202020] underline underline-offset-4 hover:text-[#555555]"
                >
                  Explore Local SEO Services
                </Link>
                <Link
                  to="/portfolio"
                  className="font-semibold text-[#202020] underline underline-offset-4 hover:text-[#555555]"
                >
                  Browse Website Concepts
                </Link>
                <Link
                  to="/contact"
                  className="font-semibold text-[#202020] underline underline-offset-4 hover:text-[#555555]"
                >
                  Request a Website Quote
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-[#E8E4DC] bg-white p-6 sm:p-8 lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-[#202020]">
                Ongoing Website Maintenance
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#555555]">
                {[
                  'Text, service, and gallery updates as your business grows',
                  'Contact form and WhatsApp link verification',
                  'Technical SEO and sitemap health checks',
                  'Hosting, SSL, and domain renewal guidance',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={WEBSITE_DEV_FAQS}
        heading="Website Development Questions"
        backgroundClass="bg-white"
      />

      <FinalCtaSection whatsappMessage="Hello Infinit Automation, I want to discuss a Business Website Development project." />
    </>
  );
}
