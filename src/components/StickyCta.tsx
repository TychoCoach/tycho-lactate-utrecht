"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "./ui/Button";
import { Container } from "./ui/Section";
import type { PageContent } from "@/content";

/**
 * Frosted sticky bottom CTA bar (the handoff's optional `stickyCtaBalk`).
 *
 * Tasteful visibility rather than always-on: it appears once the hero has
 * scrolled away, and hides again while the request form or the footer is in
 * view (no point repeating "Plan je test" on top of the form, and it must not
 * cover the footer's legal line). When hidden it's fully removed from the tab
 * order via `inert`. Reduced-motion users get no transition (globals.css).
 */
export function StickyCta({ content }: { content: PageContent }) {
  const { stickyBar } = content;
  const [pastHero, setPastHero] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('section[aria-labelledby="hero-title"]');
    const hideZones = document.querySelectorAll("#aanvraag, footer");

    const heroObserver = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: "-40px 0px 0px 0px" },
    );
    if (hero) heroObserver.observe(hero);

    // nearEnd is true whenever the form OR the footer is on screen.
    const visibleZones = new Set<Element>();
    const endObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleZones.add(entry.target);
        else visibleZones.delete(entry.target);
      }
      setNearEnd(visibleZones.size > 0);
    });
    hideZones.forEach((zone) => endObserver.observe(zone));

    return () => {
      heroObserver.disconnect();
      endObserver.disconnect();
    };
  }, []);

  const visible = pastHero && !nearEnd;

  return (
    <div
      aria-label={stickyBar.regionLabel}
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-80 border-t border-ink/8 bg-canvas-parchment/85 backdrop-blur-[20px] backdrop-saturate-180 transition-[opacity,transform] duration-200 ease-out ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <Container className="flex h-14 items-center justify-between gap-4 py-2.5">
        <span className="t-caption text-ink max-ph:truncate">
          <span className="font-semibold">{stickyBar.label}</span>
          <span className="text-ink-muted-48"> · {stickyBar.note}</span>
        </span>
        <ButtonLink href={stickyBar.cta.href} variant="pill-sm">
          {stickyBar.cta.label}
        </ButtonLink>
      </Container>
    </div>
  );
}
