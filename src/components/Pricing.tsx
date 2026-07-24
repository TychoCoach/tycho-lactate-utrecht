import { ButtonLink } from "./ui/Button";
import { Eyebrow } from "./ui/Eyebrow";
import { Section } from "./ui/Section";
import type { PageContent, PriceOption } from "@/content";

function Card({ option }: { option: PriceOption }) {
  const external = option.cta.href.startsWith("http");
  return (
    <div
      className={`flex flex-col rounded-[18px] bg-canvas ${
        option.featured ? "border-2 border-primary p-[31px]" : "border border-hairline p-8"
      }`}
    >
      <span
        className={`text-[12px] font-semibold uppercase tracking-[1.4px] ${
          option.featured ? "text-primary" : "text-ink-muted-48"
        }`}
      >
        {option.badge}
      </span>
      <h3 className="t-tagline mt-2.5 text-ink">{option.name}</h3>
      <span className="t-body mt-1.5 text-ink-muted-48">{option.price}</span>

      <ul className="mt-4.5 flex flex-col">
        {option.features.map((feature) => (
          <li
            key={feature}
            className="t-caption border-t border-divider-soft py-2.5 leading-[1.5] text-ink-muted-80"
          >
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        {option.featured ? (
          <ButtonLink href={option.cta.href} variant="pill-sm">
            {option.cta.label}
          </ButtonLink>
        ) : (
          <a
            href={option.cta.href}
            className="t-body text-primary"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {option.cta.label}
          </a>
        )}
      </div>
    </div>
  );
}

export function Pricing({ content }: { content: PageContent }) {
  const { pricing } = content;

  return (
    <Section id="tarieven" tone="parchment" labelledBy="pricing-title">
      <div className="max-w-[680px]">
        <Eyebrow>{pricing.eyebrow}</Eyebrow>
        <h2 id="pricing-title" className="t-display mt-3.5 text-ink">
          {pricing.title}
        </h2>
        <p className="t-body mt-5 text-ink-muted-80">{pricing.lead}</p>
      </div>

      <div className="mt-12 grid grid-cols-3 items-stretch gap-6 max-tab:grid-cols-1">
        {pricing.options.map((option) => (
          <Card key={option.name} option={option} />
        ))}
      </div>

      <p className="t-fine mt-6 text-ink-muted-48">{pricing.note}</p>
    </Section>
  );
}
