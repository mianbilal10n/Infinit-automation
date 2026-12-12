import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqItems?: { question: string; answer: string }[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function ensureGoogleIntegrations() {
  if (siteConfig.gscVerificationToken) {
    upsertMeta('name', 'google-site-verification', siteConfig.gscVerificationToken);
  }

  if (siteConfig.ga4MeasurementId && !document.getElementById('ga4-loader')) {
    const script = document.createElement('script');
    script.id = 'ga4-loader';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(siteConfig.ga4MeasurementId)}`;
    document.head.appendChild(script);

    const inline = document.createElement('script');
    inline.id = 'ga4-init';
    inline.textContent = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${siteConfig.ga4MeasurementId}');`;
    document.head.appendChild(inline);
  }
}

export function usePageSeo(config: PageSeoConfig) {
  useEffect(() => {
    const cleanPath = config.path === '/' ? '/' : config.path.replace(/\/+$/, '');
    const canonicalUrl = `${siteConfig.domain}${cleanPath}`;
    const socialImageUrl = `${siteConfig.domain}${siteConfig.socialImage}`;

    document.title = config.title;
    upsertMeta('name', 'description', config.description);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', siteConfig.brandName);
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', socialImageUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    upsertMeta('name', 'twitter:image', socialImageUrl);

    ensureGoogleIntegrations();

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${siteConfig.domain}/#organization`,
        name: siteConfig.brandName,
        url: `${siteConfig.domain}/`,
        areaServed: [
          {
            '@type': 'City',
            name: 'Faisalabad',
            containedInPlace: {
              '@type': 'AdministrativeArea',
              name: 'Punjab',
              containedInPlace: {
                '@type': 'Country',
                name: 'Pakistan',
              },
            },
          },
          {
            '@type': 'Country',
            name: 'Pakistan',
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.domain}/#website`,
        url: `${siteConfig.domain}/`,
        name: siteConfig.brandName,
        publisher: {
          '@id': `${siteConfig.domain}/#organization`,
        },
        inLanguage: 'en',
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: config.title,
        description: config.description,
        isPartOf: {
          '@id': `${siteConfig.domain}/#website`,
        },
      },
    ];

    if (config.serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: config.serviceSchema.name,
        description: config.serviceSchema.description,
        serviceType: config.serviceSchema.serviceType,
        provider: {
          '@id': `${siteConfig.domain}/#organization`,
        },
        areaServed: {
          '@type': 'Place',
          name: siteConfig.serviceArea,
        },
      });
    }

    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: config.breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${siteConfig.domain}${crumb.path === '/' ? '/' : crumb.path}`,
        })),
      });
    }

    if (config.faqItems && config.faqItems.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: config.faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    const schemaScriptId = 'infinit-jsonld-schema';
    let scriptEl = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaScriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [config]);
}
