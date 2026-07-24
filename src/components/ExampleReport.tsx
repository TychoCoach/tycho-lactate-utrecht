import { LactateReportChart } from "./charts/LactateReportChart";
import { Eyebrow } from "./ui/Eyebrow";
import { Section } from "./ui/Section";
import type { PageContent } from "@/content";

const descId = "report-chart-desc";

export function ExampleReport({ content }: { content: PageContent }) {
  const { report } = content;

  return (
    <Section id="rapport" tone="dark-2" labelledBy="report-title">
      <div className="max-w-[680px]">
        <Eyebrow onDark>{report.eyebrow}</Eyebrow>
        <h2 id="report-title" className="t-display mt-3.5 text-white">
          {report.title}
        </h2>
        <p className="t-body mt-5 text-body-muted">{report.lead}</p>
      </div>

      {/* The report "document" rests on the dark tile with the system shadow. */}
      <div className="mt-12 rounded-[18px] bg-canvas p-10 shadow-photo max-ph:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-divider-soft pb-4.5">
          <span className="t-body-strong text-ink">{report.cardTitle}</span>
          <span className="t-fine rounded-full bg-primary/8 px-3 py-1.5 font-semibold text-primary">
            {report.badge}
          </span>
        </div>

        <div className="mt-7 grid grid-cols-[1.2fr_1fr] items-start gap-12 max-tab:grid-cols-1 max-tab:gap-10">
          <div>
            <LactateReportChart content={content} descriptionId={descId} />
            <p id={descId} className="sr-only">
              {report.chartDescription}
            </p>
            <div className="mt-3.5 flex flex-wrap gap-x-5.5 gap-y-2">
              <LegendItem swatch={<span className="h-[3px] w-4.5 rounded-sm bg-primary" />}>
                {report.legend.lactate}
              </LegendItem>
              <LegendItem
                swatch={<span className="w-4.5 border-t-2 border-dashed border-ink-muted-32" />}
              >
                {report.legend.heartRate}
              </LegendItem>
              <LegendItem
                swatch={<span className="w-4.5 border-t-2 border-dashed border-ink/45" />}
              >
                {report.legend.thresholds}
              </LegendItem>
            </div>
          </div>

          <div>
            {/* Example zone table. Readable at mobile via the 84px first column. */}
            <div role="table" aria-label={report.cardTitle} className="w-full">
              <div
                role="row"
                className="grid grid-cols-[96px_1fr_1fr] gap-3 py-2 max-ph:grid-cols-[84px_1fr_1fr]"
              >
                <span role="columnheader" className="t-fine font-semibold uppercase text-ink-muted-48">
                  {report.zoneTableHead.zone}
                </span>
                <span role="columnheader" className="t-fine font-semibold uppercase text-ink-muted-48">
                  {report.zoneTableHead.power}
                </span>
                <span role="columnheader" className="t-fine font-semibold uppercase text-ink-muted-48">
                  {report.zoneTableHead.heartRate}
                </span>
              </div>
              {report.zones.map((zone, index) => (
                <div
                  key={zone.zone}
                  role="row"
                  className={`grid grid-cols-[96px_1fr_1fr] gap-3 border-t border-divider-soft py-2.5 text-[15px] tracking-[-0.224px] text-ink-muted-80 max-ph:grid-cols-[84px_1fr_1fr] max-ph:text-[14px] ${
                    index === report.zones.length - 1 ? "border-b" : ""
                  }`}
                >
                  <span role="cell" className="font-semibold text-ink">
                    {zone.zone}
                  </span>
                  <span role="cell">{zone.power}</span>
                  <span role="cell">{zone.heartRate}</span>
                </div>
              ))}
            </div>

            <p className="t-caption mt-4.5 leading-[1.6] text-ink-muted-80">
              <span className="font-semibold text-ink">{report.interpretationLabel}</span>{" "}
              {report.interpretation}
            </p>

            <ol className="mt-4 flex flex-col gap-2">
              {report.recommendations.map((rec, index) => (
                <li key={rec} className="t-caption leading-[1.5] text-ink-muted-80">
                  <span className="font-semibold text-primary">{index + 1}.</span> {rec}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}

function LegendItem({
  swatch,
  children,
}: {
  swatch: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="t-fine inline-flex items-center gap-2 text-ink-muted-48">
      {swatch}
      {children}
    </span>
  );
}
