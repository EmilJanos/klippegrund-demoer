// Tekst og data til demo 3: Saltlys (fiktiv restaurant i Aarhus).
// Ét ord i *stjerner* skrives i kursiv og chili-rød.

export const firma = {
  navn: "Saltlys",
  by: "Aarhus",
  adresse: "Saltgade 7, 8000 Aarhus C",
  telefon: "52 55 03 30",
  mail: "support@klippegrund.dk",
  pladser: 24,
};

export const menuPunkter = [
  { href: "/restaurant/menu", tekst: "Menu" },
  { href: "/restaurant/os-to", tekst: "Os to" },
  { href: "/restaurant/gavekort", tekst: "Gavekort" },
  { href: "/restaurant/kontakt", tekst: "Kontakt" },
];

export const hero = {
  linjer: ["Mad med varme.", "Lavet med *kærlighed*."],
  tekst: "24 pladser i Latinerkvarteret, Aarhus. Den Gyldne Ske for husets banana split (opdigtet demopris).",
};

export const aerlig = "Vi holder af velfyldte tallerkener, god sovs og menneskerne omkring bordet. Her laver vi mad med omhu, og du går mæt og veltilpas fra bordet.";

// foto bruges på forsiden, menuFoto på Menu, så samme foto ikke står to steder (design council 21. dec.)
export const retter: { id: string; gruppe: string; form: string; navn: string; foto: string; menuFoto?: string; alt: string; menuAlt?: string; tekst: string }[] = [
  {
    id: "havet", gruppe: "Havet", form: "blomme", navn: "Kammusling, rejer & kaviar",
    foto: "ret-havet.jpg", menuFoto: "menu-havet.jpg",
    menuAlt: "Kammusling, rejer, agurk og kaviar i en dyb stentøjsskål på et mørkt træbord",
    alt: "Kammusling med håndpillede rejer, radiser, agurk, grøn urtesauce og rugbrødschips",
    tekst: "Kammusling med håndpillede rejer, radiser og agurk. Vi serverer den med grøn urtesauce, en skefuld kaviar og sprøde rugbrødschips.",
  },
  {
    id: "haven", gruppe: "Haven", form: "blomme", navn: "Grillet spidskål & Alba-trøffel",
    foto: "ret-haven.jpg", menuFoto: "menu-haven.jpg",
    menuAlt: "Grillet spidskål med hasselnødder, rosenkål, brunede kartofler, æble og brunet smør på en mørk tallerken",
    alt: "Grillet spidskål med rosenkål, brunede kartofler, æble og brunet smør",
    tekst: "Vi griller spidskålen, til kanterne tager farve. Rosenkål, brunede kartofler og æble fylder tallerkenen, og ved bordet hælder vi brunet smør over og river hvid Alba-trøffel på.",
  },
  {
    id: "marken", gruppe: "Marken", form: "blomme", navn: "Andebryst, rødkål & brunede kartofler",
    foto: "ret-marken.jpg", menuFoto: "menu-marken.jpg",
    menuAlt: "Skiver af andebryst med rødkål, brunede kartofler, sky og kirsebær på en lys tallerken",
    alt: "Andebryst med sprødt skind, rødkål, brunede kartofler, blank sky og kirsebær",
    tekst: "En af husets to signaturretter: andebryst med sprødt skind, rødkål med lagret balsamico fra Modena, brunede kartofler, blank sky og kirsebær. Alt det, vi holder af ved en dansk julemiddag, serveret med omhu og rigeligt på tallerkenen.",
  },
  {
    id: "det-soede", gruppe: "Det søde", form: "blomme", navn: "Hvid chokoladeis, ribs & marengs",
    foto: "ret-soede.jpg",
    alt: "Hvid chokoladeis med ribs, ribscoulis, rabarberperler, brændt marengs og chokoladecrumble",
    tekst: "Hvid chokoladeis med ribs, ribscoulis, rabarberperler, brændt marengs og chokoladecrumble.",
  },
];

// Forsiden i december (Emil 14. dec.): risalamanden tager Det sødes plads. Chokoladeisen bliver på menusiden
export const forsideRetter = retter.map((r) => r.id === "det-soede" ? {
  ...r, navn: "Risalamande & varm kirsebærsauce", foto: "ret-risalamande.jpg",
  alt: "Risalamande med mandler og varm kirsebærsauce i en dyb, hvid tallerken",
} : r);

export const osTo = {
  overskrift: "Mai og *Jonas*",
  tekst: [
    "Mai voksede op i sin mors køkken i Hanoi. Jonas lærte at skænke vin i Bordeaux. De mødtes i et køkken i København og åbnede Saltlys i 2019 i en gammel købmandsbutik i Aarhus. Her laver Mai mad med varme, god sovs og gavmilde portioner.",
    "Mai står for køkkenet, Jonas for vinen og velkomsten. Sammen med kokke, tjenere og opvaskere er vi en tæt kerne. Vi spiser sammen før service og passer på hinanden og vores gæster.",
  ],
};

export const tider = [
  { dag: "Mandag-tirsdag", dage: [1, 2], tid: "Lukket", sidst: "" },
  { dag: "Onsdag-torsdag", dage: [3, 4], tid: "17.30-23.00", sidst: "Sidste bord 20.30" },
  { dag: "Fredag-lørdag", dage: [5, 6], tid: "17.30-24.00", sidst: "Sidste bord 21.00" },
  { dag: "Søndag", dage: [0], tid: "Lukket", sidst: "" },
];

// Månedens menu, som den står på det trykte menukort (7 serveringer).
// December (Emil 14. dec.): risalamande er altid med, og man vælger chokoladeis eller banana split
export const aftensMenu = [
  { ret: "Surdejsbrød", tilbehoer: "pisket smør" },
  { ret: "Oksetatar", tilbehoer: "æggeblomme, løjrom, ristede matsutake-svampe, kapers, peberrod og perleløg" },
  { ret: "Kammusling", tilbehoer: "håndpillede rejer, radiser, agurk, grøn urtesauce, kaviar og rugbrødschips" },
  { ret: "Spidskål fra grillen", tilbehoer: "rosenkål, brunede kartofler, æble, brunet smør og hvid Alba-trøffel" },
  { ret: "Husets andebryst", tilbehoer: "sprødt skind, rødkål med Aceto Balsamico Tradizionale, brunede kartofler, blank sky og kirsebær" },
  { ret: "Risalamande", tilbehoer: "kun i december: varm kirsebærsauce og mandelgave til den heldige" },
  { ret: "Hvid chokoladeis eller husets banana split", tilbehoer: "vælg selv: chokoladeis med ribs og brændt marengs, eller banana split flamberet med cognac ved bordet" },
];

export const menuer = [
  { navn: "Saltlys Flamme", serveringer: 7, pris: 1700, vin: 1100, oel: 650, juice: 550, retter: aftensMenu },
  {
    navn: "Saltlys Glød", serveringer: 5, pris: 1200, vin: 800, oel: 450, juice: 400,
    retter: [1, 2, 5, 6, 7].map((nummer) => aftensMenu[nummer - 1]),
  },
];

export const menuside = {
  titel: "Månedens *menu*",
  intro: "Mad med varme på velfyldte tallerkener. Andebrystet og husets banana split er vores signaturretter. I december slutter begge menuer med risalamande, og så vælger du hvid chokoladeis eller husets banana split, som vi flamberer med cognac ved bordet. Den er kendt langt uden for Aarhus og har fået kokkeprisen Den Gyldne Ske (opdigtet til demoen).",
  vin: [
    "Jonas henter naturvin hos små vinbønder, han kender fra sine år i Frankrig.",
    "Når Mai skifter en ret, smager de sammen, til de har fundet glasset til. Du får et glas til hver servering.",
  ],
  oel: "Specialøl brygget lokalt her i Aarhus, valgt til hver ret. I december med juleøl og en lille snaps til anden. Et glas til hver servering.",
  vand: [
    { navn: "Hjemmelavet sodavand", tekst: "hyldeblomst, rabarber eller ingefær", pris: 65 },
    { navn: "Danskvand", tekst: "Perrier", pris: 45 },
    { navn: "Husets vand", tekst: "stille eller med brus, smagt til med citronverbena", pris: 40 },
  ],
  allergier: "Skriv gerne om dine allergier, når du booker, så taler vi menuen igennem med dig.",
};

// Båndet, der glider hen over siden mellem menuen og navnet
export const raavarer = ["Kammusling", "Håndpillede rejer", "Kaviar", "Spidskål", "Alba-trøffel", "Matsutake", "Rosenkål", "Andebryst", "Rødkål", "Balsamico", "Brunede kartofler", "Ribs", "Banan", "Nødder"];

export const demokvittering = "Tak. Dette er en demo, så intet er sendt";

export const historie = [
  "Mai lærte at lave mad i sin mors køkken i Hanoi. Hun fik lov at smage på bouillonen og sige, om den manglede noget.",
  "I Bordeaux lærte Jonas at skænke vin. Det bedste ved arbejdet var snakken ved bordet, mens gæsterne smagte på det første glas.",
  "De mødtes i et køkken i København. I 2019 fik de nøglen til en gammel købmandsbutik i Latinerkvarteret, Aarhus. Her dækker de op til 24 gæster og serverer mad med varme, sprødt andeskind, god sovs og rigeligt til alle.",
  "I dag står Mai ved komfuret, og Jonas tager imod i døren og finder vinen. Før service spiser hele holdet sammen. Kokke, tjenere og opvaskere deler maden og dagens historier, før gæsterne kommer.",
];
