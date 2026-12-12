import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Globe,
  Layout,
  MessageCircle,
  Search,
  Workflow,
} from 'lucide-react';
import { useState } from 'react';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PortfolioCard } from '../components/PortfolioCard';
import { ProjectModal } from '../components/ProjectModal';
import { getWhatsAppHref } from '../config/siteConfig';
import {
  homeFaqs,
  homeServices,
  portfolioConcepts,
  processSteps,
  targetIndustries,
  whyChoosePoints,
  type PortfolioConcept,
  type ServiceSummary,
} from '../data/agencyData';
import { Link } from '../utils/router';
import { usePageSeo } from '../utils/seo';

function ServiceIcon({ name }: { name: ServiceSummary['iconName'] }) {
  const cls = 'h-5 w-5 text-[#202020]';
  switch (name) {
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'layout':
      return <Layout className={cls} aria-hidden="true" />;
    case 'search':
      return <Search className={cls} aria-hidden="true" />;
    case 'bot':
      return <Bot className={cls} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={cls} aria-hidden="true" />;
    case 'message':
      return <MessageCircle className={cls} aria-hidden="true" />;
  }
}

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState<PortfolioConcept | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [heroImgError, setHeroImgError] = useState(false);

  usePageSeo({
    title: 'Infinit Automation | Website Design & AI Automation in Faisalabad',
    description:
      'Looking for professional website design in Faisalabad? Infinit Automation helps businesses build modern websites, improve local visibility and automate customer communication.',
    path: '/',
    faqItems: homeFaqs,
  });

  const featuredPortfolio = portfolioConcepts.slice(0, 4);

  return (
    <>
      {/* SECTION 1: HERO (Center-aligned on desktop and mobile) */}
      <section className="bg-[#FAF8F3] pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-[#777777]">
            Digital Agency · Faisalabad, Punjab · Serving Businesses Across Pakistan
          </p>

          <h1 className="font-display mx-auto mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-[#202020] sm:text-5xl lg:text-[56px] lg:leading-[1.08] [text-wrap:balance]">
            Professional Websites &amp; AI Automation for Growing Businesses
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#555555] sm:text-lg">
            We help businesses in Faisalabad and across Pakistan build a professional online
            presence, attract potential customers and simplify everyday business operations through
            modern websites and smart automation.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={getWhatsAppHref(
                'Hello Infinit Automation, I would like to discuss a website or automation project for my business.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#202020] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#333333] whitespace-nowrap sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </a>

            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E8E4DC] bg-white px-6 py-3.5 text-sm font-semibold text-[#202020] transition-colors duration-150 hover:bg-[#F6F4EF] whitespace-nowrap sm:w-auto"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Hero Visual: Responsive Website Across Desktop, Tablet & Mobile */}
        <div className="mx-auto mt-12 max-w-6xl px-4 sm:mt-14 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white p-2 sm:p-3">
            {!heroImgError ? (
              <img
                src="/src/assets/images/hero_devices_showcase_1797074473949.jpg"
                alt="Custom responsive business website designed by Infinit Automation displayed across laptop, tablet, and smartphone screens"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="aspect-[16/9] w-full rounded-xl object-cover"
              />
            ) : (
              <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-xl bg-[#F6F4EF] p-8 text-center">
                <Globe className="h-10 w-10 text-[#202020]" aria-hidden="true" />
                <p className="font-display mt-3 text-lg font-semibold text-[#202020]">
                  Responsive Web Design Across Every Screen
                </p>
                <p className="mt-1 max-w-md text-sm text-[#555555]">
                  Desktop, tablet, and mobile business websites structured for clarity and customer enquiries.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className="border-t border-[#E8E4DC] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-[#777777]">
                Business Digital Presence
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
                Your Business Deserves More Than Just a Website
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#555555]">
                Before contacting a local business, most customers search online, compare options,
                and look for clear proof of professionalism. A well-structured website helps your
                company build immediate trust, explain your services clearly, and turn visitors into
                direct enquiries.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#555555]">
                Paired with practical automation, your website does not sit idle—it routes enquiries
                to your WhatsApp, organizes incoming leads, and ensures every prospective client
                receives a prompt, professional response.
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-6">
              <h3 className="font-display text-lg font-semibold text-[#202020]">
                What a Strong Digital Foundation Delivers
              </h3>
              <ul className="mt-5 space-y-4">
                {[
                  {
                    title: 'Professional online presence',
                    desc: 'Present your services, pricing context, and credentials with calm editorial clarity.',
                  },
                  {
                    title: 'Mobile-friendly experiences',
                    desc: 'Seamless reading, tapping, and enquiry submission for customers browsing on phones.',
                  },
                  {
                    title: 'Better customer enquiries',
                    desc: 'Clear calls to action and structured forms that capture qualified project details.',
                  },
                  {
                    title: 'Local search visibility',
                    desc: 'Clean technical architecture aligned with how customers search in Faisalabad and Pakistan.',
                  },
                  {
                    title: 'Streamlined customer communication',
                    desc: 'Direct WhatsApp integration and smart follow-up workflows that save manual time.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#202020]">{item.title}</p>
                      <p className="mt-0.5 text-sm text-[#555555]">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Target Businesses Line */}
          <div className="mt-14 border-t border-[#E8E4DC] pt-8">
            <p className="text-xs font-medium tracking-wide text-[#777777]">
              Built for Local &amp; Service-Driven Businesses
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#555555]">
              {targetIndustries.join(' · ')}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES (6 Cards) */}
      <section id="services" className="border-t border-[#E8E4DC] bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#777777]">Our Services</p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
                Websites, Local Search &amp; Practical Business Automation
              </h2>
            </div>
            <a
              href={getWhatsAppHref(
                'Hello Infinit Automation, I would like to ask about your website and automation services.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#202020] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#333333] whitespace-nowrap md:self-auto"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-[#E8E4DC] bg-white p-6 transition-colors duration-150 hover:border-[#C8C2B6] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E4DC] bg-[#FAF8F3]">
                      <ServiceIcon name={service.iconName} />
                    </span>
                    <span className="text-xs font-medium tabular-nums text-[#777777]">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold tracking-tight text-[#202020]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E8E4DC] pt-4">
                  <Link
                    to={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202020] transition-colors hover:text-[#555555]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US */}
      <section className="border-t border-[#E8E4DC] bg-[#F6F4EF] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#777777]">Why Infinit Automation</p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
              Digital Solutions Designed Around Your Business
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#555555]">
              We focus on clean execution, dependable communication, and practical technology that
              fits how local businesses actually operate.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoosePoints.map((point, index) => (
              <div
                key={point.title}
                className="rounded-xl border border-[#E8E4DC] bg-white p-6"
              >
                <p className="text-xs font-medium tabular-nums text-[#777777]">
                  0{index + 1}.
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-[#202020]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR WORK */}
      <section className="border-t border-[#E8E4DC] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#777777]">
                Our Work · Demonstration Concepts
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
                Websites Built for Real Businesses
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#555555]">
                Explore our agency website demonstration concepts crafted for service industries in
                Faisalabad and across Pakistan.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-5 py-2.5 text-xs font-semibold text-[#202020] transition-colors hover:bg-[#F6F4EF] whitespace-nowrap md:self-auto"
            >
              <span>View All Concepts</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredPortfolio.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR PROCESS */}
      <section className="border-t border-[#E8E4DC] bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#777777]">Our Process</p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
              From Idea to Online Presence
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-5">
            {processSteps.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-xl border border-[#E8E4DC] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold tabular-nums text-[#202020]">
                    {item.step}
                  </span>
                  {idx < processSteps.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#777777] md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="font-display mt-4 text-lg font-semibold text-[#202020]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: LOCAL SEO SECTION */}
      <section className="border-t border-[#E8E4DC] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#777777]">
                Regional Focus · Faisalabad &amp; Pakistan
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
                Helping Faisalabad Businesses Grow Online
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#555555]">
                Faisalabad is home to thriving service companies, contractors, studios, educators,
                and commercial enterprises—yet many dependable local businesses still rely solely on
                word of mouth or hard-to-navigate social media pages. Infinit Automation provides
                dedicated <strong className="font-semibold text-[#202020]">Website Development in Faisalabad</strong>{' '}
                and practical automation tailored to how local customers actually search and enquire.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#555555]">
                Whether you are looking for a reliable{' '}
                <strong className="font-semibold text-[#202020]">Website Design Company in Faisalabad</strong>{' '}
                to build your first company site, modern{' '}
                <strong className="font-semibold text-[#202020]">Web Design Services in Faisalabad</strong>{' '}
                for an established brand, or structured{' '}
                <strong className="font-semibold text-[#202020]">Local SEO Services in Faisalabad</strong>{' '}
                to help nearby customers find your business on Google, we deliver clean technical
                foundations built for long-term credibility. Beyond Punjab&apos;s industrial hub, we
                also partner on{' '}
                <strong className="font-semibold text-[#202020]">Business Website Development in Pakistan</strong>{' '}
                for growing companies nationwide.
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E4DC] bg-[#F6F4EF] p-6 sm:p-8 lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-[#202020]">
                Local Digital Readiness
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                Explore our specialized service pages to see how each part of your online presence
                fits together:
              </p>
              <div className="mt-5 space-y-3">
                <Link
                  to="/website-development"
                  className="flex items-center justify-between rounded-lg border border-[#E8E4DC] bg-white px-4 py-3 text-sm font-medium text-[#202020] transition-colors hover:bg-[#FAF8F3]"
                >
                  <span>Website Development Services</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/local-seo"
                  className="flex items-center justify-between rounded-lg border border-[#E8E4DC] bg-white px-4 py-3 text-sm font-medium text-[#202020] transition-colors hover:bg-[#FAF8F3]"
                >
                  <span>Local SEO Services</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  to="/ai-automation"
                  className="flex items-center justify-between rounded-lg border border-[#E8E4DC] bg-white px-4 py-3 text-sm font-medium text-[#202020] transition-colors hover:bg-[#FAF8F3]"
                >
                  <span>AI &amp; WhatsApp Automation</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section className="border-t border-[#E8E4DC] bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium tracking-wide text-[#777777]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl [text-wrap:balance]">
              Clear Answers Before We Begin
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#E8E4DC] rounded-xl border border-[#E8E4DC] bg-white">
            {homeFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="px-6 py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202020]"
                  >
                    <span className="font-display text-base font-semibold text-[#202020]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#555555] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${idx}`} className="mt-3 pr-8 text-sm leading-relaxed text-[#555555]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <FinalCtaSection />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
