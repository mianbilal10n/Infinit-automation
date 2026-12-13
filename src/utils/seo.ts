import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import {
  buildSchemaGraph,
  SEO_ROUTES,
  SITE_DOMAIN,
  type BreadcrumbDataItem,
  type FaqDataItem,
} from '../data/seoRoutes';

export type BreadcrumbItem = BreadcrumbDataItem;

export interface PageSeoConfig {
  title?: string;
  description?: string;
  path: string;
  canonicalPath?: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqItems?: FaqDataItem[];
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

function removeCanonical() {
  const el = document.head.querySelector('link[rel="canonical"]');
  if (el) {
    el.remove();
  }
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
    const canonicalCleanPath = config.canonicalPath
      ? config.canonicalPath === '/'
        ? '/'
        : config.canonicalPath.replace(/\/+$/, '')
      : cleanPath;

    const routeDef = SEO_ROUTES[canonicalCleanPath];
    const title = config.title || routeDef?.title || `${siteConfig.brandName}`;
    const description = config.description || routeDef?.description || '';
    const ogImage = routeDef?.ogImage || `${SITE_DOMAIN}${siteConfig.socialImage}`;
    const ogImageAlt =
      routeDef?.ogImageAlt ||
      'Infinit Automation website design and AI automation services in Faisalabad, Pakistan';

    document.title = title;
    if (description) {
      upsertMeta('name', 'description', description);
    }

    if (config.noindex) {
      upsertMeta('name', 'robots', 'noindex, nofollow');
      removeCanonical();
    } else {
      upsertMeta('name', 'robots', 'index, follow, max-image-preview:large');
      const canonicalUrl = `${SITE_DOMAIN}${canonicalCleanPath}`;
      upsertCanonical(canonicalUrl);

      upsertMeta('property', 'og:type', 'website');
      upsertMeta('property', 'og:locale', 'en_US');
      upsertMeta('property', 'og:site_name', siteConfig.brandName);
      upsertMeta('property', 'og:title', title);
      upsertMeta('property', 'og:description', description);
      upsertMeta('property', 'og:url', canonicalUrl);
      upsertMeta('property', 'og:image', ogImage);
      upsertMeta('property', 'og:image:alt', ogImageAlt);

      upsertMeta('name', 'twitter:card', 'summary_large_image');
      upsertMeta('name', 'twitter:title', title);
      upsertMeta('name', 'twitter:description', description);
      upsertMeta('name', 'twitter:image', ogImage);
    }

    ensureGoogleIntegrations();

    const schemaScriptId = 'infinit-jsonld-schema';
    let scriptEl = document.getElementById(schemaScriptId) as HTMLScriptElement | null;

    if (config.noindex) {
      if (scriptEl) {
        scriptEl.remove();
      }
      return;
    }

    const effectiveRoute = routeDef
      ? {
          ...routeDef,
          title,
          description,
          breadcrumbs: config.breadcrumbs ?? routeDef.breadcrumbs,
          serviceSchema: config.serviceSchema ?? routeDef.serviceSchema,
          faqItems: config.faqItems ?? routeDef.faqItems,
        }
      : {
          path: canonicalCleanPath,
          htmlFilename: 'index.html',
          title,
          description,
          h1: title,
          introText: description,
          ogImage,
          ogImageAlt,
          breadcrumbs: config.breadcrumbs,
          serviceSchema: config.serviceSchema,
          faqItems: config.faqItems,
        };

    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaScriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildSchemaGraph(effectiveRoute));
  }, [config]);
}
