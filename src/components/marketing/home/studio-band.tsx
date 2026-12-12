import Image from "next/image";
import { asset } from "@/lib/asset";

export function StudioBand() {
  return (
    <section className="home-studio">
      <div className="shell">
        <figure className="home-studio__figure">
          <div className="home-studio__media">
            <Image
              src={asset("/images/home-desk.webp")}
              alt="A calm desk workspace with a computer, keyboard and daylight"
              width={1344}
              height={768}
              className="home-studio__image"
            />
            <div aria-hidden className="home-studio__scrim" />
            <figcaption className="home-studio__caption">
              <p className="home-studio__quote">
                Designed for the desk you actually have.
              </p>
              <span className="home-studio__tag">MONTRA · 2026</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
