import Image from "next/image";
import { FadeUp } from "../../components/animation";
import { materialFlowImage, robotTypes } from "../_data/manufacturing-data";

export function MaterialFlowSection() {
  return (
    <section
      id="explore"
      className="scroll-mt-32 bg-[#fafafa] py-12 md:py-16 3xl:py-20 4xl:py-28"
    >
      <div className="site-container">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <FadeUp>
            <h2 className="text-[28px] font-bold leading-tight text-[#011f40] md:text-[clamp(40px,2.4vw,80px)]">
              Manufacturing Automation Solutions Built Around Your Production Flow
            </h2>
          </FadeUp>
          <FadeUp delay={0.08}>
            <p className="text-sm leading-6 text-brand-charcoal md:text-[clamp(16px,0.8vw,30px)] md:leading-[170%] 3xl:text-[clamp(20px,0.9vw,28px)]">
              Manufacturing automation with AMRs uses autonomous mobile robots
              to move components, materials and work-in-progress between
              storage, assembly, machining, inspection and production lines.{" "}
              <strong className="font-semibold text-[#011f40]">
                Built for plant managers, production and manufacturing leaders
              </strong>
              , it automates repetitive intrafactory movement and keeps
              materials flowing where and when they are needed.
            </p>
          </FadeUp>
        </div>

        <div className="mt-8 grid items-center gap-8 md:mt-10 lg:grid-cols-2 lg:gap-16">
          <FadeUp>
            <div className="relative aspect-[575/375] overflow-hidden rounded-[10px] bg-[#dce7ef]">
              <Image
                src={materialFlowImage}
                alt="ANSCER AR 250 and PSR 2000 robots moving materials across a manufacturing floor"
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeUp>

          <div>
            <ul className="grid gap-4 sm:grid-cols-3 3xl:gap-6">
              {robotTypes.map((robot, index) => (
                <li key={robot.title}>
                  <FadeUp
                    delay={index * 0.1}
                    className="h-full rounded-[10px] bg-[#edf1f5] p-5 3xl:p-7"
                  >
                    <h3 className="text-lg font-semibold text-[#011f40] md:text-[clamp(18px,0.95vw,32px)]">
                      {robot.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-[1.55] text-brand-charcoal md:text-[clamp(13px,0.7vw,22px)]">
                      {robot.copy}
                    </p>
                  </FadeUp>
                </li>
              ))}
            </ul>

            <FadeUp delay={0.2}>
              <p className="mt-8 text-sm leading-6 text-brand-charcoal md:text-[clamp(16px,0.8vw,30px)] md:leading-[170%] 3xl:mt-10 3xl:text-[clamp(20px,0.9vw,28px)]">
                Rather than treating manufacturing automation as a
                one-size-fits-all system, ANSCER&apos;s approach starts by
                understanding the production workflow, material requirements
                and shop-floor processes. The appropriate robotic solution is
                then configured to support each manufacturing operation.
              </p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
