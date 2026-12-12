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
  imageAlt: string;
  accentTone: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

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
    imageAlt: 'Laptop displaying Serenity Event Design website concept for event planners and decorators',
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
    imageAlt: 'Desktop monitor and smartphone showing Trusted Cleaning Co. website concept',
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
    imageAlt: 'Laptop and tablet displaying Archetype Interior Studio website concept',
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
    imageAlt: 'Widescreen display showing Apex Construction and HVAC engineering services website concept',
    accentTone: '#E7E9EC',
  },
  {
    id: 'car-detailing-concept',
    title: 'Faisalabad Auto Care & Detailing',
    category: 'Business Services',
    conceptLabel: 'Demonstration Concept',
    summary:
      'A sleek service showcase concept for automotive detailing studios with package comparison tables in PKR, maintenance guides, and automated WhatsApp appointment reminders.',
    scope: ['PKR Service Packages', 'WhatsApp Appointment Flow', 'Local Search Optimization'],
    image: null,
    imageAlt: 'Typographic concept preview for Faisalabad Auto Care & Detailing',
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
    imageAlt: 'Typographic concept preview for Horizon Skills & Coaching Academy',
    accentTone: '#E8ECE9',
  },
];

export const homeFaqs: FaqItem[] = [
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
