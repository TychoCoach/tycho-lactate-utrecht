# Lactaattest Utrecht — Tycho Coaching

Een Nederlandstalige servicepagina voor een **lactaattest voor wielrenners in
Utrecht**, onder het merk Tycho Coaching. Bezoekers vragen vrijblijvend een test
aan; er is (nog) geen betaling of online boeking.

Bedoeld om later te integreren in de hoofdsite op de route
`tychocoaching.com/lactaattest-utrecht`. Voor nu een losstaande dev-repo met een
eigen Vercel-preview.

Gebouwd met **Next.js (App Router) · TypeScript · Tailwind CSS v4**, als
implementatie van de goedgekeurde Claude Design-handoff en het design-system
`Subtle-gradient-DESIGN.md`. Header, sub-nav, footer, formulier-inputs en de
FAQ-accordion volgen exact dezelfde componentpatronen als de Camps — Calpe-pagina
(zie `IMPLEMENTATION-NOTES.md` → gedeelde componenten).

---

## Snel starten

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Script | Doel |
| --- | --- |
| `npm run dev` | Lokale ontwikkelserver (hot reload) |
| `npm run build` | Productiebuild |
| `npm run start` | Productieserver draaien (na `build`) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript zonder output (`tsc --noEmit`) |
| `npm run check` | lint + typecheck + build in één keer |

De build is groen op `npm run check` (lint ✓, types ✓, build ✓) met
`npm audit` = 0 vulnerabilities.

---

## Projectstructuur

```
public/images/            Foto's (hero-testfoto, portret)
src/
  app/
    layout.tsx            <html>, metadata, Open Graph, robots, Inter-font
    page.tsx             Sectievolgorde van de pagina
    globals.css          Design-tokens (kleuren, type, radii) + basis
    robots.ts            Preview = niet indexeren (opt-in via env)
    sitemap.ts
  components/
    charts/              Twee inline-SVG grafieken (geen chart-library)
    ui/                  Herbruikbare primitives (Section, Button, SplitSection, …)
    *.tsx                Eén component per paginasectie
  content/
    types.ts             Type van een volledige paginavertaling
    nl.ts                ALLE zichtbare tekst (Nederlands)
    index.ts             getContent(locale) — entreepunt voor kopij
  lib/
    site.ts              Env-afhankelijke config (URL, form-endpoint, indexering)
```

### Waar staat de content?

**Alle** zichtbare tekst staat in [`src/content/nl.ts`](src/content/nl.ts).
Componenten bevatten geen hardgecodeerde kopij. FAQ-items, formulierlabels,
testopties, de voorbeeld-zonetabel en de verplichte medische formuleringen staan
er allemaal in.

---

## Foto's vervangen

Foto's staan in [`public/images/`](public/images) en worden als **statische
import** geladen (`next/image` met blur-placeholder). Vervangen:

1. Zet het nieuwe bestand in `public/images/` (bij voorkeur dezelfde naam en
   verhouding — zie `CONTENT-TODO.md`).
2. Staat het onder een nieuwe naam, pas dan de `import`-regel bovenaan de
   component aan (`Hero.tsx`, `AboutTycho.tsx`).

De **testlocatie** heeft een elegante placeholder (`ImageSlot`, licht) in de
Locatie-sectie — vervang die door een kaart of foto zodra het adres definitief is.

---

## Het formulier aansluiten

Het aanvraagformulier heeft twee modi, bepaald door één env-variabele:

### Standaard (geen backend) — eerlijke mailto-fallback
Zonder `NEXT_PUBLIC_REQUEST_ENDPOINT` opent het formulier een **vooringevuld
mailbericht** naar het contactadres. De bevestiging zegt expliciet dat de aanvraag
pas binnen is als de bezoeker die mail verstuurt. Er wordt **niets** opgeslagen en
de UI doet ook niet alsof. Dit is de veilige standaard voor de preview.

### Met backend — echte POST
Zet `NEXT_PUBLIC_REQUEST_ENDPOINT` op een endpoint dat JSON accepteert. Het
formulier POST't dan `application/json` en toont **alleen bij een 2xx-respons** een
echte bevestiging. Bij een fout verschijnt een foutmelding met een mailto-uitweg —
nooit een valse succesmelding.

Opties om te koppelen:

- **Formspree** — endpoint (`https://formspree.io/f/xxxx`) in de env-variabele.
- **Resend** — voeg `src/app/api/request/route.ts` toe die de body naar Resend
  stuurt en zet `NEXT_PUBLIC_REQUEST_ENDPOINT=/api/request`. Bewaar de key
  server-side (`RESEND_API_KEY`, geen `NEXT_PUBLIC_`).
- **Brevo / ConvertKit** — hun form-endpoint of een kleine serverless proxy.

Velden: naam, e-mail, telefoon, discipline, trainingsvolume, hoofddoel, FTP,
vermogensmeter, voorkeursdata, bericht, consent. Alleen **naam, e-mail en consent**
zijn verplicht. Regel een AVG-conforme verwerking en bewaartermijn, en publiceer de
privacyverklaring waar het formulier naar verwijst.

---

## Omgevingsvariabelen

Kopieer `.env.example` naar `.env.local`. **Alles is optioneel** — zonder env-bestand
bouwt en draait de site, met de mailto-fallback.

| Variabele | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical + OG-URL. Leeg op preview = Vercel-preview-URL. |
| `NEXT_PUBLIC_REQUEST_ENDPOINT` | Leeg = mailto-fallback. Gezet = echte POST. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Adres voor mailto en footer (standaard `tychocoach@gmail.com`). |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` = indexeerbaar. Standaard/preview = `false` (noindex). |

---

## Deployen naar Vercel (alleen preview)

> Wijzig **niet** tychocoaching.com, DNS of een custom domein. Raak de Calpe-repo
> en het Calpe-Vercelproject niet aan. Dit blijft een preview.

1. Push naar GitHub (branch `claude/lactate-utrecht-page`).
2. Vercel → **New Project** → importeer `TychoCoach/tycho-lactate-utrecht`.
   Framework wordt herkend als Next.js (`vercel.json` staat klaar). Geen
   env-variabelen nodig voor een eerste preview.
3. Vercel bouwt automatisch een **Preview Deployment**. Laat
   `NEXT_PUBLIC_ALLOW_INDEXING` op `false` staan (robots `Disallow: /`).

---

## Later integreren in tychocoaching.com (`/lactaattest-utrecht`)

De pagina is een op zichzelf staande route en raakt de hoofdsite niet. Opties:

- **Subpad via rewrite** — vanuit de hoofdsite `/lactaattest-utrecht` naar deze
  app proxyen (Next `rewrites` of een reverse proxy). Zet dan
  `NEXT_PUBLIC_SITE_URL=https://www.tychocoaching.com` en de canonical/OG-URL naar
  `/lactaattest-utrecht`.
- **Overnemen in de hoofd-repo** — de `content/`- en `components/`-mappen zijn
  zelfstandig; kopieer ze en hang de sectie onder de bestaande navigatie ("Testen").

Header/sub-nav/footer nemen bewust de merktypografie van Tycho Coaching over. Deze
componenten zijn identiek aan die van Camps — Calpe en kunnen op termijn worden
samengevoegd (zie `IMPLEMENTATION-NOTES.md`).

## Een Engelse versie toevoegen

1. Maak `src/content/en.ts` met een `PageContent` met dezelfde sleutels als `nl.ts`.
2. Verbreed `Locale` in `src/content/index.ts` en registreer `en`.
3. Kies de taal via een route group of toggle. Componenten lezen alle tekst al uit
   `content`. De NL/EN-schakelaar in de header is nu bewust display-only.

---

## Openstaande placeholders

Zie `CONTENT-TODO.md` voor de volledige lijst. Kort:

- **Prijzen** (3 testopties → "Prijs volgt" / "In overleg") en definitieve pakketten
- **Testadres** in Utrecht + parkeren/OV/omkleden (Locatie-sectie, footer, FAQ)
- **Kaart/foto** van de testlocatie (image-slot)
- **Definitief protocol** en **testduur** (FAQ zegt nu "ongeveer een uur")
- **Privacyverklaring & voorwaarden** (footer + consent verwijzen ernaar met "volgt")
- **Form-backend** (mailto-fallback tot een provider is gekoppeld)
- **EN-vertaling** (toggle is een stub)
