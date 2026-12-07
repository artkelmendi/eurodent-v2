export type Lang = "sq" | "en";

export const CONTACT = {
  phones: [
    { display: "+383 49 609 880", href: "tel:+38349609880" },
    { display: "+383 49 207 264", href: "tel:+38349207264" },
  ],
  email: "eurodent.dentalclinic@hotmail.com",
  instagram: "https://www.instagram.com/eurodent.dentalclinic/",
  maps: "https://maps.app.goo.gl/yZXGeD5AXJ3NnTZc8",
  mapEmbed:
    "https://maps.google.com/maps?q=Eurodent+DentalClinic,+Kompleksi+Banesor+nr.1,+Rr+Ardian+Krasniqi,+Pej%C3%AB+30000&z=16&output=embed",
};

/** "Before" inset position inside each Instagram before/after post (percent of width / height). */
export const CASES = [
  { img: "/img/case-p01.webp", inset: [51.9, 65.7] },
  { img: "/img/case-p02.webp", inset: [47, 62.4] },
  { img: "/img/case-p08.webp", inset: [42.3, 63.5] },
  { img: "/img/case-p05.webp", inset: [50.3, 65] },
  { img: "/img/case-p06.webp", inset: [47.2, 63.5] },
  { img: "/img/case-p04.webp", inset: [48.4, 63.4] },
  { img: "/img/case-p09.webp", inset: [52.3, 64.6] },
  { img: "/img/case-p11.webp", inset: [50, 60.8] },
] as const;

export const TREATMENT_IMAGES = [
  "/img/surgery.webp",
  "/img/implant.webp",
  "/img/case-p03.webp",
  "/img/braces.webp",
  "/img/caries.webp",
  "/img/hygiene.webp",
];

const sq = {
  nav: {
    links: [
      { id: "trajtimet", label: "Trajtimet" },
      { id: "rezultatet", label: "Rezultatet" },
      { id: "mjeket", label: "Mjekët" },
      { id: "kontakti", label: "Kontakti" },
    ],
    book: "Cakto termin",
    menu: "Menu",
    close: "Mbyll",
  },
  intro: { clinic: "Dental Clinic", city: "Pejë · Kosovë" },
  hero: {
    kicker: "Klinikë dentare · Pejë",
    lines: ["Stomatologjia,", "nën dritën e duhur."],
    accent: "dritën",
    sub: "Nga kirurgjia dhe implantet te aparatet ortodontike dhe mbushjet më të vogla — çdo trajtim bëhet me të njëjtin kujdes dhe saktësi.",
    cta: "Cakto një termin",
    cta2: "Shiko rezultatet",
    lamp: "Llamba e klinikës",
    latest: "Rezultati i fundit",
    scroll: "Shiko më shumë",
    doctors: "Dr. Enver Berisha · Dr. Etrit Berisha",
  },
  iris: {
    label: "Klinika — Rr. Ardian Krasniqi, Pejë",
    title: ["Dy mjekë.", "Një standard."],
    caption: "Dr. Enver Berisha & Dr. Etrit Berisha",
  },
  statement: {
    kicker: "01 — Filozofia",
    // {0} {1} are inline image pills
    text: "Nga ndërhyrjet më të vështira kirurgjikale {0} deri te kariesi më i vogël {1} — në EuroDent çdo trajtim planifikohet me kujdes, bëhet pa dhimbje dhe ju shpjegohet hap pas hapi.",
  },
  treatments: {
    kicker: "02 — Trajtimet",
    title: ["Nga ndërhyrjet e mëdha", "te detajet më të vogla."],
    scaleTop: "Komplekse",
    scaleBottom: "Rutinë",
    items: [
      {
        name: "Kirurgji orale",
        text: "Nxjerrje dhëmbësh, dhëmbë të mençurisë, shtim kocke dhe ndërhyrje të tjera kirurgjikale — të kryera me qetësi dhe pa dhimbje.",
        tags: ["Dhëmbë të mençurisë", "Shtim kocke", "Sinus lift"],
      },
      {
        name: "Implante dentare",
        text: "Zgjidhje e qëndrueshme për dhëmbët që mungojnë — nga një implant i vetëm deri te një nofull e tërë.",
        tags: ["Implant i vetëm", "All-on-4 / 6", "Kurora mbi implant"],
      },
      {
        name: "Estetikë & Smile makeover",
        text: "Faseta dhe kurora prej zirkoni ose E-max për një buzëqeshje natyrale — e dizajnuar sipas tipareve të fytyrës suaj.",
        tags: ["Faseta", "Zirkon", "E-max", "Hollywood smile"],
      },
      {
        name: "Ortodonci",
        text: "Aparate fikse dhe alignerë transparentë për fëmijë, të rinj dhe të rritur — për dhëmbë të drejtë dhe kafshim të rregullt.",
        tags: ["Aparate fikse", "Alignerë", "Rregullim kafshimi"],
      },
      {
        name: "Mbushje & Endodonci",
        text: "Trajtimi i kariesit, mbushje me ngjyrën e dhëmbit dhe mjekim i kanaleve — që dhëmbi juaj natyral të ruhet sa më gjatë.",
        tags: ["Karies", "Mbushje estetike", "Mjekim kanali"],
      },
      {
        name: "Higjienë & Zbardhim",
        text: "Pastrim profesional, heqje e gurëzave, zbardhim dhe kontrolle të rregullta — baza e një buzëqeshjeje të shëndetshme.",
        tags: ["Pastrim", "Zbardhim", "Kontrolle"],
      },
    ],
  },
  results: {
    kicker: "03 — Rezultatet",
    title: ["Buzëqeshje të vërteta.", "Rezultate të vërteta."],
    sub: "Pacientët tanë, para dhe pas trajtimit. Fotografi të vërteta nga klinika — pa filtra.",
    before: "Para",
    after: "Pas",
    case: "Rasti",
    prev: "Rasti i mëparshëm",
    next: "Rasti tjetër",
    more: "Më shumë në Instagram",
    cases: [
      { title: "Një tjetër buzëqeshje e realizuar", tag: "Smile makeover" },
      { title: "Transformim i plotë i buzëqeshjes", tag: "Hollywood smile" },
      { title: "Buzëqeshje e re, vetëbesim i ri", tag: "Rehabilitim estetik" },
      { title: "Rikthimi i funksionit dhe buzëqeshjes", tag: "Rehabilitim" },
      { title: "Transformimi i radhës", tag: "Smile makeover" },
      { title: "Rezultati i radhës në EuroDent", tag: "Estetikë" },
      { title: "Ndryshim që vlen të përjetohet", tag: "Smile makeover" },
      { title: "Buzëqeshje e rafinuar, harmoni natyrale", tag: "Estetikë" },
    ],
  },
  doctors: {
    kicker: "04 — Mjekët",
    title: ["Dy mjekë,", "një përkushtim."],
    people: [
      {
        name: "Dr. Enver Berisha",
        role: "Themelues · Kirurgji & Implantologji",
        badge: "Themelues",
        bio: "Themelues i EuroDent. Me përvojë të gjatë në kirurgji orale dhe implantologji, Dr. Enver merret me rastet më të vështira të klinikës.",
      },
      {
        name: "Dr. Etrit Berisha",
        role: "Stomatologji estetike · Ortodonci",
        badge: "",
        bio: "Dr. Etrit merret kryesisht me stomatologjinë estetike dhe ortodoncinë — nga fasetat te aparatet — që çdo buzëqeshje të duket natyrale dhe të funksionojë mirë.",
      },
    ],
  },
  standard: {
    kicker: "05 — Standardi",
    title: ["Çdo vizitë,", "i njëjti kujdes."],
    tiles: [
      {
        title: "Diagnostikë digjitale",
        text: "Me radiografi dhe skanim digjital, çdo trajtim planifikohet saktë që në fillim.",
      },
      {
        title: "Pa dhimbje",
        text: "Anestezi moderne dhe punë pa nxitim — ndiheni rehat gjatë gjithë vizitës.",
      },
      {
        title: "Sterilizim i plotë",
        text: "Instrumentet sterilizohen në autoklavë, ndërsa materialet njëpërdorimshe ndërrohen për çdo pacient.",
      },
      {
        title: "Plan & çmim i qartë",
        text: "Para se të fillojmë, e dini saktë planin, kohëzgjatjen dhe çmimin.",
      },
      {
        title: "Nga urgjencat te kontrollet",
        text: "Për një dhimbje të papritur apo një kontroll të zakonshëm — na telefononi dhe ju presim.",
      },
    ],
  },
  contact: {
    kicker: "06 — Kontakti",
    title: ["Buzëqeshja juaj e re", "fillon me një telefonatë."],
    call: "Na telefononi",
    write: "Na shkruani",
    visit: "Na vizitoni",
    address: ["Rr. Ardian Krasniqi,", "Kompleksi Banesor Nr. 1 — Kati I", "Pejë, Kosovë"],
    directions: "Hap në hartë",
    follow: "Na ndiqni",
    note: "Vizitat bëhen me termin — na telefononi për ta caktuar.",
  },
  footer: {
    rights: "Të gjitha të drejtat e rezervuara.",
    top: "Kthehu lart",
    tagline: "Stomatologji nën dritën e duhur.",
  },
};

export type Copy = typeof sq;

const en: Copy = {
  nav: {
    links: [
      { id: "trajtimet", label: "Treatments" },
      { id: "rezultatet", label: "Results" },
      { id: "mjeket", label: "Doctors" },
      { id: "kontakti", label: "Contact" },
    ],
    book: "Book a visit",
    menu: "Menu",
    close: "Close",
  },
  intro: { clinic: "Dental Clinic", city: "Pejë · Kosovo" },
  hero: {
    kicker: "Dental clinic · Pejë",
    lines: ["Dentistry,", "in a better light."],
    accent: "light",
    sub: "From complex surgery and implants to braces and the smallest cavity — every case is treated with the same precision.",
    cta: "Book a consultation",
    cta2: "See results",
    lamp: "Operatory light",
    latest: "Latest result",
    scroll: "Scroll",
    doctors: "Dr. Enver Berisha · Dr. Etrit Berisha",
  },
  iris: {
    label: "The clinic — Rr. Ardian Krasniqi, Pejë",
    title: ["Two doctors.", "One standard."],
    caption: "Dr. Enver Berisha & Dr. Etrit Berisha",
  },
  statement: {
    kicker: "01 — Philosophy",
    text: "From the most complex surgery {0} to the smallest cavity {1} — every treatment at EuroDent is carefully planned, performed without pain and explained honestly.",
  },
  treatments: {
    kicker: "02 — Treatments",
    title: ["From major surgery", "to the smallest detail."],
    scaleTop: "Complex",
    scaleBottom: "Routine",
    items: [
      {
        name: "Oral surgery",
        text: "Extractions, wisdom teeth, bone grafting and other surgical procedures — calm, controlled and fully pain-managed.",
        tags: ["Wisdom teeth", "Bone grafting", "Sinus lift"],
      },
      {
        name: "Dental implants",
        text: "A lasting replacement for missing teeth — from a single implant to a full-arch restoration.",
        tags: ["Single implant", "All-on-4 / 6", "Implant crowns"],
      },
      {
        name: "Aesthetics & Smile makeover",
        text: "Veneers, zirconia and E-max crowns for a natural, harmonious smile — designed around your face.",
        tags: ["Veneers", "Zirconia", "E-max", "Hollywood smile"],
      },
      {
        name: "Orthodontics",
        text: "Fixed braces and clear aligners for children, teens and adults — for straight teeth and a precise bite.",
        tags: ["Braces", "Clear aligners", "Bite correction"],
      },
      {
        name: "Fillings & Root canals",
        text: "Caries treatment, tooth-coloured composite fillings and root canal therapy that keeps your natural tooth.",
        tags: ["Caries", "Composite fillings", "Root canal"],
      },
      {
        name: "Hygiene & Whitening",
        text: "Professional cleaning, scaling, whitening and regular check-ups — the foundation of every healthy smile.",
        tags: ["Cleaning", "Whitening", "Check-ups"],
      },
    ],
  },
  results: {
    kicker: "03 — Results",
    title: ["Real smiles.", "Real results."],
    sub: "EuroDent patients before and after treatment. Photographed in our clinic — no filters.",
    before: "Before",
    after: "After",
    case: "Case",
    prev: "Previous case",
    next: "Next case",
    more: "More on Instagram",
    cases: [
      { title: "Another smile, completed", tag: "Smile makeover" },
      { title: "A complete smile transformation", tag: "Hollywood smile" },
      { title: "New smile, new confidence", tag: "Aesthetic rehabilitation" },
      { title: "Function and smile, restored", tag: "Rehabilitation" },
      { title: "Another transformation", tag: "Smile makeover" },
      { title: "The latest result at EuroDent", tag: "Aesthetics" },
      { title: "A change worth experiencing", tag: "Smile makeover" },
      { title: "A refined smile, a natural harmony", tag: "Aesthetics" },
    ],
  },
  doctors: {
    kicker: "04 — Doctors",
    title: ["Two doctors,", "one commitment."],
    people: [
      {
        name: "Dr. Enver Berisha",
        role: "Founder · Surgery & Implantology",
        badge: "Founder",
        bio: "Founder of EuroDent. With long experience in oral surgery and implantology, Dr. Enver leads the clinic's most complex cases — calmly and precisely.",
      },
      {
        name: "Dr. Etrit Berisha",
        role: "Aesthetic dentistry · Orthodontics",
        badge: "",
        bio: "Focused on aesthetic dentistry and orthodontics — from veneers to braces — Dr. Etrit makes sure every smile looks natural and works beautifully.",
      },
    ],
  },
  standard: {
    kicker: "05 — The standard",
    title: ["Every visit,", "the same care."],
    tiles: [
      {
        title: "Digital diagnostics",
        text: "Digital X-rays and scans to plan every treatment precisely — before we begin.",
      },
      {
        title: "Pain-free",
        text: "Modern anaesthesia and a calm pace. You are always in control.",
      },
      {
        title: "Fully sterile",
        text: "Autoclave-sterilised instruments and single-use materials for every patient.",
      },
      {
        title: "Clear plan & price",
        text: "You know the plan, the timeline and the cost before treatment starts.",
      },
      {
        title: "Emergencies to check-ups",
        text: "Sudden pain or a routine check — we're here for you at the clinic.",
      },
    ],
  },
  contact: {
    kicker: "06 — Contact",
    title: ["Your new smile", "starts with a call."],
    call: "Call",
    write: "Write",
    visit: "Visit",
    address: ["Rr. Ardian Krasniqi,", "Residential Complex No. 1 — 1st floor", "Pejë, Kosovo"],
    directions: "Get directions",
    follow: "Follow",
    note: "By appointment — call us for the next free slot.",
  },
  footer: {
    rights: "All rights reserved.",
    top: "Back to top",
    tagline: "Dentistry in a better light.",
  },
};

export const COPY: Record<Lang, Copy> = { sq, en };
