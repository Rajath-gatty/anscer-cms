import Image from "next/image";
import { FadeUp } from "../../animation";
import { imagePath } from "../../home/assets";
import { ArrowButton } from "../../home/SectionPrimitives";
import type { IndustryData } from "../industries-data";

/** Closing banner: centred copy over the darkened robot line-up. */
export function IndustryCta({ data }: { data: IndustryData }) {
  const { cta } = data;

  return (
    <section className="relative flex min-h-[400px] items-center overflow-hidden bg-brand-navy py-16 text-white md:min-h-[clamp(400px,27.7vw,760px)]">
      <Image
        src={`${imagePath}industries/automotive-industry/footer-banner.jpg`}
        alt=""
        fill
        quality={95}
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[rgba(1,18,40,.82)]"
      />

      <FadeUp className="site-container relative z-10 text-center">
        <h2 className="mx-auto max-w-[22em] text-balance text-[30px] font-semibold leading-[1.2] text-white md:text-[clamp(36px,3vw,84px)] md:leading-[1.15]">
          {cta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-[44em] text-sm leading-6 text-white/90 md:mt-6 md:text-[clamp(16px,1.25vw,30px)] md:leading-[1.6]">
          {cta.copy}
        </p>
        <ArrowButton target={cta.href} className="mt-8 h-[44px] px-5">
          {cta.label}
        </ArrowButton>
      </FadeUp>
    </section>
  );
}
