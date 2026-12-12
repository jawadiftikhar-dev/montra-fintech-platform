export const site = {
  name: "MONTRA",
  tagline: "Digital banking, in clearer view.",
  description:
    "MONTRA is a free, open-source fintech dashboard and digital banking website template for individuals, freelancers and teams. Accounts, cards, budgets, payments and financial insight in one calm place.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  githubRepo: "https://github.com/jawadiftikhar-dev/montra-fintech-platform",
  email: "hello@montra.pk",
  support: "support@montra.pk",
  phone: "+92 (42) 555 0142",
  address: "Office 402, Gulberg III, Lahore, Punjab 54000, Pakistan",
  hours: "Mon–Fri · 09:00–18:00 PKT",
  city: "Lahore, Pakistan",
  author: {
    name: "Jawad Iftikhar",
    url: "https://www.jawadiftikhar.com",
    email: "hello@jawadiftikhar.com",
    whatsapp: "+92 307 6987496",
    whatsappUrl: "https://wa.me/923076987496",
    projects: "https://www.jawadiftikhar.com/projects",
    contact: "https://www.jawadiftikhar.com#contact",
  },
} as const;

export const marketingNav = [
  { label: "Product", href: "/features" },
  { label: "Business", href: "/business" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
  { label: "Resources", href: "/resources" },
] as const;

export const footerNav = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Business banking", href: "/business" },
      { label: "Security", href: "/security" },
      { label: "Dashboard demo", href: "/dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/signup" },
      { label: "Reset password", href: "/forgot-password" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/security#privacy" },
      { label: "Terms", href: "/security#terms" },
      { label: "Cookies", href: "/security#cookies" },
      { label: "Licences", href: "/security#licences" },
    ],
  },
] as const;
