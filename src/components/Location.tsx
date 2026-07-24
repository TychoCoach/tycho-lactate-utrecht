import { ImageSlot } from "./ui/ImageSlot";
import { Section } from "./ui/Section";
import { DetailRow, SplitSection } from "./ui/SplitSection";
import type { PageContent } from "@/content";

export function Location({ content }: { content: PageContent }) {
  const { location } = content;

  return (
    <Section id="locatie" tone="parchment" labelledBy="location-title">
      <SplitSection
        id="location-title"
        eyebrow={location.eyebrow}
        title={location.title}
        lead={location.lead}
      >
        <dl className="flex flex-col">
          {location.rows.map((row, index) => (
            <DetailRow
              key={row.term}
              term={row.term}
              value={row.value}
              last={index === location.rows.length - 1}
            />
          ))}
        </dl>

        {/* Map/photo of the test location — added once the address is final. */}
        <div className="mt-8 h-80 overflow-hidden rounded-[18px] max-ph:h-70">
          <ImageSlot label={location.mapSlot.label} tone="light" className="h-full" />
        </div>
      </SplitSection>
    </Section>
  );
}
