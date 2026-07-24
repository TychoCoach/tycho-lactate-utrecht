import { Eyebrow } from "./ui/Eyebrow";
import { Section } from "./ui/Section";
import type { PageContent } from "@/content";

export function Translate({ content }: { content: PageContent }) {
  const { translate } = content;

  return (
    <Section tone="parchment" labelledBy="translate-title">
      <div className="max-w-[720px]">
        <Eyebrow>{translate.eyebrow}</Eyebrow>
        <h2 id="translate-title" className="t-display mt-3.5 text-ink">
          {translate.title}
        </h2>
        <p className="t-body mt-5 text-body">{translate.lead}</p>
      </div>

      <ol className="mt-14 grid grid-cols-5 gap-7 max-tab:grid-cols-1 max-tab:gap-6">
        {translate.flow.map((step) => (
          <li key={step.step} className="border-t-2 border-primary pt-4.5">
            <span className="t-caption-strong text-primary">
              {step.step} · {step.label}
            </span>
            <p className="mt-2 text-[14px] leading-[1.5] tracking-[-0.224px] text-ink-muted-80">
              {step.body}
            </p>
          </li>
        ))}
      </ol>

      <p className="t-lead mt-14 max-w-[680px] text-ink">{translate.bridge}</p>

      <ul className="mt-6 grid grid-cols-2 gap-x-[72px] max-ph:grid-cols-1">
        {translate.uses.map((use, index) => {
          // Bottom hairline on the last row of each column (last two items on desktop).
          const isLastRow = index >= translate.uses.length - 2;
          return (
            <li
              key={use}
              className={`t-body border-t border-hairline py-3 text-ink-muted-80 ${
                isLastRow ? "border-b" : ""
              } max-ph:border-b-0 max-ph:last:border-b`}
            >
              {use}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
