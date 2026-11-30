import Image from "next/image";
import { FadeUp } from "../../animation";
import type { IndustryData } from "../industries-data";
import { IndustryHeading } from "./IndustryHeading";

/** Bento: benefit cards in two columns flanking a tall photo. */
export function IndustryBenefits({ data }: { data: IndustryData }) {
  const { benefits } = data;
  const half = Math.ceil(benefits.items.length / 2);
  const columns = [benefits.items.slice(0, half), benefits.items.slice(half)];

  return (
    <section
      id="benefits"
      className="scroll-mt-24 bg-[#fafafa] py-12 md:py-[clamp(56px,4.4vw,120px)]"
    >
      <div className="site-container">
        <IndustryHeading
          layout="center"
          title={benefits.title}
          intro={benefits.intro}
        />

        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-[1fr_1.27fr_1fr] 3xl:gap-6">
          <FadeUp
            delay={0.08}
            className="relative aspect-[5/4] overflow-hidden rounded-[12px] bg-[#dce7ef] md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:aspect-auto lg:min-h-[480px]"
          >
            <Image
              src={benefits.image.src}
              alt={benefits.image.alt}
              fill
              quality={95}
              sizes="(max-width: 1024px) 100vw, 36vw"
              className="object-cover"
            />
          </FadeUp>

          {columns.map((items, column) => (
            <div
              key={column}
              className={
                column === 0
                  ? "grid gap-4 md:gap-5 lg:col-start-1 lg:row-start-1 3xl:gap-6"
                  : "grid gap-4 md:gap-5 lg:col-start-3 lg:row-start-1 3xl:gap-6"
              }
            >
              {items.map((item, index) => (
                <FadeUp
                  key={item.title}
                  delay={0.05 * index}
                  className="rounded-[12px] border border-brand-blue/8 bg-[#e8f0f9] p-6 3xl:p-8"
                >
                  <h3 className="text-lg font-medium leading-[1.3] text-brand-navy md:text-[clamp(18px,1.35vw,34px)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.55] text-brand-charcoal md:text-[clamp(14px,1vw,24px)] 3xl:mt-4">
                    {item.copy}
                  </p>
                </FadeUp>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
