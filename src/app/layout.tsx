import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/index.css";
import { AppProviders } from "@/components/providers/app-providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MONTRA · Free Fintech Dashboard & Digital Banking Website Template",
    template: "%s · MONTRA",
  },
  description:
    "MONTRA is a free, open-source fintech dashboard and digital banking website template built with Next.js, TypeScript and Tailwind CSS. Download it, make it yours, or explore the interactive demo.",
  applicationName: "MONTRA",
  authors: [{ name: "Jawad Iftikhar", url: "https://www.jawadiftikhar.com" }],
  creator: "Jawad Iftikhar",
  publisher: "MONTRA",
  category: "finance",
  keywords: [
    "digital banking",
    "fintech",
    "money management",
    "expense tracking",
    "business banking",
    "virtual cards",
    "financial analytics",
    "budgeting",
    "payments",
    "free dashboard template",
    "free website template",
    "download dashboard",
    "open source dashboard",
    "nextjs dashboard template",
    "banking dashboard",
    "fintech website template",
    "react dashboard template",
    "free admin dashboard",
    "Next.js",
    "Tailwind CSS",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "MONTRA",
    title: "MONTRA · Free Fintech Dashboard & Banking Website Template",
    description:
      "A free, open-source fintech dashboard and banking website template. Accounts, cards, budgets, payments and financial insight in one calm workspace. Download it or try the demo.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MONTRA · Free Fintech Dashboard & Banking Website Template",
    description:
      "A free, open-source fintech dashboard and banking website template built with Next.js, TypeScript and Tailwind CSS.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F3EE" },
    { media: "(prefers-color-scheme: dark)", color: "#070B14" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem("montra-theme")||"system";var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var dark=t==="dark"||(t==="system"&&d);var r=document.documentElement;r.classList.toggle("dark",dark);r.style.colorScheme=dark?"dark":"light";}catch(e){}})();`;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "MONTRA",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "A free, open-source digital banking and fintech dashboard template for managing accounts, cards, budgets, payments and financial insight.",
  url: siteUrl,
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
  author: {
    "@type": "Person",
    name: "Jawad Iftikhar",
    url: "https://www.jawadiftikhar.com",
  },
  publisher: { "@type": "Organization", name: "MONTRA", url: siteUrl },
  sameAs: [
    "https://github.com/jawadiftikhar-dev/montra-fintech-platform",
    "https://www.jawadiftikhar.com",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
