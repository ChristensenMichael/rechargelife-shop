// Fælles konfiguration og produktdata til shop.rechargelife.dk (index.html og produkt.html)

const SHOP_CONFIG = {
  brandName: "RechargeLife",
  companyName: "Re Charge Life ApS",
  cvr: "45890589",
  address: "Baldersvej 9, 3400 Hillerød",
  phoneDisplay: "+45 31 44 37 72",
  phoneHref: "tel:+4531443772",
  email: "kontakt@rechargelife.dk",
  // Ret til et dedikeret Formspree-endpoint for shoppen, hvis du ønsker separate formularer:
  formspreeUrl: "https://formspree.io/f/xkjjldqw",
  recoveryExpressenUrl: "https://recoveryexpressen.dk"
};

/**
 * Gyldige stockStatus-værdier på både produkt- og variantniveau:
 *   "in_stock"  -> På lager (kan købes direkte)
 *   "low_stock" -> Få på lager (kan købes direkte)
 *   "partial"   -> Delvist på lager (enkelte varianter udsolgt – styres pr. variant)
 *   "sold_out"  -> Udsolgt (købsknap LÅSES automatisk)
 *   "inquiry"   -> Kun på forespørgsel / pris efter aftale (åbner forespørgselsvindue)
 *
 * Stripe Payment Links:
 *   Indsæt dit Stripe Payment Link (https://buy.stripe.com/...) i `stripeUrl`
 *   på selve produktet eller på hver enkelt variant.
 *   Så længe `stripeUrl` er tom "", åbner købsknappen automatisk forespørgselsvinduet
 *   forudfyldt med det valgte produkt/variant, så kunden kan få tilsendt et Stripe-link.
 */
const PRODUCTS = [
  {
    id: "orepropper",
    name: "Trykudlignings-ørepropper",
    category: "hbot",
    badge: "HBOT-tilbehør",
    price: 75,
    originalPrice: null,
    stockStatus: "in_stock",
    stockLabel: "På lager",
    shippingPrice: 49,
    shippingLabel: "Pakkeshop (1–3 hverdage)",
    images: [
      "pictures/shop-orepropper-1.webp",
      "pictures/shop-orepropper-2.webp"
    ],
    shortDesc: "Specielle ørepropper med filter, der hjælper med en mere rolig og behagelig trykudligning under op- og nedstigning i trykkammer.",
    longDesc: "Trykudlignings-ørepropperne indeholder et lille keramisk/akustisk filter, som bremser hastigheden af trykændringen ind mod trommehinden. Det giver det eustakiske rør ekstra tid til at udligne trykket og gør både opstigning og nedstigning mærkbart mere behagelig – både i 1,3 og 1,5 ATA hjemmekamre og 2,0 ATA klinikkamre.",
    specs: [
      "Reducerer ubehag ved trykændringer",
      "Velegnet til 1,3 ATA, 1,5 ATA og 2,0 ATA",
      "Genanvendelige (personligt tilbehør)"
    ],
    details: [
      { label: "Anvendelse", value: "Isættes før tryksætning og fjernes efter fuld tryksænkning" },
      { label: "Materiale", value: "Blød medicinsk silikone med trykregulerende filter" },
      { label: "Rengøring", value: "Aftørres med let fugtig klud (undgå at nedsænke filteret i vand)" },
      { label: "Indhold", value: "1 par i praktisk opbevaringsetui" }
    ],
    hygieneNote: true,
    variants: [],
    stripeUrl: ""
  },
  {
    id: "iltmasker",
    name: "Non-rebreather iltmaske",
    category: "hbot",
    badge: "HBOT-tilbehør",
    price: 75,
    originalPrice: null,
    stockStatus: "in_stock",
    stockLabel: "På lager",
    shippingPrice: 49,
    shippingLabel: "Pakkeshop (1–3 hverdage)",
    images: [
      "pictures/shop-iltmaske-1.webp",
      "pictures/shop-iltmaske-2.webp"
    ],
    shortDesc: "Højkoncentrations iltmaske med reservoirpose og slange til optimal ilttilførsel i mHBOT-hjemmekamre.",
    longDesc: "En non-rebreather maske med reservoirpose sikrer en væsentlig højere og mere stabil iltkoncentration end en almindelig næsebrille. Envejsventilerne forhindrer, at udåndingsluft blandes med den friske ilt i posen, så du får fuldt udbytte af din iltkoncentrator under hele sessionen.",
    specs: [
      "Tætsluttende pasform med justerbar næsebøjle",
      "Inkl. standard iltslange til iltkoncentrator",
      "Personlig hygiejnepakke – 1 stk."
    ],
    details: [
      { label: "Kompatibilitet", value: "Passer til standard 10 L/min iltkoncentratorer" },
      { label: "Størrelse", value: "Voksen (justerbar elastik og næseklemme)" },
      { label: "Slange", value: "Inkl. ca. 2 m knækfri iltslange" },
      { label: "Udskiftning", value: "Anbefales udskiftet pr. bruger eller ved synlig slitage" }
    ],
    hygieneNote: true,
    variants: [],
    stripeUrl: ""
  },
  {
    id: "trykudligner-naese",
    name: "Trykudlignings-hjælpemiddel til næsen",
    category: "hbot",
    badge: "Egenudviklet",
    price: 149,
    originalPrice: null,
    stockStatus: "in_stock",
    stockLabel: "På lager",
    shippingPrice: 49,
    shippingLabel: "Pakkeshop (1–3 hverdage)",
    images: [
      "pictures/shop-trykudligner-1.webp",
      "pictures/shop-trykudligner-2.webp"
    ],
    shortDesc: "Praktisk ballon-hjælpemiddel, der gør det markant lettere at trykudligne skånsomt, hvis du har svært ved klassisk Valsalva.",
    longDesc: "Hvis du oplever, at ørerne har svært ved at klikke på plads under tryksætning, hjælper dette enkle næse-hjælpemiddel med at skabe et kontrolleret, blidt overtryk, når du puster gennem næsen. Det åbner det eustakiske rør skånsomt uden at du behøver presse hårdt.",
    specs: [
      "Skånsom trykudligning af det eustakiske rør",
      "Designet og testet til HBOT-brugere",
      "Inkl. kort dansk brugsvejledning"
    ],
    details: [
      { label: "Anvendelse", value: "Bruges under tryksætning eller som forberedende øvelse" },
      { label: "Rengøring", value: "Næsestykket vaskes i lunkent sæbevand efter brug" },
      { label: "Medfølger", value: "Næsestykke, balloner og kort dansk guide" }
    ],
    hygieneNote: true,
    variants: [],
    stripeUrl: ""
  },
  {
    id: "kammer-lampe",
    name: "Trykknap-lampe til soft chambers",
    category: "hbot",
    badge: "Specialdesignet",
    price: 495,
    originalPrice: null,
    stockStatus: "in_stock",
    stockLabel: "På lager",
    shippingPrice: 49,
    shippingLabel: "Pakkeshop (1–3 hverdage)",
    images: [
      "pictures/shop-lampe-1.webp",
      "pictures/shop-lampe-2.webp",
      "pictures/shop-lampe-3.webp"
    ],
    shortDesc: "Specialdesignet batterifri lavspændings LED-lampe til montering i bløde trykkamre – med enkel trykknap og forvalgt farveskift.",
    longDesc: "Udviklet specifikt til bløde mHBOT-kamre, hvor almindelig belysning og batteridrevet elektronik er uegnet. Lampen monteres nemt uden værktøj og giver dig roligt, afdæmpet lys med mulighed for at skifte mellem forvalgte farvetoner direkte på trykknappen.",
    specs: [
      "Batterifri lavvolt-løsning konstrueret til soft chambers",
      "Skift mellem forvalgte lysfarver med én trykknap",
      "Nem montering uden værktøj"
    ],
    details: [
      { label: "Betjening", value: "Indbygget trykknap med forvalgte farvetilstande" },
      { label: "Montering", value: "Tilpasset soft-shell trykkamre (uden værktøj)" },
      { label: "Design", value: "Egenudviklet og 3D-printet kabinet fra RechargeLife" }
    ],
    hygieneNote: false,
    variants: [],
    stripeUrl: ""
  },
  {
    id: "redboost-300h",
    name: "RedBoost 300H",
    category: "rodlys",
    badge: "RedBoost · Kompakt",
    price: 2695,
    originalPrice: null,
    stockStatus: "in_stock",
    stockLabel: "På lager (Hvid – standard)",
    shippingPrice: 69,
    shippingLabel: "Forsikret pakke (1–3 hverdage)",
    images: [
      "pictures/redboost-1.png",
      "pictures/Hvid-roedlys-panel-bagside-800x800-1.png"
    ],
    shortDesc: "Kompakt og kraftfuldt rød- og nær-infrarødt LED-panel (32 × 22 cm) med enkel manuel betjening til målrettet hjemmebrug.",
    longDesc: "RedBoost 300H er det mest enkle og kompakte panel i RedBoost-serien – oplagt til målrettet fotobiomodulation (PBM) af ansigt, led, nakke, knæ, ankler og mindre kropsområder. Trods det kompakte format leverer panelet høj lysintensitet med kombinationen af 660 nm rødlys og 850 nm nær-infrarødt lys (verificeret i Teknologisk Institut Rapport 291141).",
    specs: [
      "Mål: 32 × 22 cm – nem at flytte og placere",
      "660 nm (rød) + 850 nm (nær-infrarød)",
      "Manuel betjening på siden · Briller medfølger"
    ],
    details: [
      { label: "Model", value: "RedBoost 300H (Hvid – standard)" },
      { label: "Mål", value: "32 cm høj × 22 cm bred" },
      { label: "Bølgelængder", value: "660 nm (rød) + 850 nm (NIR)" },
      { label: "Styring", value: "Manuel (tænd/sluk-knapper på siden)" },
      { label: "Anvendelse", value: "15–45 cm afstand i 5–15 minutter dagligt" },
      { label: "Dokumentation", value: "Testet af Teknologisk Institut (Rapport 291141)" },
      { label: "Medfølger", value: "RedBoost 300H panel, strømkabel og beskyttelsesbriller" }
    ],
    hygieneNote: false,
    variants: [],
    stripeUrl: ""
  },
  {
    id: "redboost-300s",
    name: "RedBoost 300S",
    category: "rodlys",
    badge: "RedBoost · Touch & Puls",
    price: 3795,
    originalPrice: 4295,
    stockStatus: "in_stock",
    stockLabel: "Kampagnepris (spar 500 kr.) · På lager",
    shippingPrice: 69,
    shippingLabel: "Forsikret pakke (1–3 hverdage)",
    images: [
      "pictures/shop-redboost-300s.webp"
    ],
    shortDesc: "Kompakt touch-model (32 × 22 cm) med fjernbetjening, timer, styrkeregulering og pulserende NIR (1–20 Hz).",
    longDesc: "RedBoost 300S kombinerer det fleksible 300-format med fuld kontrol via touchpanel og fjernbetjening. Du kan justere styrke, timer og aktivere pulserende nær-infrarødt lys (1–20 Hz). Panelet leverer 660 nm rødlys og 850 nm NIR med høj, dokumenteret lysintensitet (Teknologisk Institut Rapport 291141).",
    specs: [
      "Mål: 32 × 22 cm · 660 nm (rød) + 850 nm (NIR)",
      "Touch, fjernbetjening, timer & styrkeregulering",
      "Pulserende NIR-funktion (1–20 Hz) · Briller medfølger"
    ],
    details: [
      { label: "Model", value: "RedBoost 300S (Touch-model)" },
      { label: "Mål", value: "32 cm høj × 22 cm bred" },
      { label: "Bølgelængder", value: "660 nm (rød) + 850 nm (NIR)" },
      { label: "Pulsfrekvens", value: "Pulserende NIR: 1–20 Hz" },
      { label: "Styring", value: "Touchpanel, fjernbetjening, timer og lysdæmper" },
      { label: "Anvendelse", value: "15–45 cm afstand i 5–15 minutter dagligt" },
      { label: "Dokumentation", value: "Testet af Teknologisk Institut (Rapport 291141)" },
      { label: "Medfølger", value: "RedBoost 300S panel, fjernbetjening, strømkabel og beskyttelsesbriller" }
    ],
    hygieneNote: false,
    variants: [],
    stripeUrl: ""
  },
  {
    id: "rb300-skinboost",
    name: "RB300 SkinBoost",
    category: "rodlys",
    badge: "RedBoost · Hudfokus",
    price: null,
    originalPrice: null,
    stockStatus: "sold_out",
    stockLabel: "Midlertidigt udsolgt – kontakt os for leveringstid",
    shippingPrice: 69,
    shippingLabel: "Forsikret pakke (1–3 hverdage)",
    images: [
      "pictures/ChatGPT-Image-Apr-4-2026-10_06_25-AM.png"
    ],
    shortDesc: "Kompakt 3-bølgelængde LED-panel med blåt lys, rødt lys og nær-infrarødt lys (NIR) samt touchskærm med 6 programmer.",
    longDesc: "RB300 SkinBoost samler blåt lys, rødt lys og nær-infrarødt lys (NIR) i én kompakt enhed rettet mod hudpleje og hud i ubalance. Via touchskærmen på siden kan du vælge mellem 6 forudindstillede programmer eller styre lysstyrke, timer og individuelle bølgelængder manuelt.",
    specs: [
      "3 lystyper: Blåt lys + Rødt lys + Nær-infrarødt (NIR)",
      "Touchskærm med 6 forudindstillede programmer",
      "Lav EMF · Fjernbetjening & briller medfølger"
    ],
    details: [
      { label: "Lyskilder", value: "Blåt lys + Rødt lys + Nær-infrarødt lys (NIR)" },
      { label: "Programmer", value: "6 forudindstillinger (Muscle, Joint Pain, Sleep, Skin, Mood, Recovery)" },
      { label: "Avanceret styring", value: "Individuel dimmer (0–100 %), timer, mode, puls & synkronisering" },
      { label: "Anbefalet brug", value: "Opstart 5–7 min. hver 2. dag ved ca. 30 cm; derefter 10 min. pr. område" },
      { label: "Sikkerhed", value: "Testet for lav EMF – brug altid medfølgende beskyttelsesbriller" },
      { label: "Medfølger", value: "RB300 SkinBoost panel, 230V strømkabel, fjernbetjening og beskyttelsesbriller" }
    ],
    hygieneNote: false,
    variants: [],
    stripeUrl: ""
  },
  {
    id: "redboost-1500",
    name: "RedBoost 1500",
    category: "rodlys",
    badge: "RedBoost · Halv- & Helkrop",
    price: 7295,
    originalPrice: null,
    stockStatus: "partial",
    stockLabel: "Hvid på lager · Sort udsolgt (tilbage start jan.)",
    shippingPrice: 99,
    shippingLabel: "Forsikret pakke / hjemmelevering",
    images: [
      "pictures/RB1500-2.png",
      "pictures/RB1500.png",
      "pictures/RB1500-4.png",
      "pictures/RB1500-Panel-B2B.png"
    ],
    shortDesc: "Kraftigt 92 × 28 cm panel til effektiv daglig rødlys- og NIR-rutine i hjemmet med pulserende NIR, timer og fjernbetjening.",
    longDesc: "RedBoost 1500 bringer kraftfuld fotobiomodulation ind i hjemmet i et slankt format (92 × 28 cm), der dækker store dele af kroppen. Kombinerer 660 nm rødlys og 850 nm nær-infrarødt lys med pulseringsfunktion (1–20 Hz), justerbar styrke og timer. Verificeret af Teknologisk Institut (Rapport 291141: 66,9 mW/cm² ved 15 cm og 64,9 mW/cm² ved 30 cm).",
    specs: [
      "Mål: 92 × 28 cm · 660 nm (rød) + 850 nm (NIR)",
      "Pulserende NIR (1–20 Hz), styrke, timer & fjernbetjening",
      "Dokumenteret i Teknologisk Institut Rapport 291141"
    ],
    details: [
      { label: "Mål", value: "92 cm høj × 28 cm bred" },
      { label: "Bølgelængder", value: "660 nm (rød) + 850 nm (nær-infrarød)" },
      { label: "Pulsfrekvens", value: "1–20 Hz" },
      { label: "Målt irradians", value: "66,9 mW/cm² @ 15 cm · 64,9 mW/cm² @ 30 cm · 57,4 mW/cm² @ 45 cm (TI Rapport 291141)" },
      { label: "Anvendelse", value: "15–45 cm afstand i 5–15 minutter dagligt" },
      { label: "Farver", value: "Hvid (på lager) · Sort (midlertidigt udsolgt – tilbage start januar)" }
    ],
    hygieneNote: false,
    variants: [
      {
        id: "hvid",
        label: "Hvid",
        price: 7295,
        originalPrice: null,
        stockStatus: "in_stock",
        stockLabel: "På lager",
        image: "pictures/RB1500-2.png",
        stripeUrl: ""
      },
      {
        id: "sort",
        label: "Sort",
        price: 7295,
        originalPrice: null,
        stockStatus: "sold_out",
        stockLabel: "Udsolgt – forventes på lager start januar",
        image: "pictures/RB1500.png",
        stripeUrl: ""
      }
    ],
    stripeUrl: ""
  },
  {
    id: "redboost-6000",
    name: "RedBoost 6000",
    category: "rodlys",
    badge: "RedBoost · Fuldkropspanel",
    price: 34995,
    originalPrice: null,
    stockStatus: "in_stock",
    stockLabel: "På lager / bestillingsvare (Hvid & Sort)",
    shippingPrice: null,
    shippingLabel: "Pallefragt / levering efter aftale (eller 0 kr. afhentning i Hillerød)",
    images: [
      "pictures/RB6000-Roedlyspanel.png",
      "pictures/RB6000-Bagside.png"
    ],
    shortDesc: "High-performance 1820W fuldkropspanel (180 × 60 cm) med 1.200 LED'er, 5 bølgelængder og 190 mW/cm² irradians.",
    longDesc: "RedBoost 6000 er et kompromisløst helkropspanel til private med høje krav til ydeevne samt seriøs hjemmerestitution. Med 1.200 højeffekt-LED'er fordelt på fem bølgelængder (630, 660, 810, 830 og 850 nm), stålchassis, 18 køleblæsere, 0 µT EMF (målt af Bolls ApS) og flicker-fri drift får du fuldkropsdækning på 5–20 minutter.",
    specs: [
      "1.200 LED'er · 1820W · 630, 660, 810, 830 & 850 nm",
      "190 mW/cm² ved 7,6 cm · 0 µT EMF · Flicker-fri",
      "Stålchassis, 18 blæsere (52 dB), >100.000 timer, 2 års garanti"
    ],
    details: [
      { label: "Effekt & LED", value: "1820 W · 1.200 stk. LED (120 + 360 + 60 + 60 + 600)" },
      { label: "Bølgelængder", value: "630 / 660 / 810 / 830 / 850 nm (verificeret i TI Rapport 291141)" },
      { label: "Irradians & lysvinkel", value: "190 mW/cm² @ 7,6 cm · 30° lysvinkel" },
      { label: "Driftstilstande & timer", value: "Rød + NIR / Kun rød / Kun NIR · Justerbar 1–30 min." },
      { label: "Mål & vægt", value: "1800 × 600 × 65 mm · Netto 33 kg / Brutto 40 kg (pakke 195 × 71 × 15 cm)" },
      { label: "EMF, flicker & lyd", value: "0 µT @ 7,6 cm (Bolls ApS, EN 55032) · Flicker-fri · 52 dB @ 15 cm" },
      { label: "Indhold i æske", value: "RedBoost PRO 6000 panel, fjernbetjening, strømledning og beskyttelsesbriller" }
    ],
    hygieneNote: false,
    variants: [
      {
        id: "hvid",
        label: "Hvid",
        price: 34995,
        originalPrice: null,
        stockStatus: "in_stock",
        stockLabel: "På lager / bestillingsvare",
        image: "pictures/RB6000-Roedlyspanel.png",
        stripeUrl: ""
      },
      {
        id: "sort",
        label: "Sort",
        price: 34995,
        originalPrice: null,
        stockStatus: "in_stock",
        stockLabel: "På lager / bestillingsvare",
        image: "pictures/RB6000-Roedlyspanel.png",
        stripeUrl: ""
      }
    ],
    stripeUrl: ""
  },
  {
    id: "redboost-gulvstander",
    name: "Gulvstander / Gulvstativ til RB1500",
    category: "rodlys",
    badge: "RedBoost · Tilbehør",
    price: 499,
    originalPrice: null,
    stockStatus: "in_stock",
    stockLabel: "På lager",
    shippingPrice: 69,
    shippingLabel: "Pakkeshop / pakke (1–3 hverdage)",
    images: [
      "pictures/shop-gulvstander-rb1500.webp"
    ],
    shortDesc: "Stabil gulvopstilling til RedBoost 1500, så panelet nemt kan placeres fritstående uden vægmontering.",
    longDesc: "Vælg mellem kompakt gulvstander eller gulvstativ til RedBoost 1500, hvis du ønsker fleksibel gulvplacering uden at bore i væggen. Kontakt os gerne, hvis du er i tvivl om, hvilken løsning der passer bedst til dit rum.",
    specs: [
      "Fritstående opstilling uden vægmontering",
      "Tilpasset RedBoost 1500",
      "Nem samling"
    ],
    details: [
      { label: "Kompatibilitet", value: "RedBoost 1500" },
      { label: "Varianter", value: "Gulvstander eller Gulvstativ" },
      { label: "Levering", value: "Afhentning i Hillerød (0 kr.) eller forsendelse (69 kr.)" }
    ],
    hygieneNote: false,
    variants: [
      {
        id: "gulvstander",
        label: "Gulvstander (RB1500)",
        price: 499,
        originalPrice: null,
        stockStatus: "in_stock",
        stockLabel: "På lager",
        image: "pictures/shop-gulvstander-rb1500.webp",
        stripeUrl: ""
      },
      {
        id: "gulvstativ",
        label: "Gulvstativ (RB1500)",
        price: 499,
        originalPrice: null,
        stockStatus: "in_stock",
        stockLabel: "På lager",
        image: "pictures/shop-gulvstander-rb1500.webp",
        stripeUrl: ""
      }
    ],
    stripeUrl: ""
  }
];

const BUNDLES = [
  {
    id: "pakke-komfort",
    name: "HBOT Komfort- & Trykpakke",
    badge: "Mest populære tilvalg",
    price: 269,
    stockStatus: "in_stock",
    stockLabel: "På lager",
    shippingPrice: 49,
    shippingLabel: "Pakkeshop (1–3 hverdage)",
    desc: "Alt du skal bruge til en tryg og behagelig opstart: 1 × trykudlignings-ørepropper, 1 × non-rebreather iltmaske og 1 × trykudlignings-hjælpemiddel til næsen.",
    savingNote: "Én samlet bestilling og én fragt",
    stripeUrl: ""
  },
  {
    id: "pakke-soft-chamber",
    name: "Soft Chamber Opgraderingspakke",
    badge: "Til hjemmekammer",
    price: 599,
    stockStatus: "in_stock",
    stockLabel: "På lager",
    shippingPrice: 49,
    shippingLabel: "Pakkeshop (1–3 hverdage)",
    desc: "Gør hjemmesessionerne endnu bedre: 1 × specialdesignet batterifri trykknap-lampe med farvevalg, 1 × ekstra iltmaske og 1 × sæt trykudlignings-ørepropper.",
    savingNote: "Perfekt til dig med eget eller lejet mHBOT-kammer",
    stripeUrl: ""
  }
];

// ---- HJÆLPEFUNKTIONER TIL PRISER, LAGERSTATUS, VARIANTER & UDSOLGT-LÅSNING ----

function formatDKK(amount) {
  if (amount === null || amount === undefined) return "Kontakt for pris";
  return Math.round(amount).toLocaleString("da-DK") + " kr.";
}

function getEffectiveStockStatus(product, variant) {
  if (variant && variant.stockStatus) return variant.stockStatus;
  if (product.variants && product.variants.length > 0) {
    const statuses = product.variants.map(v => v.stockStatus || "in_stock");
    if (statuses.every(s => s === "sold_out")) return "sold_out";
    if (statuses.some(s => s === "sold_out") && statuses.some(s => s === "in_stock" || s === "low_stock")) {
      return "partial";
    }
  }
  return product.stockStatus || "in_stock";
}

function isSoldOut(item, variant) {
  return getEffectiveStockStatus(item, variant) === "sold_out";
}

function getDefaultVariant(product) {
  if (!product || !product.variants || product.variants.length === 0) return null;
  return product.variants.find(v => v.stockStatus !== "sold_out") || product.variants[0];
}

function getEffectiveStripeUrl(item, variant) {
  if (isSoldOut(item, variant)) return "";
  if (variant && variant.stripeUrl) return variant.stripeUrl;
  return item.stripeUrl || "";
}

function getStockBadgeMeta(status) {
  switch (status) {
    case "sold_out":
      return {
        text: "Udsolgt",
        pillClass: "bg-red-100 text-red-800 border-red-200",
        ribbonClass: "bg-red-700 text-white",
        textClass: "text-red-700"
      };
    case "partial":
      return {
        text: "Delvist på lager",
        pillClass: "bg-amber-100 text-amber-800 border-amber-200",
        ribbonClass: "bg-amber-700 text-white",
        textClass: "text-amber-800"
      };
    case "low_stock":
      return {
        text: "Få på lager",
        pillClass: "bg-amber-100 text-amber-800 border-amber-200",
        ribbonClass: "bg-amber-700 text-white",
        textClass: "text-amber-800"
      };
    case "inquiry":
      return {
        text: "På forespørgsel",
        pillClass: "bg-slate-100 text-slate-700 border-slate-200",
        ribbonClass: "bg-slate-700 text-white",
        textClass: "text-rl-taupe"
      };
    default:
      return {
        text: "På lager",
        pillClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        ribbonClass: "bg-emerald-700 text-white",
        textClass: "text-emerald-800"
      };
  }
}

function buildPlaceholderHTML(title, filePath) {
  return `
    <div class="w-full h-full flex flex-col items-center justify-center bg-rl-lightbg/40 text-rl-darkblue/60 p-6 text-center select-none">
      <svg class="w-10 h-10 mb-2 opacity-60" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 19.5h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z"/>
      </svg>
      <span class="text-xs font-medium text-rl-darkblue/80">${title}</span>
      <span class="text-[11px] text-rl-taupe mt-1">Billede på vej</span>
    </div>
  `;
}

function handleImageError(imgEl, title, filePath) {
  if (!imgEl || !imgEl.parentElement) return;
  imgEl.parentElement.innerHTML = buildPlaceholderHTML(title, filePath);
}

// Fælles Formspree-indsendelse til kontakt- og betalingslink-forespørgsler
async function submitShopFormspree(formEl, onSuccessHtml) {
  const submitBtn = formEl.querySelector('button[type="submit"]');
  const origText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Sender forespørgsel...";
  }

  try {
    const res = await fetch(SHOP_CONFIG.formspreeUrl, {
      method: "POST",
      body: new FormData(formEl),
      headers: { "Accept": "application/json" }
    });
    if (res.ok) {
      formEl.innerHTML = onSuccessHtml;
      return true;
    }
    throw new Error("Formspree svarede med fejlstatus " + res.status);
  } catch (err) {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
    let errBox = formEl.querySelector(".form-error-msg");
    if (!errBox) {
      errBox = document.createElement("p");
      errBox.className = "form-error-msg text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3";
      formEl.prepend(errBox);
    }
    errBox.innerHTML = `Kunne ikke sende formularen automatisk. Skriv gerne direkte til <a href="mailto:${SHOP_CONFIG.email}" class="underline font-semibold">${SHOP_CONFIG.email}</a> eller ring på ${SHOP_CONFIG.phoneDisplay}.`;
    return false;
  }
}
