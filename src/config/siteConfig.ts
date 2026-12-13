export interface SiteConfig {
  brandName: string;
  domain: string;
  serviceArea: string;
  secondaryMarket: string;
  currency: string;
  whatsappNumber: string;
  contactEmail: string;
  contactFormEndpoint: string;
  ga4MeasurementId: string;
  gscVerificationToken: string;
  socialImage: string;
}

export const siteConfig: SiteConfig = {
  brandName: 'Infinit Automation',
  domain: 'https://infinitautomation.online',
  serviceArea: 'Faisalabad, Punjab, Pakistan',
  secondaryMarket: 'Businesses across Pakistan',
  currency: 'PKR',
  // Set VITE_WHATSAPP_NUMBER in environment variables when provided by the business owner (e.g. 923001234567)
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') || '',
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
  contactFormEndpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() || '',
  ga4MeasurementId: (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() || '',
  gscVerificationToken: (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim() || '',
  socialImage: '/src/assets/images/hero_devices_showcase_1797074473949.jpg',
};

export function getWhatsAppHref(
  message = 'Hello Infinit Automation, I would like to inquire about website design or AI automation for my business.'
): string {
  const encodedText = encodeURIComponent(message);
  if (siteConfig.whatsappNumber) {
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedText}`;
  }
  return `https://api.whatsapp.com/send?text=${encodedText}`;
}

export function trackWhatsAppClick(sourceLocation: string): void {
  if (!siteConfig.ga4MeasurementId || typeof window === 'undefined') {
    return;
  }
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === 'function') {
    gtag('event', 'whatsapp_enquiry_click', {
      event_category: 'conversion',
      event_label: sourceLocation,
    });
  }
}
