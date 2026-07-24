/**
 * Shape of a full page translation.
 *
 * Adding English later = add `src/content/en.ts` exporting a `PageContent`
 * with the same keys, then select it in `src/content/index.ts`. No component
 * needs to change: every visible string on the page comes from here.
 */

export interface CtaLink {
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NumberedItem {
  title: string;
  body: string;
}

export interface DetailRow {
  term: string;
  value: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface PriceOption {
  badge: string;
  name: string;
  price: string;
  features: string[];
  cta: CtaLink;
  featured?: boolean;
}

export interface ZoneRow {
  zone: string;
  power: string;
  heartRate: string;
}

export interface PageContent {
  locale: string;
  meta: {
    title: string;
    description: string;
    ogAlt: string;
  };
  header: {
    brandName: string;
    brandAccent: string;
    brandSuffix: string;
    homeHref: string;
    contactLabel: string;
    ctaLabel: string;
    localeToggle: { active: string; inactive: string; inactiveTitle: string };
  };
  subnav: {
    label: string;
    links: NavLink[];
    ctaLabel: string;
    menuLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
    trust: string[];
    imageAlt: string;
    imageCaption: string;
  };
  why: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    chart: {
      title: string;
      ariaLabel: string;
      caption: string;
      /** Screen-reader description of the illustrative comparison. */
      description: string;
    };
  };
  results: {
    eyebrow: string;
    title: string;
    lead: string;
    items: NumberedItem[];
  };
  how: {
    eyebrow: string;
    title: string;
    lead: string;
    disclaimer: string;
    steps: NumberedItem[];
    inlineCta: CtaLink;
  };
  translate: {
    eyebrow: string;
    title: string;
    lead: string;
    flow: { step: string; label: string; body: string }[];
    bridge: string;
    uses: string[];
  };
  audience: {
    eyebrow: string;
    title: string;
    lead: string;
    fits: string[];
    lessSuitable: { title: string; body: string };
  };
  pricing: {
    eyebrow: string;
    title: string;
    lead: string;
    options: PriceOption[];
    note: string;
  };
  report: {
    eyebrow: string;
    title: string;
    lead: string;
    badge: string;
    cardTitle: string;
    chartAriaLabel: string;
    chartDescription: string;
    legend: { lactate: string; heartRate: string; thresholds: string };
    thresholdLabels: { first: string; second: string; axis: string };
    zoneTableHead: { zone: string; power: string; heartRate: string };
    zones: ZoneRow[];
    interpretationLabel: string;
    interpretation: string;
    recommendations: string[];
  };
  prep: {
    eyebrow: string;
    title: string;
    lead: string;
    before: { title: string; items: string[] };
    bring: { title: string; items: string[] };
    note: string;
  };
  location: {
    eyebrow: string;
    title: string;
    lead: string;
    rows: DetailRow[];
    mapSlot: { label: string };
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    freelanceNote: { before: string; linkLabel: string; href: string; after: string };
    portraitAlt: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Faq[];
  };
  form: {
    eyebrow: string;
    title: string;
    lead: string;
    fields: {
      name: { label: string };
      email: { label: string };
      phone: { label: string; optional: string };
      discipline: { label: string; placeholder: string; options: string[] };
      volume: { label: string; placeholder: string };
      goal: { label: string; placeholder: string };
      ftp: { label: string; optional: string; placeholder: string };
      meter: { label: string; placeholder: string; options: string[] };
      preference: { label: string; placeholder: string };
      message: { label: string; optional: string; placeholder: string };
      consent: { label: string };
    };
    submitLabel: string;
    submittingLabel: string;
    finePrint: string;
    privacyNotice: string;
    errors: {
      name: string;
      email: string;
      emailFormat: string;
      consent: string;
      network: string;
    };
    mailtoConfirmation: string;
    postConfirmation: string;
  };
  finalCta: {
    title: string;
    lead: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
  };
  stickyBar: {
    label: string;
    note: string;
    cta: CtaLink;
    regionLabel: string;
  };
  footer: {
    tagline: string;
    person: string;
    disclaimer: string;
    columns: { heading: string; links: NavLink[] }[];
    contact: {
      heading: string;
      location: string;
      email: string;
      phone: string;
      phoneHref: string;
      kvk: string;
    };
    copyrightSuffix: string;
    legalPlaceholders: string[];
  };
}
