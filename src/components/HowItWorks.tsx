import { Section } from "./ui/Section";
import { NumberedRow, SplitSection } from "./ui/SplitSection";
import type { PageContent } from "@/content";

export function HowItWorks({ content }: { content: PageContent }) {
  const { how } = content;

  return (
    <Section id="werkwijze" tone="light" labelledBy="how-title">
      <SplitSection
        id="how-title"
        eyebrow={how.eyebrow}
        title={how.title}
        lead={how.lead}
        railFootnote={how.disclaimer}
      >
        {how.steps.map((step, index) => (
          <NumberedRow
            key={step.title}
            index={index + 1}
            title={step.title}
            body={step.body}
            last={index === how.steps.length - 1}
          />
        ))}
        <a href={how.inlineCta.href} className="t-body mt-6 text-primary">
          {how.inlineCta.label}
        </a>
      </SplitSection>
    </Section>
  );
}
