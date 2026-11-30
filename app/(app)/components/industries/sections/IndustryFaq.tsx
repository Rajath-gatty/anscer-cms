import { FadeUp } from "../../animation";
import { WarehouseAccordion } from "../../warehouse-solutions/WarehouseAccordion";
import type { IndustryData, IndustryFaqAnswer } from "../industries-data";

function FaqAnswer({ answer }: { answer: IndustryFaqAnswer }) {
  if (typeof answer === "string") return answer;

  return answer.map((block, index) =>
    typeof block === "string" ? (
      <p key={index}>{block}</p>
    ) : (
      <ul key={index} className="list-disc pl-5 font-inter">
        {block.list.map(({ term, detail }) => (
          <li key={term}>
            <strong className="font-semibold text-brand-navy">{term}</strong>{" "}
            — {detail}
          </li>
        ))}
      </ul>
    ),
  );
}

export function IndustryFaq({ data }: { data: IndustryData }) {
  const { faq } = data;
  const items = faq.items.map(({ question, answer }) => ({
    title: question,
    copy:
      typeof answer === "string" ? answer : <FaqAnswer answer={answer} />,
  }));

  return (
    <section
      id="faqs"
      className="scroll-mt-24 bg-[#fafafa] py-12 md:py-[clamp(56px,4.4vw,120px)]"
    >
      <div className="site-container">
        <div className="mx-auto max-w-[1080px] 3xl:max-w-[1400px]">
          <FadeUp>
            <h2 className="text-center text-[28px] font-bold leading-[1.2] text-brand-navy md:text-[clamp(32px,2.5vw,72px)]">
              {faq.title}
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="mt-6 md:mt-10">
            <WarehouseAccordion
              items={items}
              idPrefix={`${data.slug}-faq`}
              defaultIndex={null}
              icon="plus-minus"
              className="gap-2 3xl:gap-3"
              cardClassName="rounded-[8px] border border-brand-navy/6 bg-white"
              titleClassName="font-medium text-brand-navy md:text-[clamp(16px,1.25vw,30px)]"
              copyClassName="md:text-[clamp(15px,1.1vw,26px)]"
            />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
