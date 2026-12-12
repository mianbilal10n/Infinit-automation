import { Bell, Bot, CheckCircle2, MessageCircle, RefreshCw, Users, Workflow } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { getWhatsAppHref } from '../config/siteConfig';
import { Link } from '../utils/router';
import { usePageSeo } from '../utils/seo';

const AUTOMATION_PILLARS = [
  {
    title: 'AI Customer Communication',
    description:
      'Respond clearly to common customer questions about services, operating scope, and next steps without keeping prospects waiting.',
    icon: Bot,
  },
  {
    title: 'Lead Qualification',
    description:
      'Capture essential project details—such as service type, location, and timeline—before an enquiry reaches your sales team.',
    icon: CheckCircle2,
  },
  {
    title: 'CRM Workflows',
    description:
      'Organize incoming web and messaging enquiries into structured records so no potential client gets lost in scattered chat threads.',
    icon: Workflow,
  },
  {
    title: 'Automated Follow-Ups',
    description:
      'Send polite, well-timed follow-up messages when a prospect requests information or needs time to review a proposal.',
    icon: RefreshCw,
  },
  {
    title: 'Appointment Reminders',
    description:
      'Reduce missed consultations and site visits with automated confirmation and reminder messages.',
    icon: Bell,
  },
  {
    title: 'WhatsApp Automation',
    description:
      'Connect website forms and customer touchpoints directly to WhatsApp Business workflows tailored to how Pakistani businesses communicate.',
    icon: MessageCircle,
  },
];

export function AiAutomationPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'AI & Workflow Automation', path: '/ai-automation' },
  ];

  usePageSeo({
    title: 'AI Automation Services Pakistan | WhatsApp & CRM Workflows – Infinit Automation',
    description:
      'Practical AI automation, lead qualification, CRM workflows, automated follow-ups, and WhatsApp Business integration for growing businesses in Faisalabad and Pakistan.',
    path: '/ai-automation',
    breadcrumbs,
    serviceSchema: {
      name: 'AI Automation & Business Workflow Integration',
      description:
        'AI customer communication, lead qualification, CRM workflows, automated follow-ups, appointment reminders, and WhatsApp automation for SMEs in Pakistan.',
      serviceType: 'AI & Business Automation Services',
    },
  });

  return (
    <>
      <section className="bg-[#FAF8F3] pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />

          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-[#777777]">
              AI Automation Services Pakistan · Business Automation Services Pakistan
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#202020] sm:text-5xl [text-wrap:balance]">
              Practical AI &amp; WhatsApp Automation for Business Operations
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#555555] sm:text-lg">
              Growing businesses lose enquiries not from a lack of interest, but because teams are
              busy serving current clients. We design practical automation workflows that handle
              repetitive customer communication, lead organization, and WhatsApp follow-ups reliably.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={getWhatsAppHref(
                  'Hello Infinit Automation, I want to explore AI & WhatsApp Automation for my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#202020] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#333333] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-[#E8E4DC] bg-white px-6 py-3.5 text-sm font-semibold text-[#202020] transition-colors hover:bg-[#F6F4EF] whitespace-nowrap"
              >
                Discuss Your Workflow
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E8E4DC] bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#202020]">
              Automation Built Around Real Customer Communication
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#555555]">
              Every automation is scoped around concrete daily tasks rather than unnecessary
              software complexity.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AUTOMATION_PILLARS.map((item) => {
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
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-[#E8E4DC] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#202020]">
                <Users className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold">Who Benefits Most</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                Service businesses that receive recurring enquiries for quotes, bookings, or site
                inspections—such as event planners, cleaning companies, HVAC &amp; AC service teams,
                construction contractors, car detailing studios, and educational institutes—see
                immediate clarity when leads are captured and followed up consistently.
              </p>
            </div>

            <div className="rounded-xl border border-[#E8E4DC] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#202020]">
                <Workflow className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold">Connected to Your Website</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                We connect your website enquiry forms, WhatsApp Business entry points, and lead
                tracking workflow cleanly so your team spends less time copying messages manually and
                more time closing qualified business.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection whatsappMessage="Hello Infinit Automation, I want to automate lead capture and WhatsApp follow-ups for my business." />
    </>
  );
}
