import { Clock, Globe, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { getWhatsAppHref, siteConfig, trackWhatsAppClick } from '../config/siteConfig';
import { Link } from '../utils/router';
import { usePageSeo } from '../utils/seo';

export function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ];

  usePageSeo({
    title: 'Contact Infinit Automation | Website & Automation Enquiries in Faisalabad',
    description:
      'Contact Infinit Automation in Faisalabad, Pakistan. Reach out on WhatsApp or submit a project enquiry for website development, local SEO, or AI automation.',
    path: '/contact',
    breadcrumbs,
  });

  return (
    <>
      <section className="bg-[#FAF8F3] pb-20 pt-12 sm:pb-24 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} />

          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#777777]">
              Contact {siteConfig.brandName} · Faisalabad, Pakistan
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#202020] sm:text-5xl [text-wrap:balance]">
              Start a Conversation About Your Business
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#555555]">
              Tell us what your business needs—whether it is{' '}
              <Link
                to="/website-development"
                className="font-medium text-[#202020] underline underline-offset-4 hover:text-[#555555]"
              >
                business website development
              </Link>
              ,{' '}
              <Link
                to="/local-seo"
                className="font-medium text-[#202020] underline underline-offset-4 hover:text-[#555555]"
              >
                local SEO services
              </Link>
              , or practical{' '}
              <Link
                to="/ai-automation"
                className="font-medium text-[#202020] underline underline-offset-4 hover:text-[#555555]"
              >
                WhatsApp and AI automation
              </Link>
              . All project proposals are prepared clearly in PKR.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left column: Direct Agency Contact Details */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#E8E4DC] bg-white p-6 sm:p-7">
                <h2 className="font-display text-xl font-semibold text-[#202020]">
                  {siteConfig.brandName}
                </h2>
                <p className="mt-1 text-sm text-[#555555]">
                  Website Development, Local SEO &amp; AI Automation Agency
                </p>

                <dl className="mt-6 space-y-5 border-t border-[#E8E4DC] pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[#202020]">Service Location</dt>
                      <dd className="mt-0.5 text-[#555555]">
                        {siteConfig.serviceArea}
                        <span className="block text-xs text-[#777777]">
                          Also serving businesses across Lahore, Islamabad, Karachi, and nationwide
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[#202020]">WhatsApp Enquiries</dt>
                      <dd className="mt-1">
                        {siteConfig.whatsappNumber && (
                          <p className="mb-2 text-xs tabular-nums text-[#555555]">
                            +{siteConfig.whatsappNumber}
                          </p>
                        )}
                        <a
                          href={getWhatsAppHref(
                            'Hello Infinit Automation, I would like to discuss a project for my business.'
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackWhatsAppClick('contact_sidebar')}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
                        >
                          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Inquire on WhatsApp</span>
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[#202020]">Email</dt>
                      <dd className="mt-0.5 text-[#555555]">
                        {siteConfig.contactEmail ? (
                          <a
                            href={`mailto:${siteConfig.contactEmail}`}
                            className="underline underline-offset-4 hover:text-[#202020]"
                          >
                            {siteConfig.contactEmail}
                          </a>
                        ) : (
                          <span className="text-[#777777]">
                            Official email address placeholder — please use WhatsApp or the enquiry
                            form alongside this panel.
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[#202020]">Official Website</dt>
                      <dd className="mt-0.5 text-[#555555]">https://infinitautomation.online/</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[#202020]">Consultation Format</dt>
                      <dd className="mt-0.5 text-[#555555]">
                        Initial discovery via WhatsApp or scheduled call with clear PKR scope notes.
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </aside>

            {/* Right column: Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
