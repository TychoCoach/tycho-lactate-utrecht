import { FtpCompareChart } from "./charts/FtpCompareChart";
import { Eyebrow } from "./ui/Eyebrow";
import { Section } from "./ui/Section";
import type { PageContent } from "@/content";

const descId = "why-chart-desc";

export function Why({ content }: { content: PageContent }) {
  const { why } = content;

  return (
    <Section id="waarom" tone="parchment" labelledBy="why-title">
      <div className="grid grid-cols-[1fr_520px] items-center gap-[72px] max-desk:gap-12 max-tab:grid-cols-1 max-tab:gap-10">
        <div>
          <Eyebrow>{why.eyebrow}</Eyebrow>
          <h2 id="why-title" className="t-display mt-3.5 text-ink">
            {why.title}
          </h2>
          {why.paragraphs.map((p, i) => (
            <p
              key={p.slice(0, 24)}
              className={`t-body ${i === 0 ? "mt-5 text-body" : "mt-4 text-ink-muted-80"}`}
            >
              {p}
            </p>
          ))}
        </div>

        <figure className="m-0">
          <div className="rounded-[18px] border border-hairline bg-canvas p-7">
            <span className="t-caption-strong text-ink">{why.chart.title}</span>
            <div className="mt-3">
              <FtpCompareChart descriptionId={descId} />
            </div>
            <p id={descId} className="sr-only">
              {why.chart.description}
            </p>
          </div>
          <figcaption className="t-fine mt-3 text-ink-muted-48">{why.chart.caption}</figcaption>
        </figure>
      </div>
    </Section>
  );
}
