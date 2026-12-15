export type DeliverableItem = {
  title: string;
  description: string;
};

export type ProcessStepItem = {
  number: string;
  title: string;
  description: string;
  phase: string;
};

export type ServiceDetailData = {
  group: string;
  headline: string;
  overviewStatement: string;
  overviewBody: string;
  deliverables: DeliverableItem[];
  processIntro: string;
  processSteps: ProcessStepItem[];
  featuredSlugs: [string, string];
  details: string[];
  category: string;
  image: string;
};

export type ServicePageExtra = {
  hero: string;
  fit: string[];
  alternatives: string[];
  links: string[];
  impact: string[];
  faq: { question: string; answer: string }[];
  tools: string[];
  secondaryImage?: string;
};

export type ImpactMetric = { value: string; label: string };

export type ServiceContent = {
  title: string;
  description: string;
  items: string[];
  detail: ServiceDetailData;
  extra: ServicePageExtra;
  metrics: ImpactMetric[];
  impactTags?: string[];
};
