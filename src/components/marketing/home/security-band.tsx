import Link from "next/link";
import {
  ArrowRight,
  Database,
  Eye,
  Fingerprint,
  LockKeyhole,
} from "lucide-react";
import { trustPoints } from "@/data/site-content";

const icons = {
  lock: LockKeyhole,
  fingerprint: Fingerprint,
  eye: Eye,
  database: Database,
} as const;

export function SecurityBand() {
  return (
    <section className="section home-security">
      <div className="shell">
        <div className="home-security__band">
          <div aria-hidden className="home-security__decor">
            <div className="home-security__ring home-security__ring--outer" />
            <div className="home-security__ring home-security__ring--mid" />
            <div className="home-security__ring home-security__ring--inner" />
          </div>

          <div className="home-security__layout">
            <div className="home-security__intro">
              <p className="home-security__kicker">
                <span className="home-security__kicker-dot" aria-hidden />
                Trust &amp; security
              </p>
              <h2 className="home-security__title display-md">
                Security isn&apos;t a page in the footer.
              </h2>
              <p className="home-security__body">
                It is the reason the numbers can be trusted. MONTRA is built
                around least-privilege access, strong authentication by default,
                and a plain-language commitment to what happens to your data.
              </p>
              <Link href="/security" className="home-security__link">
                How we protect you
                <ArrowRight className="home-icon home-icon--sm" aria-hidden />
              </Link>
            </div>

            <div className="home-security__panel">
              <div className="home-security__points">
                {trustPoints.map((point) => {
                  const Icon = icons[point.icon as keyof typeof icons] ?? LockKeyhole;
                  return (
                    <div key={point.title} className="home-security__point">
                      <span className="home-security__point-icon">
                        <Icon className="home-icon home-icon--sm" aria-hidden />
                      </span>
                      <h3 className="home-security__point-title">
                        {point.title}
                      </h3>
                      <p className="home-security__point-body">
                        {point.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <ul className="home-security__list">
            {["AES-256", "TLS 1.3", "Passkeys", "Session isolation", "No data resale"].map(
              (item) => (
                <li key={item} className="home-security__list-item">{item}</li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
