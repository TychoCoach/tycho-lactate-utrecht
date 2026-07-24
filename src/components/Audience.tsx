import { Section } from "./ui/Section";
import { SplitSection } from "./ui/SplitSection";
import type { PageContent } from "@/content";

export function Audience({ content }: { content: PageContent }) {
  const { audience } = content;

  return (
    <Section tone="light" labelledBy="audience-title">
      <SplitSection
        id="audience-title"
        eyebrow={audience.eyebrow}
        title={audience.title}
        lead={audience.lead}
      >
        <ul className="flex flex-col">
          {audience.fits.map((item, index) => (
            <li
              key={item}
              className={`t-body border-t border-divider-soft py-3.5 text-ink-muted-80 ${
                index === audience.fits.length - 1 ? "border-b" : ""
              }`}
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-9 rounded-[18px] bg-canvas-parchment px-7 py-6">
          <span className="t-caption-strong text-ink">{audience.lessSuitable.title}</span>
          <p className="t-caption mt-2.5 leading-[1.6] text-ink-muted-80">
            {audience.lessSuitable.body}
          </p>
        </div>
      </SplitSection>
    </Section>
  );
}
