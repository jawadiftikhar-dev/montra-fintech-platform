import Image from "next/image";

export function StudioBand() {
  return (
    <section className="pb-14 md:pb-20">
      <div className="shell">
        <figure className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="relative">
            <Image
              src="/images/home-desk.jpg"
              alt="A calm desk workspace with a computer, keyboard and daylight"
              width={960}
              height={640}
              className="h-[18rem] w-full object-cover md:h-[26rem]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-scrim/75 via-scrim/10 to-transparent"
            />
            <figcaption className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 md:inset-x-6 md:bottom-6">
              <p className="max-w-md font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-on-scrim md:text-xl">
                Designed for the desk you actually have.
              </p>
              <span className="rounded-pill border border-on-scrim/20 bg-scrim/45 px-2.5 py-1 text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-on-scrim backdrop-blur">
                MONTRA · 2026
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
