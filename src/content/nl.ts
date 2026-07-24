import type { PageContent } from "./types";

/**
 * Dutch copy — the only visible language for now. Transcribed from the approved
 * Claude Design handoff (Lactaattest Utrecht.dc.html); the design is the visual
 * source of truth.
 *
 * Guardrails baked into this file (see IMPLEMENTATION-NOTES.md / CONTENT-TODO.md):
 * - No invented price, address, protocol, test duration, equipment or dates.
 *   Unresolved facts render as professional Dutch ("Prijs volgt", "Volgt", …).
 * - Mandatory medical wording is present verbatim in the werkwijze, FAQ and footer.
 * - The health-screening step (01) and "Minder geschikt wanneer…" block stay.
 * - No VO₂max/CPET claim, no medical-diagnosis claim, no guaranteed results.
 * - Example chart data is labelled fictional and those labels must not be removed.
 */
export const nl: PageContent = {
  locale: "nl",

  meta: {
    title: "Lactaattest Utrecht voor wielrenners | Tycho Coaching",
    description:
      "Laat je trainingszones bepalen met een lactaattest in Utrecht. Inclusief analyse van vermogen, hartslag en lactaat en praktisch trainingsadvies.",
    ogAlt: "Lactaatmeting tijdens een getrapte inspanningstest — Tycho Coaching",
  },

  header: {
    brandName: "Tycho",
    brandAccent: "Coaching",
    brandSuffix: "Testen",
    homeHref: "https://www.tychocoaching.com",
    contactLabel: "Contact",
    ctaLabel: "Plan je test",
    localeToggle: {
      active: "NL",
      inactive: "EN",
      inactiveTitle: "De Engelse versie volgt",
    },
  },

  subnav: {
    label: "Lactaattest — Utrecht",
    links: [
      { label: "Waarom testen", href: "#waarom" },
      { label: "Zo werkt het", href: "#werkwijze" },
      { label: "Voorbeeldrapport", href: "#rapport" },
      { label: "Tarieven", href: "#tarieven" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Plan je test",
    menuLabel: "Menu openen",
    menuCloseLabel: "Menu sluiten",
  },

  hero: {
    eyebrow: "Lactaattest Utrecht · Tycho Coaching",
    title: "Train op zones die bij jouw fysiologie passen.",
    lead: "Een getrapte inspanningstest met lactaatmeting, uitgevoerd en nabesproken door een coach met een achtergrond in inspanningsfysiologie. Je krijgt individuele vermogens- en hartslagzones — en de vertaling naar je eigen training.",
    primaryCta: { label: "Plan je lactaattest", href: "#aanvraag" },
    secondaryCta: { label: "Zo werkt de test", href: "#werkwijze" },
    trust: [
      "Individuele trainingszones",
      "Vermogen, hartslag en lactaat",
      "Persoonlijke nabespreking",
      "Direct toepasbaar in je training",
    ],
    imageAlt: "Tycho neemt een lactaatmonster af bij een renner op de fietstrainer",
    imageCaption:
      "Capillaire afname tijdens een getrapte test — per trap worden vermogen, hartslag en lactaat vastgelegd.",
  },

  why: {
    eyebrow: "Waarom een lactaattest",
    title: "FTP is nuttig — maar vertelt niet het hele verhaal.",
    paragraphs: [
      "Twee renners met dezelfde FTP kunnen fysiologisch flink verschillen: een andere aerobe drempel, een andere lactaatrespons, andere intensiteiten die ze lang kunnen volhouden — en dus andere trainingsbehoeften.",
      "Zones als vast percentage van FTP of maximale hartslag gaan uit van een gemiddelde sporter. Lactaat — een stof die bij inspanning in je bloed meetbaar is — hoopt zich sneller op naarmate de intensiteit stijgt, en precies dat verloop laat zien waar jóuw omslagpunten liggen. Geen vervanging van je veldtesten en trainingsdata, maar de fysiologische laag eronder.",
    ],
    chart: {
      title: "Zelfde FTP, andere fysiologie",
      ariaLabel:
        "Illustratie: twee lactaatcurves met dezelfde FTP maar een verschillende eerste drempel",
      caption: "Illustratief voorbeeld ter uitleg — geen echte data van renners.",
      description:
        "Twee lactaatcurves lopen naar dezelfde FTP toe, maar renner A bereikt zijn eerste lactaatdrempel bij een lager vermogen dan renner B. Zelfde FTP, ander fysiologisch profiel — en dus een ander trainingsplan.",
    },
  },

  results: {
    eyebrow: "Wat je krijgt",
    title: "Meer dan alleen een lactaatcurve.",
    lead: "De meting is het startpunt. De waarde zit in de interpretatie — samen met je vermogen, hartslag, inspanningsgevoel, trainingshistorie en doelen.",
    items: [
      {
        title: "Individuele vermogens- en hartslagzones",
        body: "Afgeleid uit je eigen fysiologie — klaar voor Intervals.icu of TrainingPeaks.",
      },
      {
        title: "Je eerste en tweede drempel",
        body: "Een onderbouwde inschatting van je aerobe en anaerobe omslagpunt, in watt én hartslag.",
      },
      {
        title: "De volledige lactaatcurve",
        body: "In samenhang met vermogen, hartslag en inspanningsgevoel per trap — en als nulmeting voor later.",
      },
      {
        title: "Pacing- en trainingsprioriteiten",
        body: "Wat je profiel betekent voor lange ritten, intervallen en de verdeling van je trainingsweek.",
      },
      {
        title: "Concrete voorbeeldsessies",
        body: "Sleuteltrainingen in jouw zones, passend bij je doel en beschikbare tijd.",
      },
      {
        title: "Rapport en hertestadvies",
        body: "Een beknopt rapport met zones, interpretatie en aanbevelingen — plus wanneer opnieuw meten zinvol is.",
      },
    ],
  },

  how: {
    eyebrow: "Zo werkt de test",
    title: "Van intake tot rapport.",
    lead: "Een rustige, duidelijke opbouw — je weet vooraf precies wat er gebeurt en waarom.",
    disclaimer:
      "De lactaattest is een inspannings- en trainingsanalyse en vervangt geen medische keuring of diagnostisch onderzoek.",
    steps: [
      {
        title: "Intake & gezondheidscheck",
        body: "Je doelen, trainingsachtergrond en recente belasting — plus een korte check of testen op dit moment verstandig is.",
      },
      {
        title: "Voorbereiding & opstelling",
        body: "Basismetingen waar relevant, de fiets- of ergometeropstelling en uitleg van het protocol.",
      },
      {
        title: "Getrapte inspanningstest",
        body: "Blokken met stapsgewijs oplopende intensiteit. Per trap registreren we vermogen, hartslag en inspanningsgevoel, en nemen we een kleine capillaire bloeddruppel af.",
      },
      {
        title: "Analyse",
        body: "De lactaatcurve wordt geïnterpreteerd in samenhang met de overige metingen en je trainingshistorie.",
      },
      {
        title: "Nabespreking",
        body: "Wat je drempels en zones betekenen voor je training — in gewone taal, met ruimte voor vragen.",
      },
      {
        title: "Rapport",
        body: "Een beknopt rapport met je zones, de interpretatie en concrete aanbevelingen.",
      },
    ],
    inlineCta: { label: "Plan je lactaattest →", href: "#aanvraag" },
  },

  translate: {
    eyebrow: "Van meting naar training",
    title: "De test is pas waardevol als je weet wat je ermee moet doen.",
    lead: "Daarom stopt het niet bij een grafiek: elke meting eindigt in zones, concrete sessies en een afgesproken vervolg.",
    flow: [
      { step: "01", label: "Testdata", body: "Vermogen, hartslag, inspanningsgevoel en lactaat per trap." },
      { step: "02", label: "Fysiologisch profiel", body: "Drempels en curve, gelezen naast je trainingshistorie." },
      { step: "03", label: "Trainingszones", body: "In vermogen én hartslag, afgestemd op je doel." },
      { step: "04", label: "Concrete sessies", body: "Sleuteltrainingen die in jouw week passen." },
      { step: "05", label: "Vervolg", body: "Voortgang volgen en op het juiste moment hertesten." },
    ],
    bridge:
      "Hetzelfde resultaat, een ander plan: een granfondo-rijder krijgt andere accenten dan iemand die op korte, felle wedstrijden traint. In de praktijk stuurt de test onder meer:",
    uses: [
      "Duurritten op de juiste — vaak lagere — intensiteit",
      "Tempo- en sweet-spotwerk dat echt in de goede zone valt",
      "Drempelintervallen met een onderbouwd richtvermogen",
      "VO₂max-sessies en herstelritten op hun plek in de week",
      "Pacing voor gran fondo's, gravelritten en wedstrijden",
      "Gerichte voorbereiding op een specifiek doel of blok",
    ],
  },

  audience: {
    eyebrow: "Voor wie",
    title: "Voor renners die gericht willen trainen.",
    lead: "Weg, gravel, triatlon of toertocht — niveau is minder belangrijk dan de wil om met structuur te trainen.",
    fits: [
      "Je bent begonnen met gestructureerd trainen en wilt een goed startpunt",
      "Je twijfelt of je huidige zones kloppen — trainen voelt te zwaar of te licht",
      "Je zit op een plateau, ondanks serieuze trainingsuren",
      "Je bereidt je voor op een gran fondo, gravelrit, koers of lange-afstandsuitdaging",
      "Je wilt hartslag en vermogen beter combineren in je training",
      "Je wilt een nulmeting vóór — of een voortgangsmeting ná — een trainingsblok",
    ],
    lessSuitable: {
      title: "Minder geschikt wanneer…",
      body: "…je op dit moment ziek bent of koorts hebt, je een medische inspanningskeuring nodig hebt, je een VO₂max- of ademgasmeting (CPET) verwacht — die maakt geen deel uit van deze test — of wanneer een (bijna-)maximale inspanning voor jou nu niet verantwoord is, bijvoorbeeld door pijn op de borst, onverklaarde duizeligheid of een actieve blessure. Twijfel je? Overleg eerst met je (sport)arts.",
    },
  },

  pricing: {
    eyebrow: "Testopties",
    title: "Kies hoeveel begeleiding je wilt.",
    lead: "Voorlopige indeling — de definitieve pakketten en prijzen volgen. Vraag vrijblijvend aan; je zit nergens aan vast.",
    options: [
      {
        badge: "Basis",
        name: "Lactaattest",
        price: "Prijs volgt",
        features: [
          "Getrapte test met lactaatmeting",
          "Analyse en individuele zones",
          "Persoonlijke nabespreking",
          "Beknopt rapport",
        ],
        cta: { label: "Vraag aan →", href: "#aanvraag" },
      },
      {
        badge: "Uitgebreid",
        name: "Lactaattest + trainingsadvies",
        price: "Prijs volgt",
        featured: true,
        features: [
          "Alles uit de basistest",
          "Uitgebreidere vertaling naar je training",
          "Voorbeeld-sleuteltrainingen in jouw zones",
          "Korte follow-up na de eerste weken",
        ],
        cta: { label: "Vraag aan", href: "#aanvraag" },
      },
      {
        badge: "Doorlopend",
        name: "Lactaattest + coaching",
        price: "In overleg",
        features: [
          "Testen opgenomen in een doorlopend coachingtraject",
          "Zones verwerkt in je trainingsschema",
          "Hertesten op logische momenten in het seizoen",
        ],
        cta: { label: "Meer over coaching →", href: "https://www.tychocoaching.com" },
      },
    ],
    note: "Pakketnamen en inhoud zijn voorlopig; definitieve tarieven worden vóór boeking bevestigd.",
  },

  report: {
    eyebrow: "Voorbeeldrapport",
    title: "Zo ziet je resultaat eruit.",
    lead: "Eén overzicht met je curve, drempels, zones en wat ermee te doen.",
    badge: "Voorbeeldweergave — geen echte persoonsgegevens",
    cardTitle: "Inspanningsrapport · Lactaattest",
    chartAriaLabel:
      "Voorbeeld van een lactaatcurve met zonebanden Z1 tot Z5 en twee drempelmarkeringen",
    chartDescription:
      "Voorbeeldgrafiek: op de horizontale as staat vermogen, op de verticale as lactaatconcentratie. De achtergrond is verdeeld in vijf oplopende zonebanden (Z1 herstel tot Z5 VO₂max). De lactaatcurve blijft laag en vlak in Z1–Z2 en stijgt daarna steeds sneller; een gestippelde lijn geeft de hartslag weer. Twee gestippelde verticale lijnen markeren drempel 1 (rond de overgang Z2–Z3) en drempel 2 (rond de overgang Z4–Z5). Alle waarden zijn fictief.",
    legend: { lactate: "Lactaat", heartRate: "Hartslag", thresholds: "Drempels" },
    thresholdLabels: { first: "Drempel 1", second: "Drempel 2", axis: "Vermogen →" },
    zoneTableHead: { zone: "Zone", power: "Vermogen", heartRate: "Hartslag" },
    zones: [
      { zone: "Z1 · Herstel", power: "tot 170 W", heartRate: "< 120" },
      { zone: "Z2 · Duur", power: "170–225 W", heartRate: "120–142" },
      { zone: "Z3 · Tempo", power: "225–260 W", heartRate: "142–156" },
      { zone: "Z4 · Drempel", power: "260–290 W", heartRate: "156–168" },
      { zone: "Z5 · VO₂max", power: "vanaf 290 W", heartRate: "> 168" },
    ],
    interpretationLabel: "Interpretatie (voorbeeld):",
    interpretation:
      "de eerste drempel ligt relatief laag ten opzichte van het duurvermogen — in de aerobe basis valt hier de meeste winst te halen. Boven de tweede drempel stijgt het lactaat snel: intensief werk kort en gedoseerd houden.",
    recommendations: [
      "Het grootste deel van de week onder drempel 1 trainen (Z1–Z2).",
      "Eén gerichte sessie per week rond de tweede drempel, kort en gecontroleerd.",
      "Hertest na het volgende trainingsblok om de verschuiving van drempel 1 te volgen.",
    ],
  },

  prep: {
    eyebrow: "Voorbereiding",
    title: "Zo bereid je je voor.",
    lead: "Een goede test valt of staat met een normale, uitgeruste aanloop — geen speciale voorbereiding nodig.",
    before: {
      title: "In de dagen ervoor",
      items: [
        "Kom uitgerust — plan geen zware training vlak voor de test",
        "Eet en drink normaal; kom niet nuchter, tenzij anders afgesproken",
        "Vermijd alcohol daags voor de test",
        "Houd cafeïne zoals je gewend bent — geen ongebruikelijke extra's",
      ],
    },
    bring: {
      title: "Meenemen & melden",
      items: [
        "Fietskleding, fietsschoenen en een handdoek",
        "Je eigen fiets, wanneer dat zo is afgesproken",
        "Gegevens van je vermogensmeter, als je die gebruikt",
        "Meld ziekte, blessures of medicatie die de inspanning kan beïnvloeden",
      ],
    },
    note: "Ben je ziek, grieperig of geblesseerd? Dan verzetten we de test — een meting onder die omstandigheden zegt weinig en is niet verstandig.",
  },

  location: {
    eyebrow: "Locatie",
    title: "Lactaattest voor wielrenners in Utrecht.",
    lead: "De test is er voor renners uit Utrecht en omgeving. De definitieve testlocatie wordt binnenkort bevestigd — tot die tijd staan hieronder bewust nog geen adresgegevens.",
    rows: [
      { term: "Adres", value: "Volgt — testlocatie in of rond Utrecht" },
      { term: "Parkeren", value: "Details volgen bij het adres" },
      { term: "OV & fiets", value: "Bereikbaarheid per OV en fiets volgt" },
      { term: "Omkleden", value: "Mogelijkheden volgen bij de locatie" },
      { term: "Beschikbaarheid", value: "Op afspraak — data in overleg" },
    ],
    mapSlot: { label: "Kaart of foto van de testlocatie — volgt zodra het adres definitief is" },
  },

  about: {
    eyebrow: "Wie de test uitvoert",
    title: "Een meting door een coach die ook je training begrijpt.",
    paragraphs: [
      "Tycho Parmentier is bewegingswetenschapper (VU Amsterdam, specialisatie inspanningsfysiologie) en volgt een master cel- en moleculaire biologie aan de NTNU in Trondheim, met onderzoek naar hoe spieren zich aanpassen aan training.",
      "Hij coacht renners van eerste toertocht tot UCI-koers en werkt dagelijks met vermogensdata en trainingsanalyse. Daardoor blijft het niet bij een curve: je krijgt een interpretatie die aansluit op je trainingshistorie en doelen.",
    ],
    freelanceNote: {
      before: "Ook freelance coach bij ",
      linkLabel: "Cyclinglab.cc",
      href: "https://cyclinglab.cc",
      after: ".",
    },
    portraitAlt: "Portret van Tycho Parmentier",
  },

  faq: {
    eyebrow: "Veelgestelde vragen",
    title: "Goed om te weten.",
    items: [
      {
        q: "Wat is een lactaattest?",
        a: "Een getrapte inspanningstest waarbij per trap de intensiteit iets omhooggaat. Via kleine capillaire bloeddruppels meten we je lactaat, naast vermogen, hartslag en inspanningsgevoel. Daaruit volgen je drempels en individuele trainingszones.",
      },
      {
        q: "Wat is het verschil met een FTP-test?",
        a: "Een FTP- of veldtest schat wat je een bepaalde tijd kunt volhouden. Een lactaattest laat zien hoe je fysiologie daaronder ligt: waar je aerobe en anaerobe omslagpunten zitten. De twee vullen elkaar aan — je veldtesten en trainingsdata blijven waardevol.",
      },
      {
        q: "Meet je ook VO₂max?",
        a: "Nee. Deze test bevat geen ademgasanalyse (CPET), dus geen VO₂max-meting. Zoek je dat, dan denk ik graag mee over een passende plek — onder andere via Cyclinglab.",
      },
      {
        q: "Moet ik maximaal gaan?",
        a: "De test loopt op tot een zware, richting-maximale inspanning; hoe ver precies hangt af van het protocol en je doel. Dat bespreken we vooraf bij de intake — je gaat nooit onvoorbereid diep.",
      },
      {
        q: "Kan ik mijn eigen fiets gebruiken?",
        a: "Bij voorkeur test je op je eigen fiets op een trainer, zodat positie en gevoel realistisch zijn. De precieze opstelling stemmen we af bij de bevestiging van je afspraak.",
      },
      {
        q: "Heb ik een vermogensmeter nodig?",
        a: "Voor de test zelf niet — het vermogen wordt via de testopstelling geregistreerd. Een eigen meter is vooral waardevol om je zones daarna in je training toe te passen.",
      },
      {
        q: "Hoe lang duurt de afspraak?",
        a: "Reken op ongeveer een uur, inclusief intake en nabespreking. De precieze duur hangt af van het definitieve protocol en krijg je bij de bevestiging.",
      },
      {
        q: "Krijg ik direct mijn zones?",
        a: "Een eerste beeld bespreken we direct na de test. Het volledige rapport met je zones, interpretatie en aanbevelingen volgt kort daarna.",
      },
      {
        q: "Hoe vaak moet ik opnieuw testen?",
        a: "Meestal is hertesten zinvol na een gericht trainingsblok van enkele maanden, of vóór de opbouw naar een belangrijk doel. In het rapport staat een advies dat bij jouw situatie past.",
      },
      {
        q: "Kan ik testen als ik verkouden of ziek ben?",
        a: "Nee — bij koorts, griep of een acute blessure verzetten we de test. Een meting onder die omstandigheden is onbetrouwbaar en niet verstandig.",
      },
      {
        q: "Is de test ook geschikt voor beginners?",
        a: "Ja, juist. Als je net met gestructureerd trainen begint, voorkomen goede zones dat je maandenlang te hard of te zacht traint. De intensiteit wordt rustig opgebouwd.",
      },
      {
        q: "Kunnen de zones in TrainingPeaks of Intervals.icu?",
        a: "Ja. Je krijgt je vermogens- en hartslagzones zo aangeleverd dat je ze direct in Intervals.icu of TrainingPeaks kunt instellen.",
      },
      {
        q: "Is dit een medische test?",
        a: "Nee. De lactaattest is een inspannings- en trainingsanalyse en vervangt geen medische keuring of diagnostisch onderzoek. Heb je gezondheidsklachten, ga dan eerst naar je (sport)arts.",
      },
      {
        q: "Waar in Utrecht vindt de test plaats?",
        a: "De definitieve testlocatie wordt binnenkort bevestigd en komt in of rond Utrecht. Zodra het adres vastligt, vind je het hier met parkeer- en OV-informatie.",
      },
    ],
  },

  form: {
    eyebrow: "Aanvragen",
    title: "Plan je lactaattest.",
    lead: "Vertel kort wie je bent en wat je doel is — je ontvangt persoonlijk antwoord met de mogelijkheden en beschikbare momenten. Alleen je naam en e-mail zijn verplicht.",
    fields: {
      name: { label: "Naam" },
      email: { label: "E-mail" },
      phone: { label: "Telefoon", optional: "(optioneel)" },
      discipline: {
        label: "Discipline",
        placeholder: "Maak een keuze",
        options: ["Wegwielrennen", "Gravel", "Triatlon", "MTB / veldrijden", "Anders"],
      },
      volume: { label: "Trainingsvolume per week", placeholder: "bijv. 8 uur" },
      goal: { label: "Hoofddoel", placeholder: "bijv. gran fondo in juni" },
      ftp: { label: "Huidige FTP", optional: "(optioneel)", placeholder: "bijv. 250 W of onbekend" },
      meter: {
        label: "Vermogensmeter",
        placeholder: "Maak een keuze",
        options: ["Ja", "Nee", "Weet ik niet"],
      },
      preference: {
        label: "Voorkeursdata of -momenten",
        placeholder: "bijv. zaterdagochtend, of specifieke data",
      },
      message: {
        label: "Bericht",
        optional: "(optioneel)",
        placeholder: "Bijv. je doelen, blessures of vragen",
      },
      consent: {
        label:
          "Ik ga ermee akkoord dat mijn gegevens worden gebruikt om mijn aanvraag te behandelen. Zie de privacyverklaring (volgt).",
      },
    },
    submitLabel: "Vraag een lactaattest aan",
    submittingLabel: "Bezig…",
    finePrint:
      "Je gegevens worden alleen gebruikt om je aanvraag te behandelen.",
    privacyNotice:
      "Je gegevens worden niet gedeeld met derden. Vraag je gegevens op of laat ze verwijderen via een mail naar",
    errors: {
      name: "Vul je naam in.",
      email: "Vul je e-mailadres in.",
      emailFormat: "Dit e-mailadres lijkt niet te kloppen.",
      consent: "Zet een vinkje om je aanvraag te kunnen versturen.",
      network: "Versturen is niet gelukt. Probeer het opnieuw, of mail rechtstreeks naar",
    },
    mailtoConfirmation:
      "Je e-mailprogramma opent met een ingevuld bericht — verstuur dat om je aanvraag te versturen. Zolang je die mail niet verstuurt, is je aanvraag niet bij Tycho aangekomen.",
    postConfirmation:
      "Bedankt — je aanvraag is verstuurd. Je ontvangt persoonlijk antwoord met de mogelijkheden en beschikbare momenten.",
  },

  finalCta: {
    title: "Wil je weten waar jouw trainingszones echt liggen?",
    lead: "Plan een lactaattest in Utrecht en ontvang een profiel dat je direct kunt vertalen naar je trainingen.",
    primaryCta: { label: "Plan je lactaattest", href: "#aanvraag" },
    secondaryCta: { label: "Zo werkt de test", href: "#werkwijze" },
  },

  stickyBar: {
    label: "Lactaattest — Utrecht",
    note: "prijs volgt",
    cta: { label: "Plan je test", href: "#aanvraag" },
    regionLabel: "Snelle actiebalk",
  },

  footer: {
    tagline:
      "Professionele wielercoaching op wetenschappelijke basis, persoonlijk afgestemd op jouw doelen.",
    person: "Tycho Parmentier",
    disclaimer:
      "De lactaattest is een inspannings- en trainingsanalyse en vervangt geen medische keuring.",
    columns: [
      {
        heading: "Lactaattest — Utrecht",
        links: [
          { label: "Waarom testen", href: "#waarom" },
          { label: "Zo werkt de test", href: "#werkwijze" },
          { label: "Voorbeeldrapport", href: "#rapport" },
          { label: "Testopties", href: "#tarieven" },
          { label: "Plan je test", href: "#aanvraag" },
        ],
      },
      {
        heading: "Tycho Coaching",
        links: [
          { label: "Diensten", href: "https://www.tychocoaching.com/#services" },
          { label: "Methodologie", href: "https://www.tychocoaching.com/#methodology" },
          { label: "Over Tycho", href: "https://www.tychocoaching.com/#about" },
          { label: "Cyclinglab.cc", href: "https://cyclinglab.cc" },
        ],
      },
    ],
    contact: {
      heading: "Contact",
      location: "Utrecht e.o. — adres volgt",
      email: "tychocoach@gmail.com",
      phone: "+31 6 47528472",
      phoneHref: "tel:+31647528472",
      kvk: "KVK: 97624195",
    },
    copyrightSuffix: "Tycho Coaching. Alle rechten voorbehouden.",
    legalPlaceholders: ["Privacy — volgt", "Voorwaarden — volgt"],
  },
};
