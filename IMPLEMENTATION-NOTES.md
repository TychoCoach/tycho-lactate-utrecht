# Implementatienotities — Lactaattest Utrecht

Technische en ontwerpbeslissingen bij de implementatie van de goedgekeurde Claude
Design-handoff. De handoff is de visuele bron van waarheid;
`Subtle-gradient-DESIGN.md` is de design-system-bron.

## Stack
Next.js 15 (App Router) · TypeScript (strict) · Tailwind CSS v4 · Inter via
`next/font` (self-hosted, gewichten 300/400/600/700). Geen chart-library, geen
state-management, geen CMS. `npm audit` = 0 vulnerabilities (overrides op
`postcss` en `sharp`).

## Belangrijkste componenten
- **Gedeelde primitives** (`src/components/ui`): `Section`/`Container` (full-bleed
  tegels, tone light/parchment/dark/dark-2/dark-3), `Button`/`ButtonLink`
  (primary / ghost / ghost-on-dark / pill-sm), `Eyebrow`, `SplitSection` +
  `NumberedRow` + `DetailRow`, `ImageSlot` (tone light/dark).
- **Chrome** (`SiteHeader`, `SubNav`, `SiteFooter`): identiek patroon aan Camps —
  Calpe; verschillen (kwalificatie "Testen", CTA "Plan je test", labels, footer)
  komen uit de content.
- **Secties**: `Hero` (licht split + testfoto), `Why` (+ FTP-grafiek), `Results`
  (donker), `HowItWorks`, `Translate` (flow + gebruik), `Audience`, `Pricing`
  (3 kaarten), `ExampleReport` (donker, wit rapport + grafiek + zonetabel),
  `Preparation`, `Location`, `AboutTycho`, `Faq`, `RequestForm`, `FinalCta`.
- **Grafieken** (`src/components/charts`): `FtpCompareChart`, `LactateReportChart`.

## Sectievolgorde & ritme
Hero (licht) → Waarom (parchment) → Wat je krijgt (donker) → Werkwijze (licht) →
Van meting naar training (parchment) → Voor wie (licht) → Testopties (parchment) →
Voorbeeldrapport (donker-2) → Voorbereiding (licht) → Locatie (parchment) →
Over Tycho (licht) → FAQ (parchment) → Aanvraag (licht) → Slot-CTA (donker+gradient)
→ Footer (parchment). Elke sectiegrens wisselt van tint — de kleurwissel ís de
scheiding, conform het design-system.

## Responsive gedrag
- Design-system-breakpoints 1068 / 833 / 640 / 419, geregistreerd als
  Tailwind-varianten `desk/tab/ph/xs` (max-variant valt op de documentatiegrens).
- ≤833px: alle 2-koloms lay-outs stapelen, nav wordt een hamburger-tray, de
  meting-naar-training-flow gaat van 5 naar 1 kolom, footer 2 kolommen.
- Hero: split → gestapeld; testfoto 600 → 460 → 380px hoog.
- Getest en visueel vergeleken op **1440 / 1024 / 390 px**. Geen horizontale
  overflow (`overflow-x-clip` op de root).

## Grafiek-implementatie
Beide grafieken zijn **handgemaakte inline-SVG** (geen library — één grafiek
rechtvaardigt geen chart-dependency). Ze schalen via `viewBox` + `width:100%`.
- **FtpCompareChart** (Waarom): twee lactaatcurves naar dezelfde FTP, andere eerste
  drempel. Illustratief; caption "geen echte data van renners".
- **LactateReportChart** (Voorbeeldrapport): zonebanden Z1–Z5 (blauw, oplopende
  opaciteit — nooit kleur alléén: elke zone heeft een tekstlabel), lactaatcurve met
  meetpunten, gestippelde hartslaglijn, twee drempelmarkeringen. Badge
  "Voorbeeldweergave — geen echte persoonsgegevens".
- Geen suggestie van valse meetprecisie; geen enkele drempelmethode als absoluut
  gepresenteerd; geen rood gebruikt (past bij "geen klinische styling").

## Toegankelijkheidsbeslissingen
- Correcte kop-hiërarchie (één `h1`, secties met `h2`, FAQ-vragen als `h3`).
- Skip-link "Naar de inhoud" als eerste tab-stop; `main` landmark.
- SVG's: `role="img"` + `aria-label` voor de kern, plus een **volledige
  prozabeschrijving** (`sr-only`, gekoppeld via `aria-describedby`) zodat
  screenreader-gebruikers de grafiek begrijpen zonder de pixels te zien.
- Zonetabel: `role="table"`/`row`/`cell`/`columnheader`; leesbaar op mobiel.
- Formulier: labels aan elk veld, `aria-invalid` + `aria-describedby` bij fouten,
  begrijpelijke Nederlandse foutmeldingen, `aria-live` statusregio, focusverplaatsing
  naar het eerste foutveld. Geen valse successtatus (zie hieronder).
- Zichtbare focus-ring (`:focus-visible`, 2px `#1d4ed8`), reduced-motion
  gerespecteerd (transitions/scroll uitgeschakeld), touch targets ≥44px.
- Zones/fouten nooit via kleur alléén (labels + tekst).

## Formulier
Client-side validatie (verplicht: naam, e-mail, consent; e-mailformaat gecheckt).
Zonder `NEXT_PUBLIC_REQUEST_ENDPOINT` opent een vooringevulde `mailto:` en meldt de
UI expliciet dat de aanvraag pas binnen is ná verzenden — er wordt niets opgeslagen
en geen succes voorgewend. Met endpoint: `POST` JSON, echte bevestiging alleen bij
2xx, anders een foutmelding met mailto-uitweg.

## Bewuste afwijkingen van de handoff
- **Hero-variant**: de handoff bevat een optionele donkere koershero (`heroStijl`).
  De **lichte testfoto-hero** is de goedgekeurde default en is als enige
  geïmplementeerd; de donkere variant is niet meegenomen (kan later als prop terug).
- **Sticky CTA-balk**: de handoff heeft een optionele frosted bottom-bar
  (`stickyCtaBalk`, default uit). Bewust **niet** geïmplementeerd om de pagina rustig
  te houden en de footer/legal-regel niet af te dekken; eenvoudig later toe te voegen.
- **Google Fonts-link** uit de handoff-`<head>` is vervangen door `next/font`
  (self-hosted Inter) — zelfde lettertype, geen externe runtime-request.
- Verder is de sectievolgorde, lay-out, kleuren, typografie en spacing 1-op-1
  aangehouden.

## Componenten die gedeeld kunnen worden met het Calpe-project
Bij een latere samenvoeging in tychocoaching.com zijn deze identiek en te delen:
`SiteHeader`, `SubNav`, `SiteFooter`, alle `ui/`-primitives (`Section`, `Button`,
`Eyebrow`, `SplitSection`/`NumberedRow`/`DetailRow`, `ImageSlot`), het
formulier-inputpatroon en de statusafhandeling, de FAQ-accordion, de
CTA-slotband, en `globals.css` (design-tokens). De content-architectuur
(`content/types.ts` + `nl.ts` + `getContent`) is in beide projecten hetzelfde
patroon. Alleen de paginaspecifieke secties en grafieken verschillen.
