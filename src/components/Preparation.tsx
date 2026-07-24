import { Eyebrow } from "./ui/Eyebrow";
import { Section } from "./ui/Section";
import type { PageContent } from "@/content";

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="t-tagline text-ink">{title}</h3>
      <ul className="mt-3.5 flex flex-col">
        {items.map((item, index) => (
          <li
            key={item}
            className={`t-body border-t border-divider-soft py-3 text-ink-muted-80 ${
              index === items.length - 1 ? "border-b" : ""
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Preparation({ content }: { content: PageContent }) {
  const { prep } = content;

  return (
    <Section tone="light" labelledBy="prep-title">
      <div className="max-w-[680px]">
        <Eyebrow>{prep.eyebrow}</Eyebrow>
        <h2 id="prep-title" className="t-display mt-3.5 text-ink">
          {prep.title}
        </h2>
        <p className="t-body mt-5 text-ink-muted-80">{prep.lead}</p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-[72px] max-tab:grid-cols-1 max-tab:gap-10">
        <List title={prep.before.title} items={prep.before.items} />
        <List title={prep.bring.title} items={prep.bring.items} />
      </div>

      <p className="t-caption mt-8 max-w-[680px] text-ink-muted-48">{prep.note}</p>
    </Section>
  );
}
