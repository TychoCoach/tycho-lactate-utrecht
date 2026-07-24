import { Section } from "./ui/Section";
import { NumberedRow, SplitSection } from "./ui/SplitSection";
import type { PageContent } from "@/content";

export function Results({ content }: { content: PageContent }) {
  const { results } = content;

  return (
    <Section id="resultaten" tone="dark" labelledBy="results-title">
      <SplitSection
        id="results-title"
        eyebrow={results.eyebrow}
        title={results.title}
        lead={results.lead}
        onDark
      >
        {results.items.map((item, index) => (
          <NumberedRow
            key={item.title}
            index={index + 1}
            title={item.title}
            body={item.body}
            onDark
            last={index === results.items.length - 1}
          />
        ))}
      </SplitSection>
    </Section>
  );
}
