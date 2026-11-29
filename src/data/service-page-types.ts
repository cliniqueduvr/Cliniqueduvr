import type { FAQItem } from '../lib/seo';

export interface WhyChoosePoint {
  title: string;
  text: string;
}

export interface ServiceProofStat {
  value: string;
  label: string;
}

export interface ServiceCaseStudy {
  title: string;
  text: string;
  meta?: string;
  href?: string;
}

interface ServiceOffering extends WhyChoosePoint {
  icon: string;
}

export interface ServicePage {
  slug: string;
  alternateSlug: string;
  title: string;
  h1: string;
  navLabel: string;
  icon: string;
  serviceType: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  opening: string;
  lead: string;
  intro: string;
  heroPromise?: string;
  localServiceFocus?: string;
  contact?: {
    title: string;
    copy: string;
    label: string;
  };
  offerings?: {
    title: string;
    featured: ServiceOffering;
    items: ServiceOffering[];
  };
  detailIntro: string;
  highlights: string[];
  proofTitle?: string;
  proofIntro?: string;
  proofStats?: ServiceProofStat[];
  proofPoints?: WhyChoosePoint[];
  caseStudiesTitle?: string;
  caseStudiesIntro?: string;
  caseStudies?: ServiceCaseStudy[];
  includedTitle: string;
  included: string[];
  situationsTitle: string;
  situations: string[];
  processIntro: string;
  process: string[];
  whyChooseTitle: string;
  whyChooseIntro: string;
  whyChoose: WhyChoosePoint[];
  faqTitle: string;
  faqs: FAQItem[];
}
