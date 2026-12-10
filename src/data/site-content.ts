export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  tone: "lime" | "sky" | "violet";
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "It's the first dashboard where I know what's actually left before I spend it. The pending charges alone changed how I use my card.",
    name: "Maya Chen",
    role: "Founder, Fieldnote Studio",
    tone: "lime",
  },
  {
    quote:
      "We moved the whole studio to the business plan. Receipts and approvals stopped living in a Slack thread, and the cards finally have real limits.",
    name: "Daniel Okafor",
    role: "Operations lead, Halcyon Studio",
    tone: "sky",
  },
  {
    quote:
      "The weekly digest caught a duplicate subscription I had been paying for eleven months. It paid for itself at that exact moment.",
    name: "Priya Raman",
    role: "Independent designer",
    tone: "violet",
  },
];

export type Faq = { id: string; question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    id: "home-1",
    question: "Is MONTRA a bank?",
    answer:
      "MONTRA is a financial management platform. Accounts, cards and payments in this demo are simulated; a production deployment would connect to regulated banking partners and payment providers. We never claim otherwise inside the product.",
  },
  {
    id: "home-2",
    question: "Can I use it for both personal and business money?",
    answer:
      "Yes. Personal and business accounts live side by side but never share balances, categories or reports. Business adds team roles, corporate cards and approval workflows on top.",
  },
  {
    id: "home-3",
    question: "What happens to my data if I leave?",
    answer:
      "You can export every account, transaction and note as CSV or OFX at any time. Deleting your workspace removes the data from active systems immediately and from backups within 30 days.",
  },
  {
    id: "home-4",
    question: "Do you sell data or show ads?",
    answer:
      "No. MONTRA makes money from subscriptions, not from advertising or data resale. Your financial activity is never used to train third-party models or sold to brokers.",
  },
  {
    id: "home-5",
    question: "How long does setup take?",
    answer:
      "Most people are looking at a real dashboard in under five minutes: create a workspace, add accounts, set your pay cycle. Everything else is optional and can wait.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    id: "price-1",
    question: "What counts as a billing seat?",
    answer:
      "Each person who can sign in to a workspace is a seat. View-only guests, like an accountant reviewing exports, are free on Business.",
  },
  {
    id: "price-2",
    question: "Can I change plans later?",
    answer:
      "Yes. Upgrades apply immediately and are prorated. Downgrades take effect at the end of your billing period so you keep what you paid for.",
  },
  {
    id: "price-3",
    question: "Is there a discount for paying yearly?",
    answer:
      "Yearly billing saves roughly 25% on Pro and Business. The toggle above shows both prices before you decide.",
  },
  {
    id: "price-4",
    question: "What is the refund policy?",
    answer:
      "Yearly plans can be refunded in full within 14 days. Monthly plans can be cancelled at any time and stay active until the period ends.",
  },
  {
    id: "price-5",
    question: "Do you offer student or nonprofit pricing?",
    answer:
      "We offer 50% off Pro for verified students and registered nonprofits. Contact us with a little documentation and we'll set it up.",
  },
];

export const securityFaqs: Faq[] = [
  {
    id: "sec-1",
    question: "Can MONTRA move money without me?",
    answer:
      "No. Every outbound transfer requires an explicit confirmation, and high-value or new-recipient transfers can require a second factor. Cards carry their own limits.",
  },
  {
    id: "sec-2",
    question: "What happens if my device is lost?",
    answer:
      "Revoke it from Settings → Security in a couple of clicks, then change your password. Sessions elsewhere stay isolated; a lost device never exposes your full account history.",
  },
  {
    id: "sec-3",
    question: "Do you support passkeys?",
    answer:
      "Yes. Passkeys are the recommended sign-in method, with password + TOTP as a fallback. SMS is never required and never the only factor.",
  },
  {
    id: "sec-4",
    question: "How will you tell me about a breach?",
    answer:
      "We notify affected users by email and in-app within 72 hours of confirming one, with plain-language details and next steps. We do not wait for a legal minimum.",
  },
];

export const trustPoints = [
  {
    title: "Encryption in transit and at rest",
    body: "TLS 1.3 everywhere, AES-256 at rest, and field-level encryption for sensitive identifiers.",
    icon: "lock",
  },
  {
    title: "Multi-factor by default",
    body: "Passkeys, TOTP and device-bound sessions. No SMS-only fallback, ever.",
    icon: "fingerprint",
  },
  {
    title: "Least-privilege access",
    body: "Internal access is scoped, logged and reviewed. Support cannot see your full card number.",
    icon: "eye",
  },
  {
    title: "You own your data",
    body: "Export or delete everything at any time. No advertising, no data resale, no model training.",
    icon: "database",
  },
];
