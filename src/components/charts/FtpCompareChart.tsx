/**
 * Illustrative SVG: two lactate curves converging on the same FTP, but with a
 * different first threshold. Pure SVG (no chart library) so it scales, prints
 * and reads without extra JS. Data is fictional and labelled as such.
 *
 * Accessibility: role="img" + aria-label give the gist; the longer prose
 * description is rendered visually-hidden by the caller and referenced via
 * aria-describedby so screen-reader users get the full explanation.
 */
export function FtpCompareChart({ descriptionId }: { descriptionId: string }) {
  return (
    <svg
      viewBox="0 0 460 296"
      width="100%"
      role="img"
      aria-label="Illustratie: twee lactaatcurves met dezelfde FTP maar een verschillende eerste drempel"
      aria-describedby={descriptionId}
      className="block"
    >
      {/* axes */}
      <line x1="46" y1="16" x2="46" y2="252" stroke="rgba(15,23,42,0.18)" />
      <line x1="46" y1="252" x2="446" y2="252" stroke="rgba(15,23,42,0.18)" />
      {/* gridlines */}
      <g stroke="rgba(15,23,42,0.06)">
        <line x1="46" y1="204" x2="446" y2="204" />
        <line x1="46" y1="156" x2="446" y2="156" />
        <line x1="46" y1="108" x2="446" y2="108" />
        <line x1="46" y1="60" x2="446" y2="60" />
      </g>
      {/* threshold + FTP markers */}
      <line x1="176" y1="36" x2="176" y2="252" stroke="rgba(37,99,235,0.45)" strokeDasharray="4 4" />
      <line x1="268" y1="36" x2="268" y2="252" stroke="rgba(100,116,139,0.55)" strokeDasharray="4 4" />
      <line x1="392" y1="36" x2="392" y2="252" stroke="rgba(15,23,42,0.35)" strokeDasharray="2 5" />
      {/* curves */}
      <path
        d="M54,240 C110,234 150,224 176,210 C220,186 280,140 330,104 C360,82 380,66 392,56"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3"
      />
      <path
        d="M54,243 C130,239 210,231 268,214 C310,200 355,150 380,110 C387,96 390,74 392,62"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="3"
      />
      {/* labels */}
      <text x="150" y="28" fill="#2563eb" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
        Drempel 1 — renner A
      </text>
      <text x="242" y="270" fill="#64748b" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
        Drempel 1 — renner B
      </text>
      <text x="336" y="28" fill="#0f172a" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
        Zelfde FTP
      </text>
      <text x="58" y="60" fill="#64748b" fontSize="11" fontFamily="Inter, sans-serif">
        Lactaat ↑
      </text>
      <text x="384" y="288" fill="#64748b" fontSize="11" fontFamily="Inter, sans-serif">
        Vermogen →
      </text>
    </svg>
  );
}
