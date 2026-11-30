import Image from "next/image";
import { FadeUp } from "../../animation";
import { ArrowButton } from "../../home/SectionPrimitives";
import type { IndustryData } from "../industries-data";

/** Full-bleed photo hero with copy on a left-side scrim, plus an optional stats band. */
export function IndustryHero({ data }: { data: IndustryData }) {
  const { hero } = data;

  return (
    <>
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(1,18,40,.82)_0%,rgba(1,31,64,.55)_45%,rgba(1,31,64,.05)_75%)] max-md:bg-[linear-gradient(90deg,rgba(1,18,40,.85),rgba(1,31,64,.6))]"
        />

        <div className="site-container relative z-10 flex min-h-[520px] items-center py-16 md:min-h-[clamp(532px,37vw,1000px)] md:py-20">
          <FadeUp>
            <h1 className="max-w-[16em] text-[36px] font-bold leading-[1.15] text-white md:text-[clamp(44px,3.4vw,96px)] md:leading-[1.2]">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-[36em] text-sm leading-6 text-white/90 md:mt-6 md:text-[clamp(16px,1.25vw,30px)] md:leading-[1.35]">
              {hero.copy}
            </p>

            <div className="mt-8 flex flex-wrap gap-4 md:mt-9">
              <ArrowButton target={hero.primaryCta.href} className="h-[44px] px-5">
                {hero.primaryCta.label}
              </ArrowButton>
              <ArrowButton
                target={hero.secondaryCta.href}
                className="h-[44px] bg-white px-5 text-brand-navy hover:bg-[#edf6ff]"
              >
                {hero.secondaryCta.label}
              </ArrowButton>
            </div>
          </FadeUp>
        </div>
      </section>

      {hero.stats?.length ? (
        <section className="bg-[linear-gradient(74.23deg,#011F40_-1.19%,#005EAD_120.16%)] py-8 text-white md:py-[clamp(36px,2.5vw,64px)]">
          <dl className="site-container flex flex-wrap justify-center gap-x-[clamp(32px,4vw,96px)] gap-y-6">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex min-w-[9em] flex-col-reverse items-center text-center"
              >
                <dt className="text-xs leading-[1.4] text-white/90 md:text-[clamp(16px,1.1vw,26px)]">
                  {stat.label}
                </dt>
                <dd className="text-[32px] font-semibold leading-[1.15] md:text-[clamp(40px,2.8vw,72px)]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
    </>
  );
}
