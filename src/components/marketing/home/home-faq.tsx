import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { homeFaqs } from "@/data/site-content";

export function HomeFaq() {
  return (
    <section className="section home-faq">
      <div className="shell">
        <div className="home-faq__grid">
          <div className="home-faq__aside">
            <div className="home-faq__sticky">
              <h2 className="home-faq__title display-md">
                Questions,
                <br />
                answered.
              </h2>
              <p className="home-faq__body">
                The honest version, including what this product is and is not
                yet.
              </p>
              <Link href="/contact" className="home-faq__link">
                <span className="home-link">Ask us something else</span>
                <ArrowUpRight className="home-icon home-icon--sm" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="home-faq__accordion">
            <Accordion items={homeFaqs} defaultOpen="home-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
