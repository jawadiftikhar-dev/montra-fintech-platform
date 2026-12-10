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
    <section className="contact-page">
      <div aria-hidden className="contact-page__decor">
        <div className="contact-page__grid" />
        <div className="contact-page__glow" />
      </div>

      <div className="shell">
        <div className="contact-hero__eyebrow label">
          <span className="contact-hero__dot" aria-hidden />
          Contact
        </div>
        <div className="contact-hero__head">
          <h1 className="contact-hero__title display-lg">
            Talk to a human.
          </h1>
          <p className="contact-hero__lede">
            No chatbot maze. Tell us what you need and it reaches the person
            closest to it.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-aside">
            <div className="contact-channels">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="contact-channel"
                >
                  <channel.icon className="contact-channel__icon" aria-hidden />
                  <span className="contact-channel__body">
                    <span className="contact-channel__label">
                      {channel.label}
                    </span>
                    <span className="contact-channel__value">
                      {channel.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <div className="contact-facts">
              <div className="contact-fact">
                <MapPin className="contact-fact__icon" aria-hidden />
                <div>
                  <p className="contact-fact__label">Studio</p>
                  <p className="contact-fact__value">{site.address}</p>
                </div>
              </div>
              <div className="contact-fact">
                <Clock3 className="contact-fact__icon" aria-hidden />
                <div>
                  <p className="contact-fact__label">Hours</p>
                  <p className="contact-fact__value">{site.hours}</p>
                </div>
              </div>
            </div>

            <div className="contact-security">
              <p className="contact-security__title">Found a security issue?</p>
              <p className="contact-security__text">
                Please email{" "}
                <a
                  href="mailto:security@montra.finance"
                  className="contact-security__link"
                >
                  security@montra.finance
                </a>{" "}
                rather than using this form. We acknowledge reports within two
                business days.
              </p>
            </div>
          </div>

          <div className="contact-form-side">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
