import { Avatar } from "@/components/ui/avatar";
import { testimonials } from "@/data/site-content";
import { SectionIntro } from "../section-intro";

const accentBar = {
  lime: "home-quotes__bar--lime",
  sky: "home-quotes__bar--sky",
  violet: "home-quotes__bar--violet",
} as const;

export function Testimonials() {
  const [lead, ...rest] = testimonials;

  return (
    <section className="section home-quotes">
      <div className="shell">
        <SectionIntro
          title="The details people notice."
          description="Not a rebrand story. The small moments where a money tool either respects you or wastes your time."
        />

        <div className="home-quotes__grid">
          <figure className="home-quotes__lead">
            <span aria-hidden className="home-quotes__mark">
              &ldquo;
            </span>
            <blockquote className="home-quotes__quote">
              {lead.quote}
            </blockquote>
            <figcaption className="home-quotes__byline">
              <Avatar name={lead.name} tone="accent" />
              <div>
                <p className="home-quotes__name">{lead.name}</p>
                <p className="home-quotes__role">{lead.role}</p>
              </div>
              <span
                aria-hidden
                className={`home-quotes__bar ${accentBar[lead.tone]}`}
              />
            </figcaption>
          </figure>

          <div className="home-quotes__side">
            {rest.map((item) => (
              <figure key={item.name} className="home-quotes__item">
                <blockquote className="home-quotes__item-quote">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="home-quotes__byline home-quotes__byline--sm">
                  <Avatar name={item.name} size="sm" />
                  <div>
                    <p className="home-quotes__name home-quotes__name--sm">{item.name}</p>
                    <p className="home-quotes__role home-quotes__role--sm">{item.role}</p>
                  </div>
                  <span
                    aria-hidden
                    className={`home-quotes__bar home-quotes__bar--sm ${accentBar[item.tone]}`}
                  />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
