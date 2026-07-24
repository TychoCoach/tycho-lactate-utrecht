import Image from "next/image";
import heroImage from "@public/images/lactaat-meting.jpg";
import { ButtonLink } from "./ui/Button";
import { Container } from "./ui/Section";
import type { PageContent } from "@/content";

/**
 * Light split hero: copy on the left, the test photograph on the right resting
 * on the surface with the system's single product-shadow. A dark peloton hero
 * variant exists in the handoff; this light/test-photo version is the approved
 * default because it shows the actual service.
 */
export function Hero({ content }: { content: PageContent }) {
  const { hero } = content;

  return (
    <section aria-labelledby="hero-title" className="bg-canvas pt-20 pb-[88px] max-tab:py-16 max-ph:py-12">
      <Container width="content" className="max-w-[1180px]">
        <div className="grid grid-cols-[1.05fr_0.9fr] items-center gap-[72px] max-tab:grid-cols-1 max-tab:gap-10">
          <div className="flex flex-col gap-[22px] max-ph:gap-4">
            <span className="text-[14px] font-semibold uppercase tracking-[2.2px] text-primary">
              {hero.eyebrow}
            </span>
            <h1 id="hero-title" className="t-hero text-ink">
              {hero.title}
            </h1>
            <p className="t-lead max-w-[520px] text-ink-muted-80">{hero.lead}</p>

            <div className="mt-1.5 flex flex-wrap items-center gap-3.5">
              <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="ghost">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>

            <ul className="mt-4.5 flex flex-wrap gap-x-7 gap-y-3 border-t border-divider-soft pt-5.5">
              {hero.trust.map((item) => (
                <li
                  key={item}
                  className="t-caption inline-flex items-center gap-2.5 text-ink-muted-80"
                >
                  <span className="size-[5px] shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <figure className="m-0">
            <Image
              src={heroImage}
              alt={hero.imageAlt}
              priority
              sizes="(max-width: 833px) 100vw, 520px"
              placeholder="blur"
              className="h-[600px] w-full rounded-[18px] object-cover object-[50%_28%] shadow-photo max-tab:h-[460px] max-ph:h-[380px]"
            />
            <figcaption className="t-caption mt-3.5 text-ink-muted-48">
              {hero.imageCaption}
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
