import type { Language } from "./i18n";

export type Effort = "gentle" | "steady" | "stretch";
export type ActivityCategory = "animals" | "water" | "adventure" | "rain" | "play";
export type MicroMode = "kids" | "run" | "walk";
export type UsefulPlaceCategory = "shop" | "terrace" | "mountain";

export type LocalizedText = {
  en: string;
  es: string;
};

export type TrailLink = {
  label: string;
  url: string;
  note?: string;
};

export type Picture = {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
};

export type Hike = {
  id: string;
  name: string;
  place: string;
  eyebrow: string;
  distance: number;
  climb: number;
  duration: string;
  drive: number;
  dayBudget: string;
  start: string;
  finish: string;
  effort: Effort;
  top?: boolean;
  area?: "park";
  lift: boolean;
  assistance?: string;
  bestFor: string;
  kidNote: string;
  accessNote: string;
  sourceLabel: string;
  sourceUrl: string;
  trails: TrailLink[];
  mapDestination: string;
  lat: number;
  lng: number;
  image: Picture;
  peakIds: string[];
};

export type Activity = {
  id: string;
  name: string;
  place: string;
  drive: number;
  age: string;
  duration: string;
  category: ActivityCategory;
  headline: string;
  detail: string;
  bookingNote: string;
  sourceUrl: string;
  mapDestination: string;
  lat: number;
  lng: number;
  image?: Picture;
};

export type Peak = {
  id: string;
  name: string;
  elevation: number;
  lat: number;
  lng: number;
  note: string;
  sourceUrl: string;
  hikeIds: string[];
};

export type MicroAdventure = {
  id: string;
  name: LocalizedText;
  eyebrow: LocalizedText;
  detail: LocalizedText;
  mission: LocalizedText;
  distance: string;
  climb: number;
  walkTime: string;
  runTime?: string;
  start: LocalizedText;
  finish: LocalizedText;
  modes: MicroMode[];
  sourceLabel: LocalizedText;
  sourceUrl: string;
  lat: number;
  lng: number;
};

export type MorningRunLevel = "easy" | "rolling" | "hilly";

export type MorningRunSource = {
  label: LocalizedText;
  url: string;
};

export type MorningRun = {
  id: string;
  name: LocalizedText;
  eyebrow: LocalizedText;
  detail: LocalizedText;
  route: LocalizedText;
  routeType: LocalizedText;
  terrain: LocalizedText;
  keyPoint: LocalizedText;
  distance: number;
  climb: number;
  runTime: string;
  level: MorningRunLevel;
  sources: MorningRunSource[];
  lat: number;
  lng: number;
  planned?: boolean;
};

export type UsefulPlace = {
  id: string;
  name: string;
  place: LocalizedText;
  category: UsefulPlaceCategory;
  drive: number;
  travel: LocalizedText;
  travelShort: LocalizedText;
  detail: LocalizedText;
  sourceUrl: string;
  mapDestination?: string;
  lat: number;
  lng: number;
};

export const BASECAMP = {
  name: "Camping Verneda",
  place: "Pònt d’Arròs · Val d’Aran",
  lat: 42.7354056,
  lng: 0.7464889,
};

export const microAdventures: MicroAdventure[] = [
  {
    id: "river-whisper",
    name: { en: "Short walk beside the Garona", es: "Paseo corto junto al Garona" },
    eyebrow: { en: "Fifteen minutes is enough", es: "Con quince minutos ya vale" },
    detail: {
      en: "Take the campsite riverside path and turn around whenever you feel like it. It works after lunch, before dinner or when nobody wants to get back in the car.",
      es: "Salid por el paseo fluvial del camping y dad la vuelta cuando os apetezca. Sirve después de comer, antes de cenar o cuando nadie quiere volver a subir al coche.",
    },
    mission: {
      en: "Find three different river sounds, one heart-shaped stone and a leaf bigger than your hand.",
      es: "Encontrad tres sonidos distintos del río, una piedra con forma de corazón y una hoja más grande que vuestra mano.",
    },
    distance: "0.8–2 km",
    climb: 10,
    walkTime: "15–40 min",
    start: { en: "Your tent → campsite river path", es: "Vuestra tienda → paseo fluvial del camping" },
    finish: { en: "Same way back to your pitch", es: "Regreso por el mismo camino a vuestra parcela" },
    modes: ["kids", "walk"],
    sourceLabel: { en: "Official campsite river walk", es: "Paseo fluvial oficial del camping" },
    sourceUrl: "https://www.campingverneda.com/en/camin-reiau",
    lat: 42.73435,
    lng: 0.74465,
  },
  {
    id: "audeth-dash",
    name: { en: "Audèth steps to Pònt d’Arròs", es: "Escaleras de Audèth hasta Pònt d’Arròs" },
    eyebrow: { en: "A short walk that feels like a hike", es: "Un paseo corto que sí parece excursión" },
    detail: {
      en: "Take the waterfall stairs from Verneda to the Camin Reiau, follow the Garona to Pònt d'Arròs, then retrace your steps. The original campsite track is 1.06 km one way and +14 m.",
      es: "Subid por las escaleras de la cascada de Verneda hasta el Camin Reiau, seguid el Garona hasta Pònt d'Arròs y volved por el mismo camino. El track del camping mide 1,06 km por sentido y +14 m.",
    },
    mission: {
      en: "Spot the waterfall stairs, a red-and-white trail mark and the best bridge view of the river.",
      es: "Localizad las escaleras de la cascada, una marca roja y blanca y la mejor vista del río desde el puente.",
    },
    distance: "2.1 km",
    climb: 15,
    walkTime: "35–50 min",
    runTime: "15–25 min",
    start: { en: "Camping Verneda waterfall stairs", es: "Escaleras de la cascada de Camping Verneda" },
    finish: { en: "Same place after Pònt d'Arròs", es: "El mismo punto tras Pònt d'Arròs" },
    modes: ["kids", "run", "walk"],
    sourceLabel: { en: "Camping Verneda Wikiloc track", es: "Track de Camping Verneda en Wikiloc" },
    sourceUrl: "https://www.wikiloc.com/hiking-trails/cbr-camping-verneda-ruta-audeth-5885393",
    lat: 42.7362,
    lng: 0.758,
  },
  {
    id: "artigane-out-back",
    name: { en: "Verneda–Artigané out and back", es: "Verneda–Artigané, ida y vuelta" },
    eyebrow: { en: "A run before breakfast", es: "Para correr antes de desayunar" },
    detail: {
      en: "A very simple Camin Reiau out-and-back from Verneda through Pònt d'Arròs to the next campsite. Flat enough for a shared parent-and-child morning run.",
      es: "Una ida y vuelta muy sencilla por el Camin Reiau desde Verneda, pasando por Pònt d'Arròs hasta el siguiente camping. Tan llana que sirve para correr juntos adulto y niño por la mañana.",
    },
    mission: {
      en: "Count the bridges and predict the exact moment the other campsite roofs appear through the trees.",
      es: "Contad los puentes y adivinad el momento exacto en que aparecen los tejados del otro camping entre los árboles.",
    },
    distance: "2.6 km",
    climb: 38,
    walkTime: "35–55 min",
    runTime: "18–30 min",
    start: { en: "Your pitch at Camping Verneda", es: "Vuestra parcela en Camping Verneda" },
    finish: { en: "Back at camp after Camping Artigané", es: "De vuelta al camping tras Camping Artigané" },
    modes: ["kids", "run", "walk"],
    sourceLabel: { en: "Recorded Wikiloc route", es: "Ruta registrada en Wikiloc" },
    sourceUrl: "https://es.wikiloc.com/rutas-raquetas/camping-verneda-pont-darros-camping-artigane-i-tornar-63198991",
    lat: 42.73622,
    lng: 0.76028,
  },
  {
    id: "camin-loop",
    name: { en: "Camin Reiau family loop", es: "Circular familiar del Camin Reiau" },
    eyebrow: { en: "A proper outing near camp", es: "Una ruta de verdad cerca del camping" },
    detail: {
      en: "A manageable family loop from the campsite trail gates. It is a good answer when your oldest asks for a proper outing but the day has already been full.",
      es: "Una circular familiar manejable desde los accesos del camping. Va bien cuando el mayor pide una excursión de verdad pero el día ya ha sido bastante completo.",
    },
    mission: {
      en: "Find an old stone wall, a wooden direction sign and a place where the Garona vanishes behind the trees.",
      es: "Encontrad un muro de piedra antiguo, una señal de madera y un punto donde el Garona desaparezca tras los árboles.",
    },
    distance: "5.6 km",
    climb: 114,
    walkTime: "1 h 15–1 h 45",
    runTime: "35–50 min",
    start: { en: "Any signed Verneda access to Camin Reiau", es: "Cualquier acceso señalizado de Verneda al Camin Reiau" },
    finish: { en: "Camping Verneda", es: "Camping Verneda" },
    modes: ["kids", "run", "walk"],
    sourceLabel: { en: "Recorded family Wikiloc loop", es: "Circular familiar registrada en Wikiloc" },
    sourceUrl: "https://ca.wikiloc.com/rutes-senderisme/vall-daran-camping-verneda-cami-reial-72724433",
    lat: 42.7308,
    lng: 0.7644,
  },
  {
    id: "aubert-run",
    name: { en: "Out and back to Aubèrt", es: "Ida y vuelta a Aubèrt" },
    eyebrow: { en: "A quiet morning run", es: "Una carrera tranquila por la mañana" },
    detail: {
      en: "An easy out-and-back to Aubèrt on gently sloping signed paths. The recorded route was done with a baby carrier, and the village gives you a clear place to turn around.",
      es: "Una ida y vuelta fácil hasta Aubèrt por senderos señalizados y de pendiente suave. El track se hizo con mochila portabebés y el pueblo marca un punto de vuelta muy claro.",
    },
    mission: {
      en: "Reach the church tower, find the old village stonework and choose the best mountain silhouette for the run home.",
      es: "Llegad a la torre de la iglesia, buscad la piedra antigua del pueblo y elegid la mejor silueta de montaña para el regreso.",
    },
    distance: "6.7 km",
    climb: 74,
    walkTime: "1 h 30–2 h",
    runTime: "40–55 min",
    start: { en: "Camping Verneda trail gate", es: "Puerta del sendero de Camping Verneda" },
    finish: { en: "Same gate after Aubèrt", es: "La misma puerta tras Aubèrt" },
    modes: ["run", "walk"],
    sourceLabel: { en: "Recorded Wikiloc out-and-back", es: "Ida y vuelta registrada en Wikiloc" },
    sourceUrl: "https://es.wikiloc.com/rutas-senderismo/cami-reiau-desde-camping-verneda-ruta-de-senderismo-con-mochila-portabebes-177334012",
    lat: 42.73111,
    lng: 0.77806,
  },
];

export const morningRuns: MorningRun[] = [
  {
    id: "aubert-out-back",
    name: { en: "Aubèrt on the Camin Reiau", es: "Aubèrt por el Camin Reiau" },
    eyebrow: { en: "The easy first morning", es: "Para la primera mañana" },
    detail: {
      en: "The simplest proper run from camp: follow the signed riverside route to Aubèrt, use the village as an obvious turnaround and come home the same way.",
      es: "La carrera más sencilla para empezar: sigue el camino señalizado junto al río hasta Aubèrt, da la vuelta en el pueblo y regresa por el mismo sitio.",
    },
    route: { en: "Verneda → Pònt d’Arròs → Aubèrt → Verneda", es: "Verneda → Pònt d’Arròs → Aubèrt → Verneda" },
    routeType: { en: "Out and back", es: "Ida y vuelta" },
    terrain: { en: "Riverside path and broad trail", es: "Sendero fluvial y pista ancha" },
    keyPoint: { en: "Turnaround · Aubèrt", es: "Punto de vuelta · Aubèrt" },
    distance: 6.74,
    climb: 74,
    runTime: "40–55 min",
    level: "easy",
    sources: [{
      label: { en: "Recorded Wikiloc route from Camping Verneda", es: "Track de Wikiloc desde Camping Verneda" },
      url: "https://es.wikiloc.com/rutas-senderismo/cami-reiau-desde-camping-verneda-ruta-de-senderismo-con-mochila-portabebes-177334012",
    }],
    lat: 42.731132,
    lng: 0.778114,
  },
  {
    id: "aubert-arros-loop",
    name: { en: "Aubèrt and Arròs river loop", es: "Circular de Aubèrt y Arròs" },
    eyebrow: { en: "Flat enough to run easy", es: "Para correr sin apretar" },
    detail: {
      en: "A compact loop through Aubèrt and Arròs, using the Camin Reiau and village links. It feels more varied than the out-and-back without adding much climbing.",
      es: "Una circular compacta por Aubèrt y Arròs, enlazando el Camin Reiau con los caminos de los pueblos. Tiene más variedad que la ida y vuelta sin sumar mucha subida.",
    },
    route: { en: "Verneda → Aubèrt → Arròs → Pònt d’Arròs → Verneda", es: "Verneda → Aubèrt → Arròs → Pònt d’Arròs → Verneda" },
    routeType: { en: "Loop", es: "Circular" },
    terrain: { en: "Trail, track and short village lanes", es: "Sendero, pista y calles cortas de pueblo" },
    keyPoint: { en: "High point · Arròs", es: "Punto alto · Arròs" },
    distance: 6.48,
    climb: 108,
    runTime: "42–58 min",
    level: "easy",
    sources: [{
      label: { en: "Recorded Wikiloc trail run", es: "Carrera de montaña registrada en Wikiloc" },
      url: "https://es.wikiloc.com/rutas-carrera-por-montana/aubert-arros-y-pont-darros-desde-pont-darros-175423474",
    }],
    lat: 42.7387,
    lng: 0.76194,
  },
  {
    id: "es-bordes-washhouse",
    name: { en: "Es Bòrdes and the old washhouse", es: "Es Bòrdes y el lavadero" },
    eyebrow: { en: "Follow the river west", es: "Siguiendo el río hacia el oeste" },
    detail: {
      en: "Head downstream on the Camin Reiau, pass the church and old washhouse in Es Bòrdes, then close the loop back toward Pònt d’Arròs.",
      es: "Baja por el Camin Reiau, pasa por la iglesia y el lavadero antiguo de Es Bòrdes y cierra la vuelta hacia Pònt d’Arròs.",
    },
    route: { en: "Verneda → Es Bòrdes church → washhouse → Verneda", es: "Verneda → iglesia de Es Bòrdes → lavadero → Verneda" },
    routeType: { en: "Loop", es: "Circular" },
    terrain: { en: "Mostly Camin Reiau and river track", es: "Sobre todo Camin Reiau y pista fluvial" },
    keyPoint: { en: "Village stop · Es Bòrdes", es: "Paso por el pueblo · Es Bòrdes" },
    distance: 7.75,
    climb: 115,
    runTime: "48–65 min",
    level: "easy",
    sources: [{
      label: { en: "Recorded Wikiloc trail run", es: "Carrera de montaña registrada en Wikiloc" },
      url: "https://es.wikiloc.com/rutas-carrera-por-montana/mair-de-diu-deth-roser-es-bordes-y-lauader-d-es-bordes-desde-pont-darros-180063349",
    }],
    lat: 42.73972,
    lng: 0.72083,
  },
  {
    id: "vila-arros-loop",
    name: { en: "Vila chapel and Arròs loop", es: "Circular de la ermita de Vila y Arròs" },
    eyebrow: { en: "The first proper climb", es: "La primera con subida de verdad" },
    detail: {
      en: "Run the local loop in reverse from Verneda: climb through Aubèrt to Vila chapel, roll down through Arròs and finish beside the river.",
      es: "Haz la circular local al revés desde Verneda: sube por Aubèrt hasta la ermita de Vila, baja por Arròs y termina junto al río.",
    },
    route: { en: "Verneda → Aubèrt → Vila chapel → Arròs → Verneda", es: "Verneda → Aubèrt → ermita de Vila → Arròs → Verneda" },
    routeType: { en: "Loop · rotated to start at camp", es: "Circular · girada para salir del camping" },
    terrain: { en: "Wooded trail, village paths and river track", es: "Sendero de bosque, caminos de pueblo y pista fluvial" },
    keyPoint: { en: "High point · Vila chapel", es: "Punto alto · ermita de Vila" },
    distance: 8.45,
    climb: 278,
    runTime: "55–75 min",
    level: "rolling",
    sources: [{
      label: { en: "Recorded Wikiloc loop", es: "Circular registrada en Wikiloc" },
      url: "https://eu.wikiloc.com/ibilbide-mendi-lasterketak/ermita-de-vila-arros-y-aubert-desde-aubert-159024780",
    }],
    lat: 42.73644,
    lng: 0.77627,
  },
  {
    id: "arro-oak-loop",
    name: { en: "Arró oak-wood loop", es: "Circular del robledal de Arró" },
    eyebrow: { en: "Shaded and quietly adventurous", es: "Con sombra y un poco de aventura" },
    detail: {
      en: "Combine the camp-to-Es Bòrdes stretch of the Camin Reiau with the official Arró–Era Bordeta loop. It is a proposed combination, so save both source lines before going.",
      es: "Combina el tramo del Camin Reiau entre el camping y Es Bòrdes con la circular oficial Arró–Era Bordeta. Es una combinación propuesta: guarda los dos tramos antes de salir.",
    },
    route: { en: "Verneda → Es Bòrdes → Arró → Era Bordeta → Verneda", es: "Verneda → Es Bòrdes → Arró → Era Bordeta → Verneda" },
    routeType: { en: "Planned loop · two verified paths", es: "Circular propuesta · dos caminos verificados" },
    terrain: { en: "Oak-wood trail, old paths and some track", es: "Sendero de robledal, camino antiguo y algo de pista" },
    keyPoint: { en: "High point · Arró", es: "Punto alto · Arró" },
    distance: 9.8,
    climb: 180,
    runTime: "60–80 min",
    level: "rolling",
    planned: true,
    sources: [
      {
        label: { en: "Official Arró–Era Bordeta loop", es: "Circular oficial Arró–Era Bordeta" },
        url: "https://www.visitvaldaran.com/item/bordes-arro-bordeta-bordes/",
      },
      {
        label: { en: "Camping Verneda · Camin Reiau access", es: "Camping Verneda · acceso al Camin Reiau" },
        url: "https://www.campingverneda.com/en/camin-reiau",
      },
    ],
    lat: 42.7445,
    lng: 0.71276,
  },
  {
    id: "vielha-camin-reiau",
    name: { en: "Camin Reiau toward Vielha", es: "Camin Reiau hacia Vielha" },
    eyebrow: { en: "The longer, runnable one", es: "La larga que sigue siendo corrible" },
    detail: {
      en: "Stay on the signed Camin Reiau toward Vielha and turn at the recorded route’s far point. The terrain becomes rootier and rockier than the flatter river runs.",
      es: "Sigue el Camin Reiau señalizado hacia Vielha y da la vuelta en el punto lejano del track. El terreno tiene más raíces y piedras que las carreras llanas del río.",
    },
    route: { en: "Verneda → Camin Reiau east → Vielha edge → Verneda", es: "Verneda → Camin Reiau hacia el este → entrada de Vielha → Verneda" },
    routeType: { en: "Out and back", es: "Ida y vuelta" },
    terrain: { en: "Forest track plus rooty, rocky trail", es: "Pista forestal y sendero con raíces y piedras" },
    keyPoint: { en: "Turnaround · Vielha side", es: "Punto de vuelta · lado de Vielha" },
    distance: 11.66,
    climb: 146,
    runTime: "70–90 min",
    level: "rolling",
    sources: [{
      label: { en: "Recorded Wikiloc route from Camping Verneda", es: "Track de Wikiloc desde Camping Verneda" },
      url: "https://es.wikiloc.com/rutas-senderismo/camino-real-vielha-78192358",
    }],
    lat: 42.708,
    lng: 0.793,
  },
  {
    id: "vilamos-begos-loop",
    name: { en: "Vilamòs viewpoint and Begós", es: "Mirador de Vilamòs y Begós" },
    eyebrow: { en: "For the morning with fresh legs", es: "Para la mañana con piernas frescas" },
    detail: {
      en: "The hilliest option climbs to the Vilamòs viewpoint and Santa Maria, then returns through Begós. It stays just under your 400 m ceiling.",
      es: "La opción más montañera sube al mirador de Vilamòs y Santa Maria y vuelve por Begós. Se queda justo por debajo de tu límite de 400 m.",
    },
    route: { en: "Verneda → Vilamòs viewpoint → Vilamòs → Begós → Verneda", es: "Verneda → mirador de Vilamòs → Vilamòs → Begós → Verneda" },
    routeType: { en: "Hilly loop", es: "Circular con subida" },
    terrain: { en: "Mountain trail, old paths and village lanes", es: "Sendero de montaña, caminos antiguos y calles de pueblo" },
    keyPoint: { en: "High point · Vilamòs viewpoint", es: "Punto alto · mirador de Vilamòs" },
    distance: 10.84,
    climb: 393,
    runTime: "75–105 min",
    level: "hilly",
    sources: [{
      label: { en: "Recorded Wikiloc trail run", es: "Carrera de montaña registrada en Wikiloc" },
      url: "https://es.wikiloc.com/rutas-carrera-por-montana/mirador-de-vilamos-iglesia-de-santa-maria-vilamos-y-iglesia-de-sant-roc-de-begos-desde-pont-darros-165653040",
    }],
    lat: 42.74944,
    lng: 0.7275,
  },
];

export const usefulPlaces: UsefulPlace[] = [
  {
    id: "verneda-mini-market",
    name: "Verneda mini-market",
    place: { en: "Reception · Camping Verneda", es: "Recepción · Camping Verneda" },
    category: "shop",
    drive: 0,
    travel: { en: "At camp · walk from your pitch", es: "En el camping · andando desde la parcela" },
    travelShort: { en: "At camp", es: "En el camping" },
    detail: { en: "Basics, drinks and snacks; in high season, fresh local products and bread throughout the day.", es: "Básicos, bebidas y aperitivos; en temporada alta, producto fresco local y pan durante todo el día." },
    sourceUrl: "https://www.campingverneda.com/en/preguntas-frecuentes",
    mapDestination: "Verneda Camping Mountain Resort, Pont d'Arros, Spain",
    lat: 42.7357,
    lng: 0.74615,
  },
  {
    id: "mercadona-vielha",
    name: "Mercadona Vielha",
    place: { en: "Gausac · full weekly shop", es: "Gausac · compra semanal completa" },
    category: "shop",
    drive: 12,
    travel: { en: "~12 min drive from camp", es: "~12 min en coche desde el camping" },
    travelShort: { en: "~12 min", es: "~12 min" },
    detail: { en: "Large supermarket. Listed hours are Monday–Saturday 09:00–21:00 and Sunday closed; check holiday hours before relying on them.", es: "Supermercado grande. El horario publicado es de lunes a sábado 09:00–21:00 y domingo cerrado; comprobad festivos antes de contar con él." },
    sourceUrl: "https://maps.apple.com/place?place-id=I7EE2BAE45A777F31",
    mapDestination: "Mercadona, Vielha, Spain",
    lat: 42.7036565,
    lng: 0.7942543,
  },
  {
    id: "caprabo-vielha",
    name: "Caprabo Eroski",
    place: { en: "Ctra. de França · Vielha", es: "Ctra. de França · Vielha" },
    category: "shop",
    drive: 12,
    travel: { en: "~12 min drive from camp", es: "~12 min en coche desde el camping" },
    travelShort: { en: "~12 min", es: "~12 min" },
    detail: { en: "A second full-size grocery option in Vielha. Opening patterns change around Sundays and public holidays, so open live directions first.", es: "Una segunda opción grande en Vielha. Los horarios cambian en domingos y festivos, así que abrid primero las indicaciones en directo." },
    sourceUrl: "https://visitvielha.es/es/planifica-tu-estancia/de-compras/tiendas-de-gastronomia-tipica/supermercado.html",
    mapDestination: "Caprabo Vielha, Spain",
    lat: 42.7109826,
    lng: 0.7979861,
  },
  {
    id: "verneda-terrace",
    name: "Verneda restaurant & pool terrace",
    place: { en: "Camping Verneda · beside the pool", es: "Camping Verneda · junto a la piscina" },
    category: "terrace",
    drive: 0,
    travel: { en: "At camp · walk from your pitch", es: "En el camping · andando desde la parcela" },
    travelShort: { en: "At camp", es: "En el camping" },
    detail: { en: "The easiest outdoor table: restaurant, bar and terrace are advertised for July and August. Confirm that day's kitchen hours at reception.", es: "La mesa exterior más fácil: restaurante, bar y terraza anunciados en julio y agosto. Confirmad el horario de cocina del día en recepción." },
    sourceUrl: "https://www.campingverneda.com/servicios",
    mapDestination: "Verneda Camping Mountain Resort, Pont d'Arros, Spain",
    lat: 42.73515,
    lng: 0.74685,
  },
  {
    id: "restaurant-es-bordes",
    name: "Restaurant d'Es Bòrdes",
    place: { en: "Es Bòrdes · Catalan & Aranese", es: "Es Bòrdes · cocina catalana y aranesa" },
    category: "terrace",
    drive: 5,
    travel: { en: "~5 min drive from camp", es: "~5 min en coche desde el camping" },
    travelShort: { en: "~5 min", es: "~5 min" },
    detail: { en: "Modern local cooking in the closest village west of camp. The restaurant requests reservations; ask specifically for an outdoor table.", es: "Cocina local actual en el pueblo más cercano al oeste del camping. El restaurante pide reserva; solicitad expresamente una mesa exterior." },
    sourceUrl: "https://restaurantdesbordes.com/",
    mapDestination: "Restaurant d'Es Bordes, Es Bordes, Spain",
    lat: 42.737,
    lng: 0.719,
  },
  {
    id: "cafeteria-la-terraza",
    name: "Cafetería La Terraza",
    place: { en: "Hotel Vilagaròs · Garòs", es: "Hotel Vilagaròs · Garòs" },
    category: "terrace",
    drive: 25,
    travel: { en: "~25 min drive from camp", es: "~25 min en coche desde el camping" },
    travelShort: { en: "~25 min", es: "~25 min" },
    detail: { en: "An easy family menu of crêpes, burgers and salads. A practical outdoor-table stop after the Gessa–Arties–Garòs village loop.", es: "Una carta familiar fácil de crepes, hamburguesas y ensaladas. Una parada práctica al aire libre tras la circular Gessa–Arties–Garòs." },
    sourceUrl: "https://www.visitvaldaran.com/wp-content/uploads/2026/02/RESTAURANTES-2026_web.pdf",
    mapDestination: "Hotel Vilagaros, Garos, Spain",
    lat: 42.70089,
    lng: 0.84638,
  },
  {
    id: "restaurant-artiga",
    name: "Restaurant Artiga de Lin",
    place: { en: "On the Artiga de Lin hike", es: "En la ruta de Artiga de Lin" },
    category: "mountain",
    drive: 25,
    travel: { en: "On Artiga hike · ~25 min drive", es: "En la ruta de Artiga · ~25 min en coche" },
    travelShort: { en: "On hike", es: "En ruta" },
    detail: { en: "The natural post-waterfall lunch location on Pista dera Artiga. Call before planning the day around meal service.", es: "El lugar natural para comer tras las cascadas, en Pista dera Artiga. Llamad antes de organizar el día alrededor del servicio de comidas." },
    sourceUrl: "https://www.visitvaldaran.com/en/item/restaurant-artiga-de-lin/",
    mapDestination: "Restaurant Artiga de Lin, Es Bordes, Spain",
    lat: 42.6835,
    lng: 0.7108,
  },
  {
    id: "banhs-tredos-restaurant",
    name: "Banhs de Tredòs restaurant",
    place: { en: "Aigües Tòrtes / Colomèrs trailhead", es: "Inicio de Aigües Tòrtes / Colomèrs" },
    category: "mountain",
    drive: 40,
    travel: { en: "At trailhead · ~40 min drive", es: "En el inicio · ~40 min en coche" },
    travelShort: { en: "At trailhead", es: "En el inicio" },
    detail: { en: "Aranese and creative mountain cooking at the regulated-access trailhead. Reserve or call before expecting a table.", es: "Cocina aranesa y creativa de montaña en el inicio de acceso regulado. Reservad o llamad antes de contar con mesa." },
    sourceUrl: "https://www.visitvaldaran.com/wp-content/uploads/2026/02/RESTAURANTES-2026_web.pdf",
    mapDestination: "Banhs de Tredos, Naut Aran, Spain",
    lat: 42.6727,
    lng: 0.9342,
  },
  {
    id: "refugi-conangles-food",
    name: "Refugi de Conangles",
    place: { en: "At the Molières walk start", es: "En el inicio de la ruta de Molières" },
    category: "mountain",
    drive: 30,
    travel: { en: "At trailhead · ~30 min drive", es: "En el inicio · ~30 min en coche" },
    travelShort: { en: "At trailhead", es: "En el inicio" },
    detail: { en: "A staffed forest refuge with a mountaineer's kitchen and family-friendly common room. Confirm day-visitor meal service before leaving.", es: "Refugio guardado en el bosque, con cocina de montaña y sala común familiar. Confirmad el servicio para visitantes antes de salir." },
    sourceUrl: "https://www.visitvaldaran.com/en/item/refugi-conangles-2/",
    mapDestination: "Refugi de Conangles, Vilaller, Spain",
    lat: 42.6272,
    lng: 0.7599,
  },
  {
    id: "refugi-mallafre-food",
    name: "Refugi Ernest Mallafré",
    place: { en: "Beside Sant Maurici · under Els Encantats", es: "Junto a Sant Maurici · bajo Els Encantats" },
    category: "mountain",
    drive: 90,
    travel: { en: "On the Sant Maurici far day", es: "En el día lejano de Sant Maurici" },
    travelShort: { en: "On far hike", es: "En ruta lejana" },
    detail: { en: "Breakfasts, lunches, dinners, bar, sandwiches, drinks and coffee beside Sant Maurici and Els Encantats. Message or call ahead for day-visitor food.", es: "Desayunos, comidas, cenas, bar, bocadillos, bebidas y café junto a Sant Maurici y Els Encantats. Escribid o llamad antes para comer sin alojamiento." },
    sourceUrl: "https://refugimallafre.com/",
    lat: 42.5788,
    lng: 1.0091,
  },
  {
    id: "refugi-amitges-food",
    name: "Refugi d'Amitges",
    place: { en: "At the Amitges lakes turnaround", es: "En el punto de vuelta de los lagos de Amitges" },
    category: "mountain",
    drive: 90,
    travel: { en: "On the Amitges far day", es: "En el día lejano de Amitges" },
    travelShort: { en: "On far hike", es: "En ruta lejana" },
    detail: { en: "The official lunch window is 13:00–15:00. High-mountain refuge service is limited, so contact them before counting on lunch with children.", es: "El horario oficial de comida es 13:00–15:00. El servicio de un refugio de alta montaña es limitado: contactad antes de contar con comer allí con niños." },
    sourceUrl: "https://amitges.com/en/refuge/",
    lat: 42.5983,
    lng: 0.9856,
  },
];

export const hikes: Hike[] = [
  {
    id: "artiga",
    name: "Artiga de Lin & Uelhs deth Joèu",
    place: "Es Bòrdes",
    eyebrow: "Short, with waterfalls from the start",
    distance: 2.5,
    climb: 90,
    duration: "1 h",
    drive: 25,
    dayBudget: "2½–3½ h",
    start: "Uelhs deth Joèu parking / access stop",
    finish: "Same place, via the Artiga refuge",
    effort: "gentle",
    top: true,
    lift: false,
    assistance: "Regulated valley access",
    bestFor: "First day · waterfalls · picnic",
    kidNote: "It is short and easy to cut shorter if the children are tired after travelling.",
    accessNote: "Summer access is regulated. Check live parking before leaving and follow the train or parking instructions on arrival.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/en/item/artiga-lin-uelhs-deth-joeu/",
    trails: [{ label: "Wikiloc · family track", url: "https://www.wikiloc.com/walking-trails/uelhs-deth-joeu-y-artiga-de-lin-valle-de-aran-36053328" }],
    mapDestination: "Uelhs deth Joeu, Es Bordes, Spain",
    lat: 42.6837,
    lng: 0.7104,
    image: { src: "/media/hikes/artiga.jpg", alt: "Gouache illustration of clear water cascading through limestone and forest at Artiga de Lin", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["aneto", "molieres"],
  },
  {
    id: "carlac",
    name: "Bòsc de Carlac",
    place: "Bausen",
    eyebrow: "A beech forest that feels like a story",
    distance: 5,
    climb: 275,
    duration: "2 h",
    drive: 35,
    dayBudget: "3½–4½ h",
    start: "Bausen village car park",
    finish: "Bausen, via Coret de Pan",
    effort: "steady",
    top: true,
    lift: false,
    bestFor: "Shade · forest · a proper climb",
    kidNote: "Most of the climbing is concentrated in the forest. Save a snack for Coret de Pan.",
    accessNote: "The final road to Bausen is narrow and winding; the trail itself is a well-defined loop.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/item/el-hayedo-de-carlac/",
    trails: [{ label: "Wikiloc · circular track", url: "https://www.wikiloc.com/hiking-trails/circular-carlac-113751429" }],
    mapDestination: "Parking Bausen, Bausen, Spain",
    lat: 42.8342,
    lng: 0.7164,
    image: { src: "/media/hikes/carlac.jpg", alt: "Gouache illustration of a winding path through the Carlac beech forest", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: [],
  },
  {
    id: "aigues",
    name: "Aigües Tòrtes de Colomèrs",
    place: "Banhs de Tredòs",
    eyebrow: "River, forest & boardwalks",
    distance: 7.8,
    climb: 200,
    duration: "3 h",
    drive: 40,
    dayBudget: "5–6 h",
    start: "Banhs de Tredòs car park",
    finish: "Same place, via Pònt dera Montanheta",
    effort: "steady",
    top: true,
    lift: false,
    assistance: "Optional 4×4 taxi farther up-valley",
    bestFor: "Long easy day · streams · picnic",
    kidNote: "A forgiving long walk: modest ascent, water all along the route and several natural pause points.",
    accessNote: "Aiguamòg access is regulated. This loop starts at Banhs de Tredòs; do not accidentally take the taxi all the way to the seven-lakes start.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/item/aigues-tortes-colomers/",
    trails: [
      { label: "Wikiloc · family-size loop", url: "https://www.wikiloc.com/hiking-trails/aigues-tortes-de-colomers-1974746" },
      { label: "Komoot · Colomèrs tour", url: "https://www.komoot.com/smarttour/e1265508935/tour-of-the-lakes-of-circ-de-colomers-from-the-valle-de-aran-circular-in-the-parque-nacional-de-aigueestortes-i-estany-de-sant-maurici", note: "Different, longer variant" },
    ],
    mapDestination: "Banhs de Tredos, Naut Aran, Spain",
    lat: 42.6727,
    lng: 0.9342,
    image: { src: "/media/hikes/aigues.jpg", alt: "Gouache illustration of braided mountain waters and a timber footbridge at Aigües Tòrtes", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["montardo"],
  },
  {
    id: "molieres",
    name: "Conangles & Molières waterfall",
    place: "South Vielha tunnel",
    eyebrow: "A longer walk without a hard climb",
    distance: 9.2,
    climb: 315,
    duration: "2 h 30",
    drive: 30,
    dayBudget: "4½–5½ h",
    start: "Conangles refuge / picnic area",
    finish: "Same place, via the Molières valley",
    effort: "steady",
    top: true,
    lift: false,
    bestFor: "A longer walk · waterfall · forest",
    kidNote: "Closest match to the children’s stated 10 km / 300–500 m ability. Turn around at the waterfall if pace is slow.",
    accessNote: "Park by Conangles on the south side of the Vielha tunnel. Do not follow the much harder summit route to Tuc de Molières.",
    sourceLabel: "Vielha tourism route",
    sourceUrl: "https://visitvielha.es/es/que-hacer/senderismo-de-verano/rutas-de-senderismo/un-paseo-por-el-valle-de-molieres-en-la-boca-sur-del-tunel-de-vielha.html",
    trails: [{ label: "Wikiloc · waterfall track", url: "https://www.wikiloc.com/hiking-trails/refugio-conangles-cascada-de-molieres-52339083" }],
    mapDestination: "Refugi de Conangles, Vilaller, Spain",
    lat: 42.6272,
    lng: 0.7599,
    image: { src: "/media/hikes/molieres.jpg", alt: "Gouache illustration of the broad Molières valley and its waterfall", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["molieres", "aneto"],
  },
  {
    id: "clot-os",
    name: "Lacs deth Clòt der Os",
    place: "Pla de Beret",
    eyebrow: "Chairlift to four alpine lakes",
    distance: 2.8,
    climb: 116,
    duration: "1 h 30",
    drive: 45,
    dayBudget: "4–5 h",
    start: "Top of TSD Clòt der Os chairlift",
    finish: "Same place; chairlift back to Beret",
    effort: "gentle",
    top: true,
    lift: true,
    assistance: "TSD Clòt der Os · 10:00–18:00",
    bestFor: "High-alpine views · lift novelty",
    kidNote: "The smallest child may need a hand over one short rocky section; otherwise the orange-marked circuit is friendly.",
    accessNote: "This route depends on Baqueira’s published summer lift season. Buy a pedestrian return ticket and confirm the last descent before setting off.",
    sourceLabel: "Baqueira summer route",
    sourceUrl: "https://www.baqueira.es/en/summer/",
    trails: [{ label: "Wikiloc · lift-access track", url: "https://ca.wikiloc.com/rutes-senderisme/telesilla-pla-de-baqueira-beret-estany-clot-de-l-os-182798250" }],
    mapDestination: "Pla de Beret Parking, Naut Aran, Spain",
    lat: 42.7238,
    lng: 0.9634,
    image: { src: "/media/hikes/clot-os.jpg", alt: "Gouache illustration of a chain of alpine lakes at Clòt der Os", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["mauberme"],
  },
  {
    id: "sant-maurici-ratera",
    name: "Sant Maurici, Ratera & the Encantats",
    place: "Espot · National Park",
    eyebrow: "The one we most want to do",
    distance: 6.9,
    climb: 303,
    duration: "3 h 30",
    drive: 90,
    dayBudget: "8–9 h",
    start: "Estany de Sant Maurici 4×4 taxi stop",
    finish: "Same stop, via Cascada de Ratera and Mirador de l’Estany",
    effort: "steady",
    top: true,
    area: "park",
    lift: false,
    assistance: "4×4 shuttle from Espot",
    bestFor: "Gran Encantat · waterfalls · one unforgettable day",
    kidNote: "The twins of Els Encantats dominate the lake from the first minutes. A child-tested track records 6.9 km and +303 m; leave lots of time for viewpoints and snacks.",
    accessNote: "This is the deliberate exception to your one-hour drive rule. Leave very early, park in Espot and use the public 4×4 shuttle. Reverse from the viewpoint if small legs are fading.",
    sourceLabel: "Official park access",
    sourceUrl: "https://parcsnaturals.gencat.cat/en/xarxa-de-parcs/aiguestortes/gaudeix-del-parc/com-accedir-hi/",
    trails: [
      { label: "Wikiloc · child-tested loop", url: "https://pt.wikiloc.com/trilhas-trekking/volta-a-sant-maurici-per-ratera-i-el-mirador-de-lestany-amb-nens-19589483" },
      { label: "AllTrails · Sant Maurici–Ratera", url: "https://www.alltrails.com/trail/spain/lleida/lago-de-sant-maurici-lago-ratera", note: "Shorter variant; compare the map" },
    ],
    mapDestination: "Taxi Espot, Espot, Spain",
    lat: 42.5818,
    lng: 1.0049,
    image: { src: "/media/encantats.jpg", alt: "Estany de Sant Maurici beneath Els Encantats", credit: "Jolaus · CC0", creditUrl: "https://commons.wikimedia.org/wiki/File:Estany_de_Sant_Maurici,_Lleida.jpg" },
    peakIds: ["gran-encantat", "amitges-needles"],
  },
  {
    id: "naut-villages",
    name: "Gessa, Arties & Garòs loop",
    place: "Naut Aran",
    eyebrow: "Three villages, two riverbanks",
    distance: 8.4,
    climb: 150,
    duration: "2 h 30",
    drive: 25,
    dayBudget: "4–5 h",
    start: "Plaça Major, Gessa",
    finish: "Gessa, via Arties and Garòs",
    effort: "steady",
    lift: false,
    bestFor: "Cloudy day · cafés · village stops",
    kidNote: "The easiest way to cover a satisfying distance: little climbing and frequent distractions in the villages.",
    accessNote: "The route crosses the C-28 twice. Use the marked crossings and keep the four-year-old close near the road.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/en/item/along-the-bank-of-the-garona-in-the-villages-of-naut-aran/",
    trails: [{ label: "Wikiloc · village loop", url: "https://www.wikiloc.com/hiking-trails/val-daran-garos-arties-gessa-108200327" }],
    mapDestination: "Placa Major, Gessa, Spain",
    lat: 42.7037,
    lng: 0.8832,
    image: { src: "/media/hikes/naut-villages.jpg", alt: "Gouache illustration of a riverside path and stone villages in Naut Aran", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["montardo"],
  },
  {
    id: "seven-lakes",
    name: "Seven lakes of Colomèrs",
    place: "Crotze de Colomèrs",
    eyebrow: "Only for a day when everyone feels strong",
    distance: 5.7,
    climb: 360,
    duration: "5 h",
    drive: 40,
    dayBudget: "7–8 h",
    start: "Montanheta 4×4 taxi stop",
    finish: "Same stop, after the yellow-marked loop",
    effort: "stretch",
    lift: false,
    assistance: "4×4 taxi required from Banhs de Tredòs",
    bestFor: "Best weather · experienced family",
    kidNote: "Distance is short but terrain is slow, rocky and high-alpine. Choose it only if both children move confidently on this sort of terrain.",
    accessNote: "Reserve enough margin for the return taxi. Avoid in rain: the narrow section beside Estanh Major becomes slippery.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/en/item/route-the-7-lakes-of-colomers/",
    trails: [
      { label: "Wikiloc · seven-lakes loop", url: "https://www.wikiloc.com/hiking-trails/los-7-lagos-de-colomers-valle-de-aran-pirineos-13991528" },
      { label: "AllTrails · seven lakes", url: "https://www.alltrails.com/trail/spain/lleida/ruta-de-los-7-lagos-de-colomers" },
    ],
    mapDestination: "Banhs de Tredos, Naut Aran, Spain",
    lat: 42.6616,
    lng: 0.9516,
    image: { src: "/media/hikes/seven-lakes.jpg", alt: "Gouache illustration of linked alpine lakes in the high Colomèrs cirque", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["montardo"],
  },
  {
    id: "mina-victoria",
    name: "Mina Victòria loop",
    place: "Arres de Sus",
    eyebrow: "Mining ruins & mountain pond",
    distance: 5.1,
    climb: 360,
    duration: "2 h 15",
    drive: 20,
    dayBudget: "3½–4½ h",
    start: "Arres de Sus",
    finish: "Arres de Sus, via Bassa d’Arres",
    effort: "steady",
    lift: false,
    assistance: "Regulated Bassa d’Arres access",
    bestFor: "History · steeper walking · picnic",
    kidNote: "A compact climb with machinery and mine remains as motivation. Guided mine entry is separate from the hike.",
    accessNote: "Summer access to Bassa d’Arres is regulated; start early and check parking status before leaving.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/en/item/mina-victoria/",
    trails: [{ label: "Wikiloc · child-friendly track", url: "https://www.wikiloc.com/hiking-trails/bassa-darres-minas-victoria-70655798" }],
    mapDestination: "Arres de Sus, Lleida, Spain",
    lat: 42.7564,
    lng: 0.7109,
    image: { src: "/media/hikes/mina-victoria.jpg", alt: "Gouache illustration evoking a protected historic mine entrance above Arres", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: [],
  },
  {
    id: "castiero",
    name: "Castièro riverside villages",
    place: "Vielha",
    eyebrow: "Town, woodland & river",
    distance: 8,
    climb: 300,
    duration: "2 h 40",
    drive: 12,
    dayBudget: "3½–4½ h",
    start: "Sant Miquèu church square, Vielha",
    finish: "Same square, via Escunhau and Casarilh",
    effort: "steady",
    lift: false,
    bestFor: "Uncertain weather · close to base",
    kidNote: "A real hike without committing to a remote valley; food, toilets and an easy bailout are never far away.",
    accessNote: "There is one C-28 crossing in Casarilh. The sunnier return section can feel warm in the afternoon.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/en/item/riverside-hike-in-the-castiero-villages/",
    trails: [{ label: "Wikiloc · Castièro loop", url: "https://www.wikiloc.com/hiking-trails/vielha-casarilh-escunhau-vielha-val-daran-82238100" }],
    mapDestination: "Esglesia de Sant Miqueu, Vielha, Spain",
    lat: 42.7011,
    lng: 0.7955,
    image: { src: "/media/hikes/castiero.jpg", alt: "Gouache illustration of a wooded path, river and stone village in Castièro", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["montcorbison"],
  },
  {
    id: "porcingles",
    name: "Miners & smugglers of Toran",
    place: "Porcingles · Canejan",
    eyebrow: "Old paths in the wild valley",
    distance: 6.2,
    climb: 200,
    duration: "2 h 30",
    drive: 35,
    dayBudget: "4–5 h",
    start: "Porcingles, GR-211 sign",
    finish: "Porcingles, via Canejan",
    effort: "steady",
    lift: false,
    bestFor: "Quiet trails · history · shade",
    kidNote: "Comfortable distance, but old stone can be slick after rain. The villages make natural snack checkpoints.",
    accessNote: "Use the circular 6.2 km version in the official hiking map, not the linear descent from Canejan to Pontaut.",
    sourceLabel: "Official hiking map",
    sourceUrl: "https://www.visitvaldaran.com/wp-content/uploads/2025/06/PRUEBA-FOLLETO-SENDERISMO-2025.pdf",
    trails: [{ label: "Wikiloc · longer Toran loop", url: "https://www.wikiloc.com/hiking-trails/canejan-sant-joan-de-toran-porcingles-105302590", note: "Longer than this family route" }],
    mapDestination: "Porcingles, Canejan, Spain",
    lat: 42.8303,
    lng: 0.7557,
    image: { src: "/media/hikes/porcingles.jpg", alt: "Gouache illustration evoking an old path above the green Toran valley", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["aneto"],
  },
  {
    id: "saut-pish",
    name: "Saut deth Pish",
    place: "Ribèra de Varradòs",
    eyebrow: "A 35-metre waterfall",
    distance: 3,
    climb: 120,
    duration: "1 h 20",
    drive: 40,
    dayBudget: "3–4 h",
    start: "Plan des Artiguetes car park",
    finish: "Same place, via Barranc de Siesso",
    effort: "gentle",
    lift: false,
    assistance: "Regulated Varradòs access",
    bestFor: "Short day · waterfall · big scenery",
    kidNote: "More adventure than the numbers suggest: handrails, stepping stones and a close-up view of the falls.",
    accessNote: "The access road is long, narrow and regulated in August. Do not continue over Còth de Varradòs in a normal car.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/en/item/saut-deth-pish-2-en/",
    trails: [{ label: "Wikiloc · waterfall loop", url: "https://www.wikiloc.com/hiking-trails/valle-de-varrados-saut-deth-pish-desde-plan-des-artiguetes-vall-daran-143766584" }],
    mapDestination: "Saut deth Pish, Val d'Aran, Spain",
    lat: 42.7784,
    lng: 0.8422,
    image: { src: "/media/hikes/saut-pish.jpg", alt: "Gouache illustration of the two-stage Saut deth Pish waterfall", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["mauberme"],
  },
  {
    id: "bassa-oles",
    name: "Bassa d’Oles & Soquèro",
    place: "Varicauba forest",
    eyebrow: "For a quiet morning",
    distance: 2.3,
    climb: 75,
    duration: "50 min",
    drive: 25,
    dayBudget: "2½–3½ h",
    start: "Bassa d’Oles car park",
    finish: "Same place, via Bòrda dera Vila",
    effort: "gentle",
    lift: false,
    assistance: "Regulated parking",
    bestFor: "Recovery day · picnic · wildlife",
    kidNote: "A low-stakes loop with two brief steep pitches. Add playtime and a picnic rather than chasing kilometres.",
    accessNote: "Summer parking is regulated. The longer summit route to Montcorbison is not this family loop.",
    sourceLabel: "Official route",
    sourceUrl: "https://www.visitvaldaran.com/en/item/bassa-doles-2-en/",
    trails: [{ label: "Wikiloc · lake and forest", url: "https://www.wikiloc.com/walking-trails/vielha-valle-de-aran-bassa-doles-cabana-de-soquero-y-bosque-164667546" }],
    mapDestination: "Bassa d'Oles, Gausac, Spain",
    lat: 42.7393,
    lng: 0.7948,
    image: { src: "/media/hikes/bassa-oles.jpg", alt: "Gouache illustration of the sheltered forest lake at Bassa d’Oles", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["montcorbison"],
  },
  {
    id: "camin-reiau",
    name: "Camin Reiau from Verneda",
    place: "Your doorstep",
    eyebrow: "No car, and turn around whenever you like",
    distance: 7.5,
    climb: 125,
    duration: "2 h",
    drive: 0,
    dayBudget: "2–3 h",
    start: "Camping Verneda trail gate",
    finish: "Camping Verneda; turn around toward Aubèrt or Es Bòrdes",
    effort: "gentle",
    lift: false,
    bestFor: "No car · flexible distance · shade",
    kidNote: "Choose your own turnaround. The old route is broad, shaded and forgiving if energy disappears suddenly.",
    accessNote: "The official Aubèrt–Es Bòrdes section passes the campsite. Ask reception which direction is driest that morning.",
    sourceLabel: "Official route section",
    sourceUrl: "https://www.visitvaldaran.com/en/item/camin-reiau-2-en/",
    trails: [{ label: "Wikiloc · Aubèrt to Es Bòrdes", url: "https://www.wikiloc.com/hiking-trails/camin-reiau-aubert-es-bordes-82227527" }],
    mapDestination: "Verneda Camping Mountain Resort, Pont d'Arros, Spain",
    lat: 42.7354,
    lng: 0.7465,
    image: { src: "/media/hikes/camin-reiau.jpg", alt: "Gouache illustration evoking the broad historic Camin Reiau path", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["montcorbison"],
  },
  {
    id: "dera-cascada",
    name: "Dera Cascada descent",
    place: "Baqueira 1500",
    eyebrow: "Chairlift up, walk down",
    distance: 2.2,
    climb: 10,
    duration: "1 h 15",
    drive: 35,
    dayBudget: "3–4 h",
    start: "Top of TSD Bosque chairlift",
    finish: "Baqueira 1500 base",
    effort: "gentle",
    lift: true,
    assistance: "TSD Bosque · 10:00–18:00",
    bestFor: "Lift ride · mostly downhill · short day",
    kidNote: "Very little ascent, but 367 m of descent can tire small legs. Take poles for the adult carrying the emergency snacks.",
    accessNote: "This is a one-way marked descent after the chairlift ride. Confirm the pedestrian route is open at the ticket office.",
    sourceLabel: "2026 Baqueira route list",
    sourceUrl: "https://as.com/deportes_accion/snow/baqueira-beret-en-verano-remontes-senderismo-btt-gastronomia-de-altura-hinchables-f202606-n/",
    trails: [],
    mapDestination: "Baqueira 1500, Baqueira, Spain",
    lat: 42.6996,
    lng: 0.9332,
    image: { src: "/media/hikes/dera-cascada.jpg", alt: "Gouache illustration of a descending alpine path beside Dera Cascada", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
    peakIds: ["mauberme"],
  },
  {
    id: "amitges",
    name: "Sant Maurici to the Amitges lakes",
    place: "Espot · National Park",
    eyebrow: "Only for confident young hikers",
    distance: 8.8,
    climb: 480,
    duration: "4 h 30",
    drive: 90,
    dayBudget: "9–10 h",
    start: "Estany de Sant Maurici 4×4 taxi stop",
    finish: "Same stop, after Estany de Ratera and Refugi d’Amitges",
    effort: "stretch",
    area: "park",
    lift: false,
    assistance: "4×4 shuttle from Espot",
    bestFor: "The hardest day · granite needles · mountain refuge",
    kidNote: "This is at the top of the children’s range. Ratera is a good turnaround; continue only if the four-year-old is still happy and the forecast is settled.",
    accessNote: "The official park guide rates the route low difficulty to Ratera and moderate beyond it. Keep strict taxi and weather margins.",
    sourceLabel: "Official park itinerary",
    sourceUrl: "https://parcsnaturals.gencat.cat/web/.content/Xarxa-de-parcs/aiguestortes/gaudeix-del-parc/guia-de-visita/Propostes-itineraris-per-dies/Pdf/itineraris_valls_aneu_cast11.pdf",
    trails: [{ label: "Wikiloc · Sant Maurici to Amitges", url: "https://www.wikiloc.com/hiking-trails/refugio-damitges-desde-el-estany-sant-maurici-p-n-de-aiguestortes-14692210" }],
    mapDestination: "Taxi Espot, Espot, Spain",
    lat: 42.5983,
    lng: 0.9856,
    image: { src: "/media/hikes/amitges.jpg", alt: "The Agulles d’Amitges granite needles above a blue alpine lake", credit: "Josep Renalias · CC BY-SA 3.0 · resized", creditUrl: "https://commons.wikimedia.org/wiki/File:Estany_Gran_d%27Amitges_i_Agulles_d%27Amitges.JPG" },
    peakIds: ["amitges-needles", "gran-encantat"],
  },
  {
    id: "gerber",
    name: "The three Gerber lakes",
    place: "La Peülla · National Park",
    eyebrow: "The close national-park choice",
    distance: 7,
    climb: 230,
    duration: "3 h",
    drive: 55,
    dayBudget: "5–6 h",
    start: "La Peülla car park on the C-28",
    finish: "Same place, after Estanyola, Estany Mitjà and Estany de Gerber",
    effort: "steady",
    area: "park",
    lift: false,
    bestFor: "Three lakes · no taxi · under an hour",
    kidNote: "There are stones and one brief steeper rise before the final lake, but the first two lakes provide natural shorter-day turnarounds.",
    accessNote: "Use the signed park trail from the La Peülla parking area, not the chairlift. Parking is limited, so an early start matters in August.",
    sourceLabel: "Official national-park route",
    sourceUrl: "https://www.miteco.gob.es/en/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/aiguestortes/guia-visitante/valle-colgado-gerber.html",
    trails: [
      { label: "Wikiloc · family track", url: "https://es.wikiloc.com/rutas-senderismo/la-peulla-estany-de-gerber-79902181" },
      { label: "AllTrails · Gerber valley", url: "https://www.alltrails.com/trail/spain/lleida/el-valle-de-gerber" },
    ],
    mapDestination: "Parking Peulla, Alt Aneu, Spain",
    lat: 42.6368,
    lng: 1.0123,
    image: { src: "/media/gerber.jpg", alt: "Estany de Gerber surrounded by granite slopes", credit: "Aimaras · CC BY-SA 3.0 · resized", creditUrl: "https://commons.wikimedia.org/wiki/File:Estany_Gerber.jpg" },
    peakIds: ["amitges-needles"],
  },
  {
    id: "estany-llong",
    name: "Planell d’Aigüestortes to Estany Llong",
    place: "Boí · National Park",
    eyebrow: "Boardwalks and a long lake",
    distance: 8.4,
    climb: 178,
    duration: "3 h 15",
    drive: 75,
    dayBudget: "7–8 h",
    start: "Planell d’Aigüestortes 4×4 taxi stop",
    finish: "Same stop, after Estany Llong",
    effort: "steady",
    area: "park",
    lift: false,
    assistance: "4×4 shuttle from Boí",
    bestFor: "Gentle gradient · meanders · refuge lunch",
    kidNote: "The easiest full-distance National Park day: a broad old track follows the Sant Nicolau river, with meadows, bridges and the refuge near the lake.",
    accessNote: "Drive to Boí and use the public 4×4 to Planell d’Aigüestortes. The figures here double the official one-way distance and add family margin.",
    sourceLabel: "Official Vall de Boí route",
    sourceUrl: "https://www.vallboi.cat/fr/route/plateau-daiguestortes-estany-llong",
    trails: [
      { label: "Wikiloc · family route", url: "https://www.wikiloc.com/hiking-trails/planell-daiguestortes-estany-llong-53166886" },
      { label: "AllTrails · Estany Llong", url: "https://www.alltrails.com/trail/spain/lleida/estany-llong-via-vall-de-sant-nicolau", note: "Some recordings start lower" },
    ],
    mapDestination: "Taxis Aiguestortes, Boi, Spain",
    lat: 42.5774,
    lng: 0.9581,
    image: { src: "/media/estany-llong.jpg", alt: "Estany Llong framed by pine forest and granite peaks", credit: "Xavi Troyano · CC BY-SA 4.0 · resized", creditUrl: "https://commons.wikimedia.org/wiki/File:Estany_Llong_vora_riuet.jpg" },
    peakIds: ["montardo"],
  },
];

export const activities: Activity[] = [
  {
    id: "aran-keeper",
    name: "Be an animal keeper for an afternoon",
    place: "Aran Park · Bossòst",
    drive: 25,
    age: "Both children · ages 3–11",
    duration: "2 h 30",
    category: "animals",
    headline: "Feed marmots, meet the mini-farm and learn how bears, lynx and wolves are cared for.",
    detail: "The closest match to an animal-care experience rather than a standard zoo visit. The published programme runs Monday and Thursday, 16:00–18:30; under-10s participate with a paying adult.",
    bookingNote: "Book at least 24 hours ahead and check the current calendar before planning the day.",
    sourceUrl: "https://www.aran-park.com/dans-la-peau-d-un-soigneur",
    mapDestination: "Aran Park, Bossost, Spain",
    lat: 42.7681,
    lng: 0.6715,
    image: { src: "/media/aran-park.jpg", alt: "Gouache illustration of deer, bear, wolf and a mountain bird in layered Pyrenean habitat", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
  },
  {
    id: "fauna-centre",
    name: "Otters, endangered mink & a conservation centre",
    place: "Centre de Fauna · El Pont de Suert",
    drive: 50,
    age: "Both children · family programme",
    duration: "1–2 h",
    category: "animals",
    headline: "A working recovery and breeding centre with guided visits designed for families.",
    detail: "The centre works with otters, critically endangered European mink, Montseny newts and native trout. It also runs seasonal nature trails and hands-on insect, spider and crayfish workshops.",
    bookingNote: "Reserve in advance and check the current workshop calendar.",
    sourceUrl: "https://www.turismealtaribagorca.cat/fr/nature/centre-de-faune/",
    mapDestination: "Centre de Fauna del Pont de Suert, Spain",
    lat: 42.4142,
    lng: 0.7408,
    image: { src: "/media/fauna-centre.jpg", alt: "Gouache illustration of an otter and threatened wetland wildlife in Pyrenean habitat", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
  },
  {
    id: "torrassa-kayak",
    name: "Kayak and water-play at Lake Torrassa",
    place: "La Guingueta d’Àneu",
    drive: 75,
    age: "Both in a family kayak",
    duration: "1–3 h",
    category: "water",
    headline: "Calm-water kayaking, canoes, pedalos and floating inflatables beneath the mountains.",
    detail: "Stable triple and quadruple kayaks can carry younger children in the middle seat, making this the best true paddling option for the whole family. No prior experience is required.",
    bookingNote: "A long-drive choice; pair it with the Espot/Sant Maurici side rather than making a second eastern journey.",
    sourceUrl: "https://www.aranexperience.com/en/kayak-canoe-rental-in-torrassa-lake.html",
    mapDestination: "RocRoi Lago de la Torrassa, La Guingueta d'Aneu, Spain",
    lat: 42.6044,
    lng: 1.1328,
    image: { src: "/media/torrassa.jpg", alt: "Gouache illustration of a family kayaking safely on calm Lake Torrassa", credit: "Original project illustration", creditUrl: "/sources#image-credits" },
  },
  {
    id: "palai-geu",
    name: "Pools and ice at Palai de Gèu",
    place: "Vielha",
    drive: 12,
    age: "Both children",
    duration: "2–3 h",
    category: "rain",
    headline: "A weather-proof reset with warm indoor pools, a summer outdoor pool and public ice sessions.",
    detail: "The easiest rainy-day escape from camp, with two heated indoor pools, an outdoor summer pool and a full-size ice rink with skate hire.",
    bookingNote: "Check the day’s public-swim and public-skating timetable; competition sessions can change access.",
    sourceUrl: "https://visitvielha.es/es/que-hacer/invierno-en-vielha/deporte-indoor---complejos-deportivos/palai-de-geu.html",
    mapDestination: "Palai de Geu, Vielha, Spain",
    lat: 42.6998,
    lng: 0.7952,
  },
  {
    id: "beret-play",
    name: "Beret summer play park",
    place: "Pla de Beret",
    drive: 45,
    age: "Both children",
    duration: "2–4 h",
    category: "play",
    headline: "Outdoor inflatables, an indoor play space, pumptrack practice and optional horse rides.",
    detail: "A current 2026 addition and an easy partner for the Clòt der Os chairlift hike. The play areas are aimed at younger children and run daily during the published summer opening period.",
    bookingNote: "Published hours are 10:00–18:00. Ask on arrival about horse rides and height rules for individual inflatables.",
    sourceUrl: "https://as.com/deportes_accion/snow/baqueira-beret-se-transforma-en-verano-en-un-paraiso-familiar-de-aventura-f202608-n/",
    mapDestination: "Pla de Beret, Naut Aran, Spain",
    lat: 42.7243,
    lng: 0.9627,
  },
  {
    id: "monnatura",
    name: "Wildlife tracking and planetarium",
    place: "MónNatura Pirineus · Son",
    drive: 80,
    age: "Both children · activities priced 3–12",
    duration: "2–4 h",
    category: "animals",
    headline: "Follow animal signs, try the interactive wildcat trail or stay for a planetarium and night sky session.",
    detail: "A high-quality environmental learning centre rather than an amusement park. It works best as an eastern-side add-on or a deliberate low-energy day.",
    bookingNote: "Activities run to a schedule and should be reserved; check which wildlife session falls on your chosen date.",
    sourceUrl: "https://monnaturapirineus.com/en/visits-and-activities/",
    mapDestination: "MonNatura Pirineus, Son, Spain",
    lat: 42.6218,
    lng: 1.0968,
  },
];

export const peaks: Peak[] = [
  {
    id: "gran-encantat",
    name: "Gran Encantat",
    elevation: 2748,
    lat: 42.56842,
    lng: 1.01484,
    note: "The iconic twin-spired mountain reflected in Estany de Sant Maurici.",
    sourceUrl: "https://www.peakbagger.com/peak.aspx?pid=28727",
    hikeIds: ["sant-maurici-ratera", "amitges"],
  },
  {
    id: "amitges-needles",
    name: "Agulles d’Amitges",
    elevation: 2661,
    lat: 42.603192,
    lng: 0.984417,
    note: "A dramatic pair of granite needles above the Amitges lakes.",
    sourceUrl: "https://www.wikidata.org/wiki/Q11904378",
    hikeIds: ["amitges", "sant-maurici-ratera", "gerber"],
  },
  {
    id: "montardo",
    name: "Montardo",
    elevation: 2833,
    lat: 42.633328,
    lng: 0.875353,
    note: "The grand pyramid above the Colomèrs and Valarties side of the valley.",
    sourceUrl: "https://www.feec.cat/activitats/50-cims-en-esquis/cim/montardo/",
    hikeIds: ["aigues", "seven-lakes", "naut-villages", "estany-llong"],
  },
  {
    id: "molieres",
    name: "Tuc de Molières",
    elevation: 3010,
    lat: 42.629479,
    lng: 0.698561,
    note: "A 3,000-metre skyline anchor at the head of the Molières valley.",
    sourceUrl: "https://www.feec.cat/activitats/100-cims/cim/tuc-de-molieres/",
    hikeIds: ["molieres", "artiga"],
  },
  {
    id: "montcorbison",
    name: "Montcorbison",
    elevation: 2173,
    lat: 42.707818,
    lng: 0.758684,
    note: "The wooded mountain immediately above Vielha and Bassa d’Oles.",
    sourceUrl: "https://www.feec.cat/activitats/100-cims/cim/montcorbison/",
    hikeIds: ["bassa-oles", "castiero", "camin-reiau"],
  },
  {
    id: "mauberme",
    name: "Tuc de Maubèrme",
    elevation: 2882,
    lat: 42.793697,
    lng: 0.917204,
    note: "A distinctive remote summit on the northern skyline of Beret and Varradòs.",
    sourceUrl: "https://commons.wikimedia.org/wiki/Category:Tuc_de_Maub%C3%A8rme",
    hikeIds: ["clot-os", "saut-pish", "dera-cascada"],
  },
  {
    id: "aneto",
    name: "Aneto / Maladeta massif",
    elevation: 3404,
    lat: 42.6311,
    lng: 0.657,
    note: "The highest skyline in the Pyrenees, seen from western and southern viewpoints in clear weather.",
    sourceUrl: "https://www.miteco.gob.es/en/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/ordesa/guia-visitante/geologia.html",
    hikeIds: ["artiga", "molieres", "porcingles"],
  },
];

export const topHikes = [
  "sant-maurici-ratera",
  "artiga",
  "molieres",
  "carlac",
  "aigues",
  "clot-os",
].map((id) => hikes.find((hike) => hike.id === id) as Hike);

export const mapItemCount = hikes.length
  + microAdventures.length
  + morningRuns.length
  + activities.length
  + usefulPlaces.length
  + peaks.length;

export const activityIcons: Record<ActivityCategory, string> = {
  animals: "🐾",
  water: "🛶",
  adventure: "🧗",
  rain: "⛸",
  play: "🎈",
};

export function effortLabel(effort: Effort, language: Language = "en") {
  if (effort === "gentle") return language === "es" ? "Fácil" : "Gentle";
  if (effort === "steady") return language === "es" ? "Moderada" : "Steady";
  return language === "es" ? "Exigente" : "Stretch";
}

export function driveLabel(minutes: number, language: Language = "en") {
  if (minutes === 0) return language === "es" ? "En el camping" : "At camp";
  if (minutes < 60) return `~${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `~${hours} h ${remainder} min` : `~${hours} h`;
}

export function directionsUrl(destination: string) {
  const params = new URLSearchParams({
    api: "1",
    origin: `${BASECAMP.lat},${BASECAMP.lng}`,
    destination,
    travelmode: "driving",
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
