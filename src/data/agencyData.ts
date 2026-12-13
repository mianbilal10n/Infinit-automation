import { HOME_FAQS, type FaqDataItem } from './seoRoutes';

export interface ServiceSummary {
  id: string;
  number: string;
  title: string;
  description: string;
  href: string;
  iconName: 'globe' | 'layout' | 'search' | 'bot' | 'workflow' | 'message';
}

export interface PortfolioConcept {
  id: string;
  title: string;
  category: 'Event Planning' | 'Cleaning Services' | 'Interior Design' | 'Business Services';
  conceptLabel: string;
  summary: string;
  scope: string[];
  image: string | null;
  webpImage: string | null;
  imageAlt: string;
  accentTone: string;
}

export type FaqItem = FaqDataItem;

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const homeServices: ServiceSummary[] = [
  {
    id: 'business-website-development',
    number: '01',
    title: 'Business Website Development',
    description: 'Professional, responsive websites designed around your business and customers.',
    href: '/website-development',
    iconName: 'globe',
  },
  {
    id: 'custom-website-design',
    number: '02',
    title: 'Custom Website Design',
    description: 'Unique website experiences that reflect your brand identity.',
    href: '/website-development',
    iconName: 'layout',
  },
  {
    id: 'local-seo',
    number: '03',
    title: 'Local SEO',
    description: 'Technical SEO foundations, local keyword targeting and website optimization.',
    href: '/local-seo',
    iconName: 'search',
  },
  {
    id: 'ai-automation',
    number: '04',
    title: 'AI Automation',
    description: 'Smart workflows that reduce repetitive tasks and improve business efficiency.',
    href: '/ai-automation',
    iconName: 'bot',
  },
  {
    id: 'crm-lead-management',
    number: '05',
    title: 'CRM & Lead Management',
    description: 'Organized lead management and automated customer follow-ups.',
    href: '/ai-automation',
    iconName: 'workflow',
  },
  {
    id: 'whatsapp-integration',
    number: '06',
    title: 'WhatsApp Integration',
    description: 'Make it easier for customers to contact your business and submit enquiries.',
    href: '/ai-automation',
    iconName: 'message',
  },
];

export const targetIndustries: string[] = [
  'Event Planners & Decorators',
  'Cleaning Companies',
  'Interior Designers',
  'Construction Contractors',
  'Car Detailing Studios',
  'HVAC & AC Service Companies',
  'Educational Institutes',
  'Local Retailers',
  'Professional Service Businesses',
  'Small & Medium Enterprises',
];

export const whyChoosePoints: { title: string; description: string }[] = [
  {
    title: 'Business-Focused Approach',
    description:
      'Every website and workflow is structured around clear customer enquiries, service clarity, and practical commercial utility rather than decorative complexity.',
  },
  {
    title: 'Modern & Responsive Design',
    description:
      'Clean layouts crafted to look credible and navigate effortlessly across mobile phones, tablets, and desktop screens.',
  },
  {
    title: 'SEO-Friendly Website Structure',
    description:
      'Semantic HTML5 headings, clean URLs, structured data, and fast-loading pages designed to help search engines understand your services.',
  },
  {
    title: 'Clear Communication',
    description:
      'Straightforward project planning, transparent milestone updates, and honest recommendations aligned with your goals and budget in PKR.',
  },
  {
    title: 'Practical Automation Solutions',
    description:
      'Automation built for real everyday bottlenecks—such as instant enquiry routing, CRM lead organization, and timely WhatsApp follow-ups.',
  },
  {
    title: 'Ongoing Support Options',
    description:
      'Dedicated website maintenance, content updates, domain assistance, and technical support options after launch.',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Understand the business, target customers, and service requirements.',
  },
  {
    step: '02',
    title: 'Planning',
    description: 'Establish the website structure, page hierarchy, and messaging.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Create a calm, credible visual experience tailored to your brand.',
  },
  {
    step: '04',
    title: 'Development',
    description: 'Build, optimize, and test responsiveness, speed, and enquiry flows.',
  },
  {
    step: '05',
    title: 'Launch',
    description: 'Connect the custom domain, configure essentials, and publish live.',
  },
];

export const portfolioConcepts: PortfolioConcept[] = [
  {
    id: 'event-planning-concept',
    title: 'Serenity Event Design & Decor',
    category: 'Event Planning',
    conceptLabel: 'Demonstration Concept',
    summary:
      'A conversion-focused showcase concept for a wedding and corporate event planning studio, featuring curated service tiers, gallery presentation, and direct WhatsApp consultation booking.',
    scope: ['Custom Website Design', 'WhatsApp Booking Flow', 'Mobile-First Gallery'],
    image: '/src/assets/images/portfolio_event_planner_1797074471618.jpg',
    webpImage: '/src/assets/images/portfolio_event_planner_1797074471618.webp',
    imageAlt:
      'Laptop displaying Serenity Event Design and Decor responsive website concept for event planners',
    accentTone: '#EDE8DE',
  },
  {
    id: 'cleaning-company-concept',
    title: 'Trusted Cleaning Co.',
    category: 'Cleaning Services',
    conceptLabel: 'Demonstration Concept',
    summary:
      'An approachable service website concept for residential and commercial cleaning teams, built around instant quote requests, service checklists, and local city visibility.',
    scope: ['Service Landing Pages', 'Enquiry Capture Form', 'Local SEO Structure'],
    image: '/src/assets/images/portfolio_cleaning_service_1797074475082.jpg',
    webpImage: '/src/assets/images/portfolio_cleaning_service_1797074475082.webp',
    imageAlt:
      'Desktop monitor and smartphone showing Trusted Cleaning Co. local service website concept',
    accentTone: '#E9ECE8',
  },
  {
    id: 'interior-design-concept',
    title: 'Archetype Interior Studio',
    category: 'Interior Design',
    conceptLabel: 'Demonstration Concept',
    summary:
      'An architectural portfolio concept designed for interior designers and renovation studios to present residential and commercial work with generous whitespace and clear project inquiry paths.',
    scope: ['Editorial Portfolio Layout', 'Responsive Tablet & Desktop UI', 'Lead Qualification Form'],
    image: '/src/assets/images/portfolio_interior_design_1797074473342.jpg',
    webpImage: '/src/assets/images/portfolio_interior_design_1797074473342.webp',
    imageAlt:
      'Laptop and tablet displaying Archetype Interior Studio website design concept for architects and interior designers',
    accentTone: '#EDE7DF',
  },
  {
    id: 'business-services-concept',
    title: 'Apex Construction & HVAC',
    category: 'Business Services',
    conceptLabel: 'Demonstration Concept',
    summary:
      'A structured corporate services website concept for construction contractors and commercial HVAC providers, pairing technical capability sections with streamlined consultation requests.',
    scope: ['Business Website Development', 'CRM Lead Routing', 'Technical SEO Foundations'],
    image: '/src/assets/images/portfolio_business_services_1797074474631.jpg',
    webpImage: '/src/assets/images/portfolio_business_services_1797074474631.webp',
    imageAlt:
      'Widescreen display showing Apex Construction and HVAC commercial services website concept',
    accentTone: '#E7E9EC',
  },
  {
    id: 'car-detailing-concept',
    title: 'Faisalabad Auto Care & Detailing',
    category: 'Business Services',
    conceptLabel: 'Demonstration Concept',
    summary:
      'A sleek service showcase concept for automotive detailing studios in Faisalabad with package comparison tables in PKR, maintenance guides, and automated WhatsApp appointment reminders.',
    scope: ['PKR Service Packages', 'WhatsApp Appointment Flow', 'Local Search Optimization'],
    image: null,
    webpImage: null,
    imageAlt: 'Typographic website concept preview for Faisalabad Auto Care and Detailing',
    accentTone: '#EAE7E1',
  },
  {
    id: 'educational-institute-concept',
    title: 'Horizon Skills & Coaching Academy',
    category: 'Business Services',
    conceptLabel: 'Demonstration Concept',
    summary:
      'A clean academic admissions website concept for local institutes and training centers featuring course outlines, campus enquiry capture, and automated admissions follow-ups.',
    scope: ['Course Directory Architecture', 'Admissions Lead Capture', 'Automated Follow-up Workflow'],
    image: null,
    webpImage: null,
    imageAlt: 'Typographic website concept preview for Horizon Skills and Coaching Academy',
    accentTone: '#E8ECE9',
  },
];

export const homeFaqs: FaqItem[] = HOME_FAQS;
