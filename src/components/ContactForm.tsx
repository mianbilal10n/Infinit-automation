import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import React, { useState } from 'react';
import { getWhatsAppHref, siteConfig, trackWhatsAppClick } from '../config/siteConfig';

interface ContactFormProps {
  defaultService?: string;
}

const SERVICE_OPTIONS = [
  'Business Website Development',
  'Custom Website Design',
  'Local SEO Services',
  'AI & Workflow Automation',
  'CRM & Lead Management',
  'WhatsApp Business Integration',
  'Website Maintenance & Support',
];

export function ContactForm({ defaultService = 'Business Website Development' }: ContactFormProps) {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  const buildWhatsAppSummary = () => {
    const lines = [
      `Hello Infinit Automation, I have a new project enquiry:`,
      `Name: ${name.trim()}`,
      businessName.trim() ? `Business: ${businessName.trim()}` : null,
      `Phone/WhatsApp: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Service Needed: ${service}`,
      `Details: ${message.trim()}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrorText('Please enter your name, phone or WhatsApp number, and a brief note about your project.');
      return;
    }

    const cleanedDigits = phone.replace(/\D/g, '');
    if (cleanedDigits.length < 7) {
      setErrorText('Please enter a valid phone or WhatsApp number.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorText('Please enter a valid email address or leave the field blank.');
      return;
    }

    setStatus('submitting');

    try {
      if (siteConfig.contactFormEndpoint) {
        const res = await fetch(siteConfig.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            businessName: businessName.trim(),
            phone: phone.trim(),
            email: email.trim(),
            service,
            message: message.trim(),
            sourceUrl: window.location.href,
          }),
        });

        if (!res.ok) {
          throw new Error('Submission request returned an error status.');
        }
      }

      setStatus('submitted');
    } catch {
      setStatus('error');
      setErrorText(
        'We could not submit the web form right now. Please click "Inquire on WhatsApp" below to send your details directly.'
      );
    }
  };

  if (status === 'submitted') {
    const summaryUrl = getWhatsAppHref(buildWhatsAppSummary());
    return (
      <div className="rounded-xl border border-[#E8E4DC] bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-semibold text-[#202020]">
              Enquiry Prepared Successfully
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#555555]">
              {siteConfig.contactFormEndpoint
                ? 'Thank you for reaching out to Infinit Automation. Your enquiry has been submitted and our team will review your requirements.'
                : 'Your project details are ready below. For the fastest response from our Faisalabad team, send this prepared summary directly to our WhatsApp.'}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] p-4 text-xs leading-relaxed text-[#333333] whitespace-pre-line">
          {buildWhatsAppSummary()}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={summaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('contact_form_submitted')}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send Enquiry on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setName('');
              setBusinessName('');
              setPhone('');
              setEmail('');
              setMessage('');
            }}
            className="inline-flex items-center justify-center rounded-lg border border-[#E8E4DC] bg-white px-5 py-3 text-sm font-medium text-[#202020] transition-colors hover:bg-[#F6F4EF] whitespace-nowrap"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E8E4DC] bg-white p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#202020]">
            Your Name <span className="text-[#777777]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Bilal Ahmed"
            className="mt-1.5 w-full rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202020] placeholder-[#777777] focus:border-[#202020] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-business" className="block text-sm font-medium text-[#202020]">
            Business Name
          </label>
          <input
            id="contact-business"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Lyallpur Interiors"
            className="mt-1.5 w-full rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202020] placeholder-[#777777] focus:border-[#202020] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#202020]">
            Phone / WhatsApp Number <span className="text-[#777777]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 0300 0000000"
            className="mt-1.5 w-full rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202020] placeholder-[#777777] focus:border-[#202020] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#202020]">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@yourbusiness.pk"
            className="mt-1.5 w-full rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202020] placeholder-[#777777] focus:border-[#202020] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-service" className="block text-sm font-medium text-[#202020]">
          Service Required
        </label>
        <select
          id="contact-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#202020] focus:bg-white focus:outline-none"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#202020]">
          Project Details <span className="text-[#777777]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your business, what kind of website or automation you need, and your city."
          className="mt-1.5 w-full rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#202020] placeholder-[#777777] focus:border-[#202020] focus:bg-white focus:outline-none"
        />
      </div>

      {errorText && (
        <p role="alert" className="mt-4 rounded-lg border border-[#E8E4DC] bg-[#F6F4EF] px-4 py-2.5 text-xs font-medium text-[#991B1B]">
          {errorText}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#202020] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#333333] disabled:opacity-60 whitespace-nowrap"
        >
          <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{status === 'submitting' ? 'Sending...' : 'Submit Enquiry'}</span>
        </button>

        <a
          href={getWhatsAppHref(
            name.trim() || message.trim()
              ? buildWhatsAppSummary()
              : 'Hello Infinit Automation, I would like to discuss a project for my business.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('contact_form_direct')}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E8E4DC] bg-[#FAF8F3] px-5 py-3 text-sm font-semibold text-[#202020] transition-colors hover:bg-[#F6F4EF] whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
          <span>Inquire on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
