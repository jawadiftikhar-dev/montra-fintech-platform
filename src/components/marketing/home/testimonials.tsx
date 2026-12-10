import { Avatar } from "@/components/ui/avatar";
import { testimonials } from "@/data/site-content";
import { SectionIntro } from "../section-intro";

const accentBar = {
  lime: "bg-chart1",
  sky: "bg-chart3",
  violet: "bg-chart5",
} as const;

export function Testimonials() {
  const [lead, ...rest] = testimonials;

  return (
    <section className="section border-t border-line bg-surface/40">
      <div className="shell">
        <SectionIntro
          title="The details people notice."
          description="Not a rebrand story. The small moments where a money tool either respects you or wastes your time."
        />

        <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-12">
          <figure className="relative flex flex-col justify-between overflow-hidden rounded-lg border border-line bg-surface p-7 md:col-span-7 md:p-9">
            <span
              aria-hidden
              className="absolute right-7 top-4 font-display text-[7rem] leading-none text-accent/20"
            >
              &ldquo;
            </span>
            <blockquote className="relative max-w-xl font-display text-xl font-medium leading-[1.35] tracking-[-0.02em] text-ink md:text-[1.6rem]">
              {lead.quote}
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-3">
              <Avatar name={lead.name} tone="accent" />
              <div>
                <p className="text-sm font-semibold">{lead.name}</p>
                <p className="text-xs text-muted">{lead.role}</p>
              </div>
              <span
                aria-hidden
                className={`ml-auto h-8 w-1 rounded-full ${accentBar[lead.tone]}`}
              />
            </figcaption>
          </figure>

          <div className="grid gap-3 md:col-span-5">
            {rest.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6"
              >
                <blockquote className="text-[0.9375rem] leading-relaxed text-ink/85">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar name={item.name} size="sm" />
                  <div>
                    <p className="text-[0.8125rem] font-semibold">{item.name}</p>
                    <p className="text-[0.6875rem] text-muted">{item.role}</p>
                  </div>
                  <span
                    aria-hidden
                    className={`ml-auto h-5 w-1 rounded-full ${accentBar[item.tone]}`}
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
