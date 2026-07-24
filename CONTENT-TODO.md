# Content-TODO — Lactaattest Utrecht

Wat nog bevestigd of aangeleverd moet worden vóór een publieke lancering. Niets
hiervan is verzonnen op de pagina; alles staat nu als professionele "volgt"-tekst.
Alle kopij staat centraal in [`src/content/nl.ts`](src/content/nl.ts).

## Prijs & pakketten
- [ ] Definitieve **prijs** per testoptie (nu "Prijs volgt" / "In overleg").
- [ ] Definitieve **pakketnamen en -inhoud** (nu voorlopig, met disclaimer).
      → `content.pricing.options`

## Locatie in Utrecht
- [ ] Exact **testadres** (nu "Volgt — testlocatie in of rond Utrecht").
- [ ] **Parkeren** (nu "Details volgen bij het adres").
- [ ] **OV & fiets**-bereikbaarheid.
- [ ] **Omkleedmogelijkheden**.
- [ ] **Beschikbaarheid** / boekbare momenten.
- [ ] **Kaart of foto** van de locatie (nu een nette image-slot placeholder).
      → `content.location`, footer-contact, FAQ "Waar in Utrecht"

## Testprotocol
- [ ] Definitief **protocol**: trapduur, vermogensstappen, opwarming.
- [ ] **Testduur** (FAQ zegt nu "ongeveer een uur" — bevestigen of aanpassen).
- [ ] **Uitrusting**: ergometer/merk, of eigen fiets + trainer (nu bewust algemeen).
- [ ] Of/hoe **maximaal** wordt gegaan (FAQ "Moet ik maximaal gaan" — nu algemeen).
      → `content.how`, FAQ-items

## Juridisch & privacy
- [ ] **Privacyverklaring** publiceren en linken (consent + footer verwijzen met "volgt").
- [ ] **Algemene voorwaarden** publiceren en linken.
- [ ] AVG-verwerking van formuliergegevens (grondslag, bewaartermijn, verwerker).
      → footer `legalPlaceholders`, `content.form.fields.consent`

## Contact
- [ ] Verifieer **e-mail** (`tychocoach@gmail.com`), **telefoon** (+31 6 47528472)
      en **KVK** (97624195) — overgenomen uit de handoff.

## Formulier
- [ ] Kies en koppel een **form-provider** (Formspree / Resend / Brevo). Tot dan
      werkt de eerlijke mailto-fallback. Zie README → "Het formulier aansluiten".
- [ ] Test succes- én foutpad na koppeling (geen valse succesmelding).

## Beeld
- [ ] Hero-testfoto (`lactaat-meting.jpg`) is echt materiaal — controleer of dit
      de gewenste, gepubliceerd-waardige opname is (persoon herkenbaar → toestemming).
- [ ] Optioneel: professionelere/hoger-resolutie **portretfoto**.
- [ ] Locatiebeeld zodra het adres vastligt.

## SEO / go-live
- [ ] `NEXT_PUBLIC_SITE_URL` en canonical naar de definitieve route
      (`/lactaattest-utrecht`) zetten.
- [ ] `NEXT_PUBLIC_ALLOW_INDEXING=true` **pas** bij publieke lancering (nu noindex).
- [ ] Social card (OG-beeld) controleren.

## Bewust NIET ingevuld (niet verzinnen)
Prijs, adres, testduur, exact protocol, trapduur/-stappen, uitrusting,
beschikbaarheid, parkeren/OV, certificeringen, partners, testimonials,
deelnemersaantallen, nauwkeurigheidspercentages, VO₂max/CPET, medische supervisie.
