import type { CampsiteConfig } from "../types";

/**
 * Camping Seehof — Vassacher See, Villach, Kärnten.
 * Alle Texte/Fakten belegt aus campingseehof.at (Stand-Scrape 2026-06).
 * Bilder = ausschließlich eigene Seehof-Fotos in /public/campsites/campingseehof/
 *   (Ausnahme: die Mountainbike-Fotos zeigen die reale, auf der Website
 *    dokumentierte Lake-&-Ride-/RIDE.company-Kooperation in der Region).
 * EHRLICH: der Platz liegt DIREKT am Westufer des Vassacher Sees (eigene
 * Liegewiese, kostenloser Seezugang für Gäste) → "direkt am See" ist belegt.
 * Kein eigenes Spielplatz-/Aufenthaltsraum-Foto vorhanden → Kinder-Sektion
 * wird ausgelassen (Spielplatz nur im Text). Keine klar ausgeschriebene
 * Auszeichnung im Text → awards bleibt leer (siehe REPORT.md zum Kärnten-Siegel).
 */
const IMG = "/campsites/campingseehof";

export const campingseehof: CampsiteConfig = {
  name: "Camping Seehof",
  shortName: "Seehof",
  slug: "campingseehof",
  ort: "Villach",
  region: "Kärnten",
  brandKind: "Camping & Restaurant",
  see: "Vassacher See",
  regionLong: "Vassacher See · Villach · Kärnten · Österreich",

  claim: "Dein Urlaub direkt am Vassacher See",
  claimEmphasis: "direkt am Vassacher See",
  intro:
    "Am malerischen Westufer des Vassacher Sees im Norden von Villach — naturnah, familienfreundlich und mit kostenlosem Seezugang für unsere Campinggäste, mitten in Kärnten nahe der Grenze zu Italien und Slowenien.",

  logo: { src: `${IMG}/logo.png`, alt: "Camping Seehof Logo" },

  statement: {
    text: "Naturnah, familienfreundlich und direkt am Wasser — dein Platz zum Ankommen, Entspannen und Genießen.",
    emphasis: "direkt am Wasser",
  },

  pillars: [
    { title: "Direkt am Vassacher See", text: "Eigene Liegewiese am Westufer und ein See mit hervorragender Wasserqualität — der Eintritt ins Wasser ist für Campinggäste kostenlos.", image: { src: `${IMG}/liegewiese_baden.jpg`, alt: "Liegewiese und Badestrand am Vassacher See beim Camping Seehof" } },
    { title: "Familienfreundlich & barrierefrei", text: "Ein komplett barrierefrei gestalteter Platz mit modernen Sanitäranlagen, Kinderspielplatz und Restaurant — alles direkt am See.", image: { src: `${IMG}/anlage_sanitaer.jpg`, alt: "Hauptgebäude des Camping Seehof mit Sanitäranlagen und Sonnenterrasse" } },
    { title: "Restaurant Seehof", text: "Das 2015 neu errichtete Camping-Restaurant mit Sonnenterrasse und Blick auf den Vassacher See — von Frühstück bis XL-Burger.", image: { src: `${IMG}/restaurant_terrasse.jpg`, alt: "Beleuchtete Terrasse des Restaurant Seehof am Abend" } },
  ],

  usps: [
    "Direkt am Vassacher See",
    "Seezugang gratis für Gäste",
    "Restaurant & Café am Platz",
    "Komplett barrierefrei",
    "Moderne Sanitäranlagen",
    "Hunde willkommen (Leinenpflicht)",
  ],

  trust: {
    heading: "Worauf du dich am Seehof verlassen kannst",
    headingEmphasis: "verlassen",
    intro:
      "Persönlich geführt von Andrea Mössler, direkt am Westufer des Vassacher Sees: ein barrierefreier Platz mit modernen Sanitäranlagen, eigener Liegewiese mit kostenlosem Seezugang und einem Restaurant gleich nebenan.",
  },

  // Kein eindeutig ausgeschriebenes Award im Quelltext → ehrlich leer (siehe REPORT.md).
  awards: [],

  saison: { von: "Mai", bis: "September" },

  hero: {
    aerial: { src: `${IMG}/hero_vassacher_see.jpg`, alt: "Der Vassacher See bei Villach mit Blick über das Wasser zu den Kärntner Bergen" },
  },

  camping: {
    heading: "Camping Seehof — alles direkt am Platz",
    intro:
      "Am idyllischen Westufer des Vassacher Sees, im Norden von Villach: 150 großzügige Stellplätze in individuellen Größen, moderne Sanitäranlagen mit Einzelwaschkabinen und das Restaurant gleich nebenan — komfortabel, barrierefrei und nur ein paar Schritte vom Wasser.",
    features: [
      { title: "150 großzügige Stellplätze", text: "Wohnmobilgerechte Stellplätze in individuellen Größen für Feriencamper und Dauercamper — eben, gepflegt und nur wenige Schritte vom Seeufer entfernt.", image: { src: `${IMG}/stellplaetze.jpg`, alt: "Großzügige Stellplätze mit Wohnmobilen und Wohnwagen am Camping Seehof" } },
      { title: "Baden am Vassacher See", text: "Eine gepflegte Liegewiese direkt am See lädt zum Sonnenbaden und Schwimmen ein — der See begeistert mit Trinkwasserqualität, der Eintritt ist für Gäste gratis.", image: { src: `${IMG}/see_spiegelung.jpg`, alt: "Spiegelung des Vassacher Sees mit dem Camping Seehof am gegenüberliegenden Ufer" } },
      { title: "Gemütliches Restaurant & Café", text: "Das 2015 komplett neu errichtete Camping-Restaurant verwöhnt drinnen wie auf der Sonnenterrasse — mit Aufenthaltsraum und Großbild-TV im Café für jedes Wetter.", image: { src: `${IMG}/restaurant_innen.jpg`, alt: "Modern gestalteter Innenbereich des Restaurant Seehof" } },
      { title: "Kärntner Küche am See", text: "Vom ausgiebigen Frühstück über knusprige Pizza bis zum XL-Burger — Köstlichkeiten aus der Speisekarte mit herrlichem Blick auf den Vassacher See.", image: { src: `${IMG}/kulinarik_burger.jpg`, alt: "XL-Burger mit Pommes im Restaurant Seehof" } },
    ],
  },

  mobilheime: {
    heading: "Unsere Gästezimmer",
    intro:
      "Lieber feste Wände als Zelt? Gemütliche 2-Bett-Zimmer als Nichtraucherzimmer mit eigenem Badezimmer (Dusche/WC), Sat-TV und kostenlosem WLAN — ideal als ruhiger Rückzugsort direkt am Platz.",
    items: [
      { name: "Doppelzimmer", kind: "Gästezimmer · pro Person", text: "Helles 2-Bett-Zimmer mit eigenem Bad (Dusche/WC), Sat-TV und gratis WLAN — der entspannte Rückzugsort am Vassacher See.", image: { src: `${IMG}/zimmer_doppel.jpg`, alt: "Doppelzimmer im Camping Seehof mit Holzmöbeln" }, priceFrom: 50, features: ["2-Bett-Zimmer", "Bad mit Dusche/WC", "Sat-TV & gratis WLAN"] },
      { name: "Einzelzimmer", kind: "Gästezimmer", text: "Gemütliches Einzelzimmer mit eigenem Bad, Schrank und Schreibtisch — ruhig gelegen, mit gratis WLAN und kostenlosem Parkplatz an der Unterkunft.", image: { src: `${IMG}/zimmer_einzel.jpg`, alt: "Einzelzimmer im Camping Seehof mit Schrank, TV und Schreibtisch" }, priceFrom: 55, features: ["Nichtraucherzimmer", "Bad mit Dusche/WC", "Parkplatz gratis"] },
    ],
  },

  aktivitaeten: {
    heading: "Aktiv rund um den Seehof",
    intro:
      "Direkt neben dem Platz startet die Lake-&-Ride-/RIDE.company-Kooperation mit Fahrtechnikkursen und geführten Touren. Dazu der Drauradweg ganz in der Nähe, Tennisplätze in 3 Gehminuten, Baden im See und die ganze Erlebnisregion Villach–Faaker See–Ossiacher See mit Wandern, Klettern und der Gerlitzen.",
    items: [
      { title: "Mountainbiken mit RIDE.company", text: "Unser Partner RIDE.company bietet mit 11 ausgebildeten Guides über 150 Touren und Kurse in Kärnten, Nord-Italien und Nord-Slowenien — Start direkt am Parkplatz Vassacher See.", image: { src: `${IMG}/mtb_aussicht.jpg`, alt: "Mountainbiker mit Blick auf einen Kärntner See" } },
      { title: "Trails & Fahrtechnik-Kurse", text: "Jeden Montag und Dienstag starten Fahrtechnikkurse, die im nahen Übungsgelände areaone durchgeführt werden — Trails am Oswaldiberg und in den Ossiacher Tauern für jedes Level.", image: { src: `${IMG}/mtb_trail.jpg`, alt: "Mountainbiker auf einem Waldtrail in den Bergen rund um Villach" } },
      { title: "Geführte Touren", text: "Jeden Dienstag lädt die Sonnenuntergangstour mit Besuch bei einem Bergbauern ein — Bike-Erlebnisse für kleine und große Mountainbiker direkt vor der Haustür.", image: { src: `${IMG}/mtb_gruppe.jpg`, alt: "Gruppe von Radfahrern an einem Trailausgangspunkt bei Villach" } },
    ],
  },

  anreise: {
    heading: "So findest du uns",
    modes: [
      { title: "Mit dem Auto", text: "Über die A2 / A10 bis Villach, weiter ans Westufer des Vassacher Sees — Campingweg 12, 9500 Villach, im Norden der Stadt." },
      { title: "Mit dem Flugzeug", text: "Flughafen Klagenfurt (KLU) in rund 40 Minuten Fahrt, Ljubljana als Alternative — die Lage nahe der Grenze zu Italien und Slowenien ist ideal für Rundreisen." },
      { title: "Mit Bahn & Rad", text: "Bahnhof Villach Hbf in der Nähe; der beliebte Drauradweg verläuft ganz in der Nähe und macht den Seehof zum idealen Zwischenstopp." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Seehof",
    headingEmphasis: "Seehof",
    intro:
      "Vom See über das Restaurant bis zu den Gästezimmern und festlichen Anlässen — ein paar Eindrücke vom Camping Seehof am Vassacher See.",
    tag: "Mai bis September",
    images: [
      { src: `${IMG}/kulinarik_cordonbleu.jpg`, alt: "Cordon bleu mit Pommes im Restaurant Seehof" },
      { src: `${IMG}/zimmer_doppel2.jpg`, alt: "Gemütliches Gästezimmer im Camping Seehof" },
      { src: `${IMG}/zimmer_bad.jpg`, alt: "Modernes Badezimmer mit Dusche und WC im Gästezimmer" },
      { src: `${IMG}/feiern_tafel.jpg`, alt: "Festlich gedeckte Tafel für Feiern im Seehof" },
    ],
  },

  booking: {
    heading: "Verfügbarkeit & Anfrage",
    intro:
      "Wähle Zeitraum, Stellplatz-Art und Personen — Andrea Mössler meldet sich mit deiner persönlichen Verfügbarkeit am Vassacher See.",
    pricesArePlaceholder: false,
    priceNote: "Richtpreis für 2 Personen inkl. Platz · Strom (€4,50/Nacht), Hund (€2) sowie Orts- und Nächtigungstaxe nach Tarif extra",
    highlight: {
      title: "Seezugang inklusive",
      text: "Der Eintritt in den Vassacher See ist für unsere Campinggäste kostenlos — die eigene Liegewiese liegt nur wenige Schritte vom Platz entfernt.",
    },
    categories: [
      // Reale Preisliste Camping Seehof 2026 (à-la-carte): Person €10, Auto €4,
      // Wohnwagen €8, Wohnmobil €10, Zelt groß €10. Richtpreise = 2 Personen + Platz.
      { id: "zelt", label: "Zelt", perNight: 30, perExtraGuest: 10 },
      { id: "wohnwagen", label: "Wohnwagen + Auto", perNight: 32, perExtraGuest: 10 },
      { id: "wohnmobil", label: "Wohnmobil", perNight: 30, perExtraGuest: 10 },
    ],
  },

  kontakt: {
    tel: "+43 676 843740713",
    telHref: "tel:+43676843740713",
    mail: "info@campingseehof.at",
    facebook: "https://www.facebook.com/camping.seehof/",
    adresse: "Campingweg 12 · 9500 Villach · Kärnten",
    coords: { lat: 46.6326543, lng: 13.8573694 },
  },

  languages: ["DE", "EN", "IT"],

  nav: [
    {
      label: "Camping",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Baden am See", href: "#camping" },
        { label: "Restaurant & Café", href: "#camping" },
      ],
    },
    {
      label: "Gästezimmer",
      href: "#mobilheime",
      children: [
        { label: "Doppelzimmer", href: "#mobilheime" },
        { label: "Einzelzimmer", href: "#mobilheime" },
      ],
    },
    {
      label: "Galerie",
      href: "#galerie",
      children: [
        { label: "Restaurant", href: "#galerie" },
        { label: "Gästezimmer", href: "#galerie" },
        { label: "Feiern im Seehof", href: "#galerie" },
      ],
    },
    {
      label: "Aktiv",
      href: "#aktivitaeten",
      children: [
        { label: "Mountainbiken", href: "#aktivitaeten" },
        { label: "Drauradweg", href: "#aktivitaeten" },
        { label: "Region & Ausflüge", href: "#aktivitaeten" },
      ],
    },
    {
      label: "Preise & Lage",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
        { label: "Kontakt", href: "#anreise" },
      ],
    },
  ],
};

export default campingseehof;
