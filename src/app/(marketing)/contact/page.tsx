import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/marketing/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the MONTRA team about personal banking, business accounts, security or anything else. A real person replies within one business day.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: Mail, label: "General", value: site.email, href: `mailto:${site.email}` },
  { icon: ShieldCheck, label: "Support", value: site.support, href: `mailto:${site.support}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pt-40 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="ledger-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)]" />
        <div className="absolute -left-32 top-20 h-[24rem] w-[24rem] rounded-full bg-accent/[0.07] blur-[100px]" />
      </div>

      <div className="shell">
        <div className="flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          Contact
        </div>
        <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
          <h1 className="text-display-lg md:col-span-7 md:text-display-xl">
            Talk to a human.
          </h1>
          <p className="text-[0.9375rem] leading-relaxed text-muted md:col-span-4 md:col-start-9 md:pb-2">
            No chatbot maze. Tell us what you need and it reaches the person
            closest to it.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="border-t border-line">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="group flex items-start gap-3.5 border-b border-line py-5 transition-colors hover:bg-raised/30"
                >
                  <channel.icon className="mt-0.5 h-4 w-4 text-muted" aria-hidden />
                  <span className="flex-1">
                    <span className="block text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                      {channel.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-ink">
                      {channel.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
                <div>
                  <p className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">Studio</p>
                  <p className="mt-0.5 text-[0.8125rem] leading-relaxed">{site.address}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
                <div>
                  <p className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">Hours</p>
                  <p className="mt-0.5 text-[0.8125rem] leading-relaxed">{site.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-lg border border-line bg-surface p-4">
              <p className="text-[0.6875rem] font-semibold">Found a security issue?</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Please email{" "}
                <a
                  href="mailto:security@montra.finance"
                  className="text-ink underline decoration-accent underline-offset-4"
                >
                  security@montra.finance
                </a>{" "}
                rather than using this form. We acknowledge reports within two
                business days.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
