export type ResourceType = "Guide" | "Template" | "Webinar" | "Report";

export type Resource = {
  slug: string;
  title: string;
  description: string;
  type: ResourceType;
  category: string;
  readTime: string;
  accent: "lime" | "sky" | "violet" | "sand" | "mint" | "clay";
  featured?: boolean;
};

export const resources: Resource[] = [
  {
    slug: "cashflow-primer",
    title: "The cashflow primer for small teams",
    description:
      "A plain-language guide to opening balance, money in, money out, and the mismatch hiding in your month.",
    type: "Guide",
    category: "Business",
    readTime: "12 min read",
    accent: "lime",
    featured: true,
  },
  {
    slug: "monthly-money-template",
    title: "The monthly money review template",
    description:
      "A five-tab spreadsheet for salary earners: fixed costs, variable spend, savings, debt and one honest note.",
    type: "Template",
    category: "Budgeting",
    readTime: "Spreadsheet",
    accent: "sky",
  },
  {
    slug: "subscription-audit-kit",
    title: "Subscription audit kit",
    description:
      "A checklist and cancel-email templates for the seven-minute quarterly audit from our blog.",
    type: "Template",
    category: "Spending",
    readTime: "7 min",
    accent: "violet",
  },
  {
    slug: "freelance-runway-workshop",
    title: "Building a runway when income is lumpy",
    description:
      "A recorded workshop with Maya Chen on floors, tax reserves and slow-month funds for freelancers.",
    type: "Webinar",
    category: "Freelance",
    readTime: "48 min watch",
    accent: "sand",
  },
  {
    slug: "team-card-policy",
    title: "A sane company card policy",
    description:
      "Who gets a card, what the limits should be, and how to write approvals people do not resent.",
    type: "Guide",
    category: "Business",
    readTime: "9 min read",
    accent: "mint",
  },
  {
    slug: "security-basics-checklist",
    title: "Personal finance security checklist",
    description:
      "Passkeys, device hygiene, virtual cards and what to do in the first hour after a suspected breach.",
    type: "Guide",
    category: "Security",
    readTime: "8 min read",
    accent: "clay",
  },
  {
    slug: "savings-rate-report",
    title: "The quiet savings rate report",
    description:
      "What our sample budgets suggest about the gap between planned and actual saving, and where it widens.",
    type: "Report",
    category: "Budgeting",
    readTime: "16 min read",
    accent: "lime",
  },
  {
    slug: "design-finances-talk",
    title: "Designing money tools people keep",
    description:
      "A conversation with our product team about reducing dashboards, not adding them.",
    type: "Webinar",
    category: "Product",
    readTime: "36 min watch",
    accent: "sky",
  },
];

export const resourceCategories = [
  "All",
  ...Array.from(new Set(resources.map((resource) => resource.category))),
];

export const resourceTypes: ("All" | ResourceType)[] = [
  "All",
  "Guide",
  "Template",
  "Webinar",
  "Report",
];
