import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { PortfolioCard } from '../components/PortfolioCard';
import { ProjectModal } from '../components/ProjectModal';
import { getWhatsAppHref, trackWhatsAppClick } from '../config/siteConfig';
import { portfolioConcepts, type PortfolioConcept } from '../data/agencyData';
import { Link } from '../utils/router';
import { usePageSeo } from '../utils/seo';

type FilterCategory =
  | 'All'
  | 'Event Planning'
  | 'Cleaning Services'
  | 'Interior Design'
  | 'Business Services';

const CATEGORIES: FilterCategory[] = [
  'All',
  'Event Planning',
  'Cleaning Services',
  'Interior Design',
  'Business Services',
];

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioConcept | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
  ];

  usePageSeo({
    title: 'Portfolio & Website Design Concepts | Infinit Automation Faisalabad',
    description:
      'Browse Infinit Automation website design demonstration concepts across event planning, cleaning companies, interior design studios, and local business services.',
    path: '/portfolio',
    breadcrumbs,
  });

  const filteredConcepts =
    activeCategory === 'All'
      ? portfolioConcepts
      : portfolioConcepts.filter((item) => item.category === activeCategory);

  return (
    <>
      <section className="bg-[#FAF8F3] pb-12 pt-12 sm:pb-16 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#777777]">
                Portfolio · Demonstration Concepts
              </p>
              <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#202020] sm:text-5xl [text-wrap:balance]">
                Websites Built for Real Business Needs
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#555555]">
                Explore our curated demonstration website concepts showing how Infinit Automation
                structures visual identity, service clarity, and WhatsApp enquiry flows across
                different local industries.
              </p>
            </div>

            <a
              href={getWhatsAppHref(
                'Hello Infinit Automation, I saw your portfolio concepts and would like to discuss a custom website.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('portfolio_hero')}
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#202020] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#333333] whitespace-nowrap lg:self-auto"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter demonstration concepts by industry"
            className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#E8E4DC] pb-4"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#202020] ${
                    isActive
                      ? 'bg-[#202020] text-white'
                      : 'border border-[#E8E4DC] bg-white text-[#555555] hover:bg-[#F6F4EF] hover:text-[#202020]'
                  }`}
                >
                  {category === 'All' ? 'All Concepts' : category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 pt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredConcepts.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-[#E8E4DC] bg-[#FAF8F3] p-5 text-xs leading-relaxed text-[#555555]">
            <p>
              Transparency note: All showcases above are internal Infinit Automation demonstration
              concepts created to illustrate layout quality, industry fit, and enquiry workflows.
              Every client project is designed around your own brand, content, and business goals.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 font-semibold text-[#202020]">
              <Link
                to="/website-development"
                className="underline underline-offset-4 hover:text-[#555555]"
              >
                Explore Website Development Services
              </Link>
              <Link to="/contact" className="underline underline-offset-4 hover:text-[#555555]">
                Request a Custom Proposal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection whatsappMessage="Hello Infinit Automation, I want to discuss a custom website design for my business." />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
