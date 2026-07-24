import type { PageContent } from "@/content";

/**
 * Example lactate report chart: five zone bands (Z1–Z5), the lactate curve with
 * per-step markers, a dashed heart-rate line and two threshold markers. Pure
 * SVG, responsive via viewBox. All values are fictional and labelled as such.
 *
 * Zones are conveyed by label text (Z1…Z5) and position, never by colour alone;
 * the bands share a single blue at increasing opacity. A full prose description
 * is rendered visually-hidden by the caller and referenced with aria-describedby.
 */
export function LactateReportChart({
  content,
  descriptionId,
}: {
  content: PageContent;
  descriptionId: string;
}) {
  const { report } = content;
  const bands = [
    { x: 60, w: 120, o: 0.04, label: "Z1", lx: 110 },
    { x: 180, w: 120, o: 0.07, label: "Z2", lx: 232 },
    { x: 300, w: 95, o: 0.1, label: "Z3", lx: 340 },
    { x: 395, w: 75, o: 0.14, label: "Z4", lx: 424 },
    { x: 470, w: 150, o: 0.18, label: "Z5", lx: 536 },
  ];
  const points = [
    [70, 252], [150, 248], [230, 242], [300, 228],
    [370, 204], [470, 138], [540, 72], [600, 34],
  ];

  return (
    <svg
      viewBox="0 0 640 320"
      width="100%"
      role="img"
      aria-label={report.chartAriaLabel}
      aria-describedby={descriptionId}
      className="block"
    >
      {bands.map((b) => (
        <rect key={b.label} x={b.x} y="16" width={b.w} height="256" fill={`rgba(37,99,235,${b.o})`} />
      ))}
      {bands.map((b) => (
        <text
          key={`${b.label}-t`}
          x={b.lx}
          y="34"
          fill="#64748b"
          fontSize="12"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          {b.label}
        </text>
      ))}
      {/* axes */}
      <line x1="60" y1="272" x2="620" y2="272" stroke="rgba(15,23,42,0.18)" />
      <line x1="60" y1="16" x2="60" y2="272" stroke="rgba(15,23,42,0.18)" />
      {/* threshold markers */}
      <line x1="300" y1="16" x2="300" y2="272" stroke="rgba(15,23,42,0.45)" strokeDasharray="4 4" />
      <line x1="470" y1="16" x2="470" y2="272" stroke="rgba(15,23,42,0.45)" strokeDasharray="4 4" />
      {/* heart-rate (dashed) */}
      <path d="M70,238 L620,86" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 5" fill="none" />
      {/* lactate curve */}
      <path
        d="M70,252 C140,248 230,242 300,228 C360,216 430,178 470,138 C505,102 560,56 600,34"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3"
      />
      <g fill="#2563eb">
        {points.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" />
        ))}
      </g>
      <text x="238" y="300" fill="#0f172a" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
        {report.thresholdLabels.first}
      </text>
      <text x="410" y="300" fill="#0f172a" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
        {report.thresholdLabels.second}
      </text>
      <text x="530" y="316" fill="#64748b" fontSize="11" fontFamily="Inter, sans-serif">
        {report.thresholdLabels.axis}
      </text>
    </svg>
  );
}
