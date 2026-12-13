export interface FaqDataItem {
  question: string;
  answer: string;
}

export interface BreadcrumbDataItem {
  name: string;
  path: string;
}

export interface RouteSeoDefinition {
  path: string;
  htmlFilename: string;
  title: string;
  description: string;
  h1: string;
  introText: string;
  ogImage: string;
  ogImageAlt: string;
  breadcrumbs?: BreadcrumbDataItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqItems?: FaqDataItem[];
  preloadHeroWebp?: boolean;
}

export const SITE_DOMAIN = 'https://infinitautomation.online';
export const SITE_BRAND = 'Infinit Automation';
export const SITE_LOGO_URL = `${SITE_DOMAIN}/logo.svg`;

export const HOME_FAQS: FaqDataItem[] = [
  {
    question: 'How much does a professional business website cost?',
    answer:
      'Website pricing in PKR depends on the number of pages, design complexity, custom integrations, and whether local SEO or automation workflows are included. After a brief discovery discussion about your business goals, we provide a clear, itemized proposal before work begins.',
  },
  {
    question: 'How long does website development take?',
    answer:
      'Timelines vary according to project scope and how quickly content and feedback are finalized. Straightforward business websites move faster than multi-service platforms with custom automation. We share a realistic schedule during the planning stage.',
  },
  {
    question: 'Can you build websites for small businesses?',
    answer:
      'Yes. Small and medium-sized businesses—such as event planners, cleaning companies, interior designers, contractors, car detailing studios, retailers, and service providers—are our core focus. Every site is sized appropriately for your stage of growth.',
  },
  {
    question: 'Will my website work on mobile phones?',
    answer:
      'Yes. Every website we develop is responsive across smartphones, tablets, and desktop computers, with readable typography, properly sized tap targets, and fast mobile navigation.',
  },
  {
    question: 'Can you connect my custom domain?',
    answer:
      'Yes. We assist with connecting your custom domain name (such as .com, .pk, or .online), configuring DNS records, setting up SSL encryption (HTTPS), and deploying your website reliably.',
  },
  {
    question: 'Can you optimize my website for Google?',
    answer:
      'Yes. We build every site on clean technical SEO foundations—including semantic headings, unique titles and meta descriptions, XML sitemaps, structured data, and local keyword alignment. While no ethical agency can guarantee specific Google rankings, our work prepares your site properly for search visibility.',
  },
  {
    question: 'Do you provide website maintenance?',
    answer:
      'Yes. We offer ongoing website maintenance and support options covering content updates, security checks, performance reviews, and technical adjustments as your business evolves.',
  },
  {
    question: 'Can customers contact my business through WhatsApp?',
    answer:
      'Yes. We integrate direct WhatsApp enquiry buttons, pre-filled service inquiry messages, and lead capture workflows so prospective customers can reach your team in one tap.',
  },
  {
    question: 'Do you provide AI automation solutions?',
    answer:
      'Yes. We design practical AI and workflow automation—including automated enquiry responses, lead qualification, CRM organization, appointment reminders, and WhatsApp communication workflows tailored to your daily operations.',
  },
  {
    question: 'Do you work with businesses outside Faisalabad?',
    answer:
      'Yes. While Infinit Automation serves local businesses in Faisalabad, Punjab as our primary market, we work remotely with growing businesses across Lahore, Islamabad, Karachi, and throughout Pakistan.',
  },
];

export const WEBSITE_DEV_FAQS: FaqDataItem[] = [
  {
    question: 'What should a professional business website include?',
    answer:
      'A business website should clearly state what services you offer, who you serve, where you operate, and how customers can contact you. Essential elements include mobile-friendly navigation, dedicated service pages, clear enquiry forms, WhatsApp contact buttons, and clean technical SEO foundations.',
  },
  {
    question: 'What is the difference between website development and SEO?',
    answer:
      'Website development covers the design, layout, code, responsiveness, speed, and interactive enquiry features of your site. SEO focuses on structuring your pages, keywords, metadata, and technical signals so search engines like Google can crawl, understand, and surface your business for relevant searches.',
  },
  {
    question: 'Do you build custom business websites or reuse generic templates?',
    answer:
      'Every project is structured around your business services, brand tone, and customer enquiry journey. We avoid bloated, slow page-builder templates so your website stays clean, readable, and easy to maintain.',
  },
];

export const LOCAL_SEO_FAQS: FaqDataItem[] = [
  {
    question: 'How does local SEO help businesses in Faisalabad?',
    answer:
      'Local SEO helps your business appear more clearly when people in Faisalabad and nearby cities search Google for services you provide. By aligning service pages, page titles, technical metadata, and local business signals, qualified prospects can find and contact you directly.',
  },
  {
    question: 'How can a business improve its Google visibility?',
    answer:
      'Improving visibility requires a combination of clean technical site health, descriptive service pages matching real customer search intent, mobile usability, Google Search Console monitoring, and a properly completed Google Business Profile if your business meets Google eligibility guidelines.',
  },
  {
    question: 'Can an agency guarantee #1 Google rankings?',
    answer:
      'No ethical SEO agency can guarantee specific rankings because Google determines search placement using competitive and algorithmic factors outside any agency control. We focus on proven technical best practices, clear local relevance, and measurable search console visibility.',
  },
];

export const AI_AUTOMATION_FAQS: FaqDataItem[] = [
  {
    question: 'How can WhatsApp automation improve customer communication?',
    answer:
      'WhatsApp automation helps businesses acknowledge enquiries promptly, gather key customer details such as service type and city, send appointment reminders, and route qualified leads to your team without manual message copying.',
  },
  {
    question: 'How do AI chatbots help small and medium businesses?',
    answer:
      'An AI chatbot answers recurring customer questions—such as service availability, scope, and booking steps—at any hour while directing complex or high-intent requests to a human team member with organized context.',
  },
  {
    question: 'Can automation connect to an existing business website?',
    answer:
      'Yes. Website enquiry forms and WhatsApp click-to-chat triggers can be integrated with CRM pipelines, lead spreadsheets, and automated follow-up workflows whether we build a new website or enhance your existing setup.',
  },
];

export const SEO_ROUTES: Record<string, RouteSeoDefinition> = {
  '/': {
    path: '/',
    htmlFilename: 'index.html',
    title: 'Infinit Automation | Website Design & AI Automation in Faisalabad',
    description:
      'Website development, custom website design, local SEO, and AI automation in Faisalabad, Pakistan. Infinit Automation helps businesses attract customers and streamline enquiries.',
    h1: 'Professional Websites & AI Automation for Growing Businesses',
    introText:
      'Infinit Automation helps businesses in Faisalabad and across Pakistan build a professional online presence, improve local search visibility, and simplify everyday customer enquiries through modern websites, local SEO, AI chatbots, and WhatsApp automation.',
    ogImage: `${SITE_DOMAIN}/src/assets/images/hero_devices_showcase_1797074473949.jpg`,
    ogImageAlt: 'Responsive business website designed by Infinit Automation across laptop, tablet, and mobile screens',
    faqItems: HOME_FAQS,
    preloadHeroWebp: true,
  },
  '/about': {
    path: '/about',
    htmlFilename: 'about.html',
    title: 'About Infinit Automation | Digital Agency in Faisalabad, Pakistan',
    description:
      'Learn about Infinit Automation, a website development, local SEO, and AI automation agency in Faisalabad, Punjab serving small and medium businesses across Pakistan.',
    h1: 'A Focused Digital Partner for Growing Businesses',
    introText:
      'Infinit Automation is a website development, local SEO, and AI automation agency based in Faisalabad, Punjab, Pakistan, helping SMEs turn online visits into structured customer enquiries.',
    ogImage: `${SITE_DOMAIN}/src/assets/images/agency_studio_workspace_1797074473898.jpg`,
    ogImageAlt: 'Infinit Automation agency workspace and collaborative planning table',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  },
  '/website-development': {
    path: '/website-development',
    htmlFilename: 'website-development.html',
    title: 'Website Development Faisalabad | Custom Business Web Design – Infinit Automation',
    description:
      'Website development company in Faisalabad building responsive, SEO-friendly custom business websites with WhatsApp integration and domain setup across Pakistan.',
    h1: 'Professional Website Development in Faisalabad',
    introText:
      'Custom website design and business website development in Faisalabad and across Pakistan, built for mobile responsiveness, technical SEO readiness, custom domain setup, and WhatsApp enquiries.',
    ogImage: `${SITE_DOMAIN}/src/assets/images/hero_devices_showcase_1797074473949.jpg`,
    ogImageAlt: 'Custom responsive business website development showcase by Infinit Automation',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Website Development', path: '/website-development' },
    ],
    serviceSchema: {
      name: 'Website Development & Custom Website Design in Faisalabad',
      description:
        'Responsive business website development, custom website design, domain and hosting setup, WhatsApp integration, and technical SEO foundations for businesses in Faisalabad and Pakistan.',
      serviceType: 'Website Development',
    },
    faqItems: WEBSITE_DEV_FAQS,
  },
  '/local-seo': {
    path: '/local-seo',
    htmlFilename: 'local-seo.html',
    title: 'Local SEO Services Faisalabad | Local Business SEO Pakistan – Infinit Automation',
    description:
      'Local SEO services in Faisalabad and Pakistan. Technical SEO foundations, local keyword strategy, on-page optimization, Google Business Profile guidance, and Search Console setup.',
    h1: 'Local SEO Services for Faisalabad & Pakistani Businesses',
    introText:
      'Practical local SEO services in Faisalabad helping businesses strengthen technical SEO, on-page clarity, Google Business Profile readiness, and Search Console visibility without unverified ranking promises.',
    ogImage: `${SITE_DOMAIN}/src/assets/images/hero_devices_showcase_1797074473949.jpg`,
    ogImageAlt: 'Local SEO and business website visibility architecture by Infinit Automation',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Local SEO Services', path: '/local-seo' },
    ],
    serviceSchema: {
      name: 'Local SEO Services in Faisalabad & Pakistan',
      description:
        'Local keyword targeting, on-page SEO optimization, technical SEO structure, Google Business Profile guidance, and Search Console monitoring setup.',
      serviceType: 'Search Engine Optimization',
    },
    faqItems: LOCAL_SEO_FAQS,
  },
  '/ai-automation': {
    path: '/ai-automation',
    htmlFilename: 'ai-automation.html',
    title: 'AI Automation Services Pakistan | AI Chatbots & WhatsApp Automation – Infinit Automation',
    description:
      'AI automation agency in Pakistan delivering AI chatbots, WhatsApp automation, lead qualification, CRM workflows, and automated follow-ups for businesses in Faisalabad and nationwide.',
    h1: 'Practical AI & WhatsApp Automation for Business Operations',
    introText:
      'AI automation services in Pakistan including AI chatbot workflows, WhatsApp automation, lead qualification, CRM organization, and automated customer follow-ups for growing businesses.',
    ogImage: `${SITE_DOMAIN}/src/assets/images/hero_devices_showcase_1797074473949.jpg`,
    ogImageAlt: 'Business website and automated WhatsApp enquiry workflow by Infinit Automation',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'AI & Workflow Automation', path: '/ai-automation' },
    ],
    serviceSchema: {
      name: 'AI Automation, AI Chatbots & WhatsApp Workflow Integration',
      description:
        'AI customer communication, AI chatbots, WhatsApp automation, lead qualification, CRM workflow integration, and automated follow-ups for businesses in Faisalabad and Pakistan.',
      serviceType: 'AI & Business Process Automation',
    },
    faqItems: AI_AUTOMATION_FAQS,
  },
  '/portfolio': {
    path: '/portfolio',
    htmlFilename: 'portfolio.html',
    title: 'Website Design Portfolio & Concepts | Infinit Automation Faisalabad',
    description:
      'Explore Infinit Automation website design demonstration concepts for event planners, cleaning companies, interior designers, construction contractors, and service businesses.',
    h1: 'Websites Built for Real Business Needs',
    introText:
      'Browse Infinit Automation demonstration website concepts tailored for local service industries in Faisalabad and across Pakistan.',
    ogImage: `${SITE_DOMAIN}/src/assets/images/portfolio_interior_design_1797074473342.jpg`,
    ogImageAlt: 'Website design concept showcase by Infinit Automation',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
    ],
  },
  '/contact': {
    path: '/contact',
    htmlFilename: 'contact.html',
    title: 'Contact Infinit Automation | Website & AI Automation Enquiries in Faisalabad',
    description:
      'Contact Infinit Automation in Faisalabad, Pakistan. Inquire on WhatsApp or submit our project form for website development, local SEO, or AI automation.',
    h1: 'Start a Conversation About Your Business',
    introText:
      'Reach Infinit Automation in Faisalabad, Punjab, Pakistan via WhatsApp or our project enquiry form for website development, local SEO, or AI automation proposals in PKR.',
    ogImage: `${SITE_DOMAIN}/src/assets/images/agency_studio_workspace_1797074473898.jpg`,
    ogImageAlt: 'Contact Infinit Automation digital agency in Faisalabad, Pakistan',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  },
};

export function buildSchemaGraph(route: RouteSeoDefinition): Record<string, unknown> {
  const canonicalUrl = `${SITE_DOMAIN}${route.path}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${SITE_DOMAIN}/#organization`,
      name: SITE_BRAND,
      url: `${SITE_DOMAIN}/`,
      logo: {
        '@type': 'ImageObject',
        url: SITE_LOGO_URL,
      },
      description:
        'Website development, custom website design, local SEO, and AI automation agency serving businesses in Faisalabad, across Pakistan, and internationally.',
      knowsAbout: [
        'Website Development',
        'Custom Website Design',
        'Local SEO',
        'Search Engine Optimization',
        'AI Automation',
        'Business Process Automation',
        'AI Chatbots',
        'WhatsApp Automation',
      ],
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
      '@id': `${SITE_DOMAIN}/#website`,
      url: `${SITE_DOMAIN}/`,
      name: SITE_BRAND,
      publisher: {
        '@id': `${SITE_DOMAIN}/#organization`,
      },
      inLanguage: 'en',
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      isPartOf: {
        '@id': `${SITE_DOMAIN}/#website`,
      },
      inLanguage: 'en',
    },
  ];

  if (route.path === '/') {
    graph.push({
      '@type': 'OfferCatalog',
      name: 'Infinit Automation Core Digital Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Professional Business Website Development',
            url: `${SITE_DOMAIN}/website-development`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Local SEO Services',
            url: `${SITE_DOMAIN}/local-seo`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI & WhatsApp Automation Services',
            url: `${SITE_DOMAIN}/ai-automation`,
          },
        },
      ],
    });
  }

  if (route.serviceSchema) {
    graph.push({
      '@type': 'Service',
      name: route.serviceSchema.name,
      description: route.serviceSchema.description,
      serviceType: route.serviceSchema.serviceType,
      url: canonicalUrl,
      provider: {
        '@id': `${SITE_DOMAIN}/#organization`,
      },
      areaServed: [
        {
          '@type': 'City',
          name: 'Faisalabad',
        },
        {
          '@type': 'Country',
          name: 'Pakistan',
        },
      ],
    });
  }

  if (route.breadcrumbs && route.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${SITE_DOMAIN}${crumb.path === '/' ? '/' : crumb.path}`,
      })),
    });
  }

  if (route.faqItems && route.faqItems.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
