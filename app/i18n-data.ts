import type { Activity, Hike, Peak, TrailLink } from "./data";
import type { Language } from "./i18n";

type HikeTranslation = Pick<Hike, "name" | "place" | "eyebrow" | "duration" | "dayBudget" | "start" | "finish" | "bestFor" | "kidNote" | "accessNote" | "sourceLabel"> & {
  assistance?: string;
  trails?: Array<Partial<Pick<TrailLink, "label" | "note">>>;
  imageAlt: string;
  imageCredit?: string;
};

type ActivityTranslation = Pick<Activity, "name" | "place" | "age" | "duration" | "headline" | "detail" | "bookingNote"> & { imageAlt?: string; imageCredit?: string };
type PeakTranslation = Pick<Peak, "name" | "note">;

export const activityHeroImageAlt: Record<Language, string> = {
  en: "Wildlife in a wooded habitat at Aran Park",
  es: "Ilustración en gouache de fauna pirenaica en el hábitat boscoso de Aran Park",
};

export const hikeEs: Record<string, HikeTranslation> = {
  artiga: {
    name: "Artiga de Lin y Uelhs deth Joèu", place: "Es Bòrdes", eyebrow: "Corta y con cascadas desde el principio", duration: "1 h", dayBudget: "2½–3½ h",
    start: "Aparcamiento / parada de acceso de Uelhs deth Joèu", finish: "El mismo punto, pasando por el refugio de Artiga", assistance: "Acceso regulado al valle",
    bestFor: "Primer día · cascadas · pícnic", kidNote: "Es corta y se puede recortar sin problema si los niños llegan cansados del viaje.",
    accessNote: "El acceso está regulado en verano. Consultad el aparcamiento en directo y seguid las indicaciones del tren o del personal al llegar.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · recorrido familiar" }], imageAlt: "Ilustración en gouache del agua clara cayendo entre caliza y bosque en Artiga de Lin", imageCredit: "Ilustración original del proyecto",
  },
  carlac: {
    name: "Bòsc de Carlac", place: "Bausen", eyebrow: "Un hayedo que parece de cuento", duration: "2 h", dayBudget: "3½–4½ h",
    start: "Aparcamiento del pueblo de Bausen", finish: "Bausen, por Coret de Pan", bestFor: "Sombra · bosque · una subida de verdad",
    kidNote: "Casi toda la subida se concentra en el bosque. Guardad una merienda para Coret de Pan.", accessNote: "La carretera final a Bausen es estrecha y con curvas; el sendero es una circular bien definida.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · recorrido circular" }], imageAlt: "Ilustración en gouache de un sendero sinuoso por el hayedo de Carlac", imageCredit: "Ilustración original del proyecto",
  },
  aigues: {
    name: "Aigües Tòrtes de Colomèrs", place: "Banhs de Tredòs", eyebrow: "Río, bosque y pasarelas", duration: "3 h", dayBudget: "5–6 h",
    start: "Aparcamiento de Banhs de Tredòs", finish: "El mismo punto, por Pònt dera Montanheta", assistance: "Taxi 4×4 opcional para avanzar por el valle",
    bestFor: "Día largo y fácil · arroyos · pícnic", kidNote: "Una caminata larga pero agradecida: poco desnivel, agua durante todo el recorrido y muchas paradas naturales.",
    accessNote: "El acceso a Aiguamòg está regulado. Esta circular sale de Banhs de Tredòs; no toméis por error el taxi hasta el inicio de los siete lagos.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · circular familiar" }, { label: "Komoot · vuelta de Colomèrs", note: "Variante diferente y más larga" }], imageAlt: "Ilustración en gouache de aguas trenzadas y una pasarela de madera en Aigües Tòrtes", imageCredit: "Ilustración original del proyecto",
  },
  molieres: {
    name: "Conangles y cascada de Molières", place: "Boca sur del túnel de Vielha", eyebrow: "Bastantes kilómetros sin una subida dura", duration: "2 h 30", dayBudget: "4½–5½ h",
    start: "Refugio / zona de pícnic de Conangles", finish: "El mismo punto, por el valle de Molières", bestFor: "Caminar bastante · cascada · bosque",
    kidNote: "La ruta que mejor encaja con su capacidad de 10 km y 300–500 m. Dad la vuelta en la cascada si el ritmo baja.", accessNote: "Aparcad junto a Conangles, al sur del túnel de Vielha. No sigáis la ruta mucho más dura a la cima del Tuc de Molières.", sourceLabel: "Ruta de turismo de Vielha",
    trails: [{ label: "Wikiloc · recorrido a la cascada" }], imageAlt: "Ilustración en gouache del amplio valle de Molières y su cascada", imageCredit: "Ilustración original del proyecto",
  },
  "clot-os": {
    name: "Lacs deth Clòt der Os", place: "Pla de Beret", eyebrow: "Telesilla a cuatro lagos alpinos", duration: "1 h 30", dayBudget: "4–5 h",
    start: "Estación superior del telesilla TSD Clòt der Os", finish: "El mismo punto; vuelta a Beret en telesilla", assistance: "TSD Clòt der Os · 10:00–18:00",
    bestFor: "Vistas alpinas · emoción del telesilla", kidNote: "El más pequeño puede necesitar ayuda en un corto tramo rocoso; el resto del circuito naranja es amable.",
    accessNote: "Esta ruta depende de la temporada de verano publicada por Baqueira. Comprad billete peatonal de ida y vuelta y confirmad la última bajada.", sourceLabel: "Ruta de verano de Baqueira",
    trails: [{ label: "Wikiloc · recorrido con telesilla" }], imageAlt: "Ilustración en gouache de una cadena de lagos alpinos en Clòt der Os", imageCredit: "Ilustración original del proyecto",
  },
  "sant-maurici-ratera": {
    name: "Sant Maurici, Ratera y Els Encantats", place: "Espot · Parque Nacional", eyebrow: "La que más nos apetece", duration: "3 h 30", dayBudget: "8–9 h",
    start: "Parada del taxi 4×4 en Estany de Sant Maurici", finish: "La misma parada, por la Cascada de Ratera y el Mirador de l’Estany", assistance: "Taxi 4×4 desde Espot",
    bestFor: "Gran Encantat · cascadas · un día inolvidable", kidNote: "Los dos picos de Els Encantats dominan el lago desde los primeros minutos. Un recorrido probado con niños marca 6,9 km y +303 m; dejad mucho margen para miradores y meriendas.",
    accessNote: "Es la única que pasa claramente de una hora en coche. Salid muy pronto, aparcad en Espot y usad el taxi 4×4 público. El mirador es un buen punto para decidir si seguir o volver.", sourceLabel: "Acceso oficial del parque",
    trails: [{ label: "Wikiloc · circular probada con niños" }, { label: "AllTrails · Sant Maurici–Ratera", note: "Variante más corta; comparad el mapa" }], imageAlt: "Estany de Sant Maurici bajo Els Encantats",
  },
  "naut-villages": {
    name: "Circular Gessa, Arties y Garòs", place: "Naut Aran", eyebrow: "Tres pueblos, dos orillas", duration: "2 h 30", dayBudget: "4–5 h",
    start: "Plaça Major de Gessa", finish: "Gessa, pasando por Arties y Garòs", bestFor: "Día nublado · cafés · paradas en pueblos",
    kidNote: "La forma más fácil de completar una buena distancia: poca subida y muchas distracciones en los pueblos.", accessNote: "La ruta cruza dos veces la C-28. Usad los pasos señalizados y llevad cerca al niño de cuatro años.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · circular por los pueblos" }], imageAlt: "Ilustración en gouache de un camino junto al río y pueblos de piedra en Naut Aran", imageCredit: "Ilustración original del proyecto",
  },
  "seven-lakes": {
    name: "Los siete lagos de Colomèrs", place: "Crotze de Colomèrs", eyebrow: "Solo para un día en que todos estén fuertes", duration: "5 h", dayBudget: "7–8 h",
    start: "Parada del taxi 4×4 de Montanheta", finish: "La misma parada, tras la circular amarilla", assistance: "Taxi 4×4 necesario desde Banhs de Tredòs",
    bestFor: "Mejor tiempo · familia con experiencia", kidNote: "La distancia es corta, pero el terreno alpino es lento y rocoso. Elegidla solo si los dos niños caminan con confianza en este tipo de terreno.",
    accessNote: "Dejad margen suficiente para el taxi de vuelta. Evitad la lluvia: el tramo estrecho junto a Estanh Major se vuelve resbaladizo.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · circular de los siete lagos" }, { label: "AllTrails · siete lagos" }], imageAlt: "Ilustración en gouache de lagos alpinos enlazados en el circo alto de Colomèrs", imageCredit: "Ilustración original del proyecto",
  },
  "mina-victoria": {
    name: "Circular de Mina Victòria", place: "Arres de Sus", eyebrow: "Ruinas mineras y lago de montaña", duration: "2 h 15", dayBudget: "3½–4½ h",
    start: "Arres de Sus", finish: "Arres de Sus, por Bassa d’Arres", assistance: "Acceso regulado a Bassa d’Arres", bestFor: "Historia · subida intensa · pícnic",
    kidNote: "Una subida compacta con maquinaria y restos mineros como motivación. La visita guiada al interior es una actividad aparte.", accessNote: "El acceso a Bassa d’Arres está regulado en verano; salid pronto y consultad el estado del aparcamiento.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · recorrido apto para niños" }], imageAlt: "Ilustración en gouache inspirada en una entrada minera histórica protegida sobre Arres", imageCredit: "Ilustración original del proyecto",
  },
  castiero: {
    name: "Pueblos ribereños de Castièro", place: "Vielha", eyebrow: "Pueblo, bosque y río", duration: "2 h 40", dayBudget: "3½–4½ h",
    start: "Plaza de la iglesia de Sant Miquèu, Vielha", finish: "La misma plaza, por Escunhau y Casarilh", bestFor: "Tiempo incierto · cerca del campamento",
    kidNote: "Una ruta de verdad sin entrar en un valle remoto; comida, baños y una salida fácil siempre quedan cerca.", accessNote: "Hay un cruce de la C-28 en Casarilh. El regreso, más soleado, puede sentirse caluroso por la tarde.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · circular de Castièro" }], imageAlt: "Ilustración en gouache de un camino boscoso, el río y un pueblo de piedra en Castièro", imageCredit: "Ilustración original del proyecto",
  },
  porcingles: {
    name: "Mineros y contrabandistas de Toran", place: "Porcingles · Canejan", eyebrow: "Caminos antiguos en el valle salvaje", duration: "2 h 30", dayBudget: "4–5 h",
    start: "Porcingles, señal del GR-211", finish: "Porcingles, por Canejan", bestFor: "Senderos tranquilos · historia · sombra",
    kidNote: "Distancia cómoda, aunque la piedra antigua resbala tras la lluvia. Los pueblos son paradas naturales para merendar.", accessNote: "Usad la circular de 6,2 km del mapa oficial, no el descenso lineal de Canejan a Pontaut.", sourceLabel: "Mapa senderista oficial",
    trails: [{ label: "Wikiloc · circular larga de Toran", note: "Más larga que esta ruta familiar" }], imageAlt: "Ilustración en gouache inspirada en un camino antiguo sobre el verde valle de Toran", imageCredit: "Ilustración original del proyecto",
  },
  "saut-pish": {
    name: "Saut deth Pish", place: "Ribèra de Varradòs", eyebrow: "Una cascada de 35 metros", duration: "1 h 20", dayBudget: "3–4 h",
    start: "Aparcamiento de Plan des Artiguetes", finish: "El mismo punto, por Barranc de Siesso", assistance: "Acceso regulado a Varradòs", bestFor: "Día corto · cascada · gran paisaje",
    kidNote: "Más aventura de la que sugieren los números: barandillas, piedras para cruzar y una vista cercana de la cascada.", accessNote: "La carretera es larga, estrecha y regulada en agosto. No sigáis por Còth de Varradòs con un coche normal.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · circular de la cascada" }], imageAlt: "Ilustración en gouache de los dos saltos de la cascada Saut deth Pish", imageCredit: "Ilustración original del proyecto",
  },
  "bassa-oles": {
    name: "Bassa d’Oles y Soquèro", place: "Bosque de Varicauba", eyebrow: "Para una mañana tranquila", duration: "50 min", dayBudget: "2½–3½ h",
    start: "Aparcamiento de Bassa d’Oles", finish: "El mismo punto, por Bòrda dera Vila", assistance: "Aparcamiento regulado", bestFor: "Día de recuperación · pícnic · fauna",
    kidNote: "Una circular sin presión con dos rampas breves. Añadid juego y pícnic en vez de perseguir kilómetros.", accessNote: "El aparcamiento está regulado en verano. La ruta larga a Montcorbison no es esta circular familiar.", sourceLabel: "Ruta oficial",
    trails: [{ label: "Wikiloc · lago y bosque" }], imageAlt: "Ilustración en gouache del lago resguardado entre el bosque de Bassa d’Oles", imageCredit: "Ilustración original del proyecto",
  },
  "camin-reiau": {
    name: "Camin Reiau desde Verneda", place: "Desde la puerta del camping", eyebrow: "Sin coche y con vuelta cuando queramos", duration: "2 h", dayBudget: "2–3 h",
    start: "Puerta del sendero de Camping Verneda", finish: "Camping Verneda; dad la vuelta hacia Aubèrt o Es Bòrdes", bestFor: "Sin coche · distancia flexible · sombra",
    kidNote: "Elegid vuestro propio punto de vuelta. El camino antiguo es ancho, sombreado y amable si la energía desaparece de repente.", accessNote: "El tramo oficial Aubèrt–Es Bòrdes pasa junto al camping. Preguntad en recepción qué dirección está más seca esa mañana.", sourceLabel: "Tramo de ruta oficial",
    trails: [{ label: "Wikiloc · Aubèrt a Es Bòrdes" }], imageAlt: "Ilustración en gouache inspirada en el amplio camino histórico del Camin Reiau", imageCredit: "Ilustración original del proyecto",
  },
  "dera-cascada": {
    name: "Descenso de Dera Cascada", place: "Baqueira 1500", eyebrow: "Subimos en telesilla, bajamos andando", duration: "1 h 15", dayBudget: "3–4 h",
    start: "Estación superior del telesilla TSD Bosque", finish: "Base de Baqueira 1500", assistance: "TSD Bosque · 10:00–18:00", bestFor: "Telesilla · casi todo bajada · día corto",
    kidNote: "Hay muy poca subida, pero 367 m de bajada cansan las piernas pequeñas. El adulto que lleve la merienda de emergencia puede usar bastones.", accessNote: "Es un descenso señalizado de una sola dirección tras subir en telesilla. Confirmad en taquilla que la ruta peatonal está abierta.", sourceLabel: "Lista de rutas Baqueira 2026",
    trails: [], imageAlt: "Ilustración en gouache de un sendero alpino que baja junto a Dera Cascada", imageCredit: "Ilustración original del proyecto",
  },
  amitges: {
    name: "De Sant Maurici a los lagos de Amitges", place: "Espot · Parque Nacional", eyebrow: "Solo para peques muy andarines", duration: "4 h 30", dayBudget: "9–10 h",
    start: "Parada del taxi 4×4 de Estany de Sant Maurici", finish: "La misma parada, tras Estany de Ratera y Refugi d’Amitges", assistance: "Taxi 4×4 desde Espot",
    bestFor: "El día más fuerte · agujas de granito · refugio", kidNote: "Está en el límite alto para los niños. Ratera es un buen punto de vuelta; seguid solo si el pequeño va contento y el tiempo sigue estable.",
    accessNote: "La guía oficial califica la ruta como fácil hasta Ratera y moderada después. Conservad márgenes estrictos para el taxi y el tiempo.", sourceLabel: "Itinerario oficial del parque",
    trails: [{ label: "Wikiloc · Sant Maurici a Amitges" }], imageAlt: "Las agujas de granito de Amitges sobre un lago alpino azul",
  },
  gerber: {
    name: "Los tres lagos de Gerber", place: "La Peülla · Parque Nacional", eyebrow: "El Parque Nacional a menos de una hora", duration: "3 h", dayBudget: "5–6 h",
    start: "Aparcamiento de La Peülla en la C-28", finish: "El mismo punto, tras Estanyola, Estany Mitjà y Estany de Gerber", bestFor: "Tres lagos · sin taxi · menos de una hora",
    kidNote: "Hay piedras y una breve subida más fuerte antes del último lago; los dos primeros permiten acortar el día de forma natural.", accessNote: "Usad el sendero señalizado del parque desde La Peülla, no el telesilla. Hay poco aparcamiento: en agosto conviene madrugar.", sourceLabel: "Ruta oficial del Parque Nacional",
    trails: [{ label: "Wikiloc · recorrido familiar" }, { label: "AllTrails · valle de Gerber" }], imageAlt: "Estany de Gerber rodeado de laderas de granito",
  },
  "estany-llong": {
    name: "De Planell d’Aigüestortes a Estany Llong", place: "Boí · Parque Nacional", eyebrow: "Pasarelas y un lago alargado", duration: "3 h 15", dayBudget: "7–8 h",
    start: "Parada del taxi 4×4 de Planell d’Aigüestortes", finish: "La misma parada, tras Estany Llong", assistance: "Taxi 4×4 desde Boí", bestFor: "Pendiente suave · meandros · comida en refugio",
    kidNote: "El día completo más fácil del Parque Nacional: una pista ancha sigue el río Sant Nicolau entre prados, puentes y el refugio junto al lago.", accessNote: "Conducid hasta Boí y tomad el 4×4 público a Planell d’Aigüestortes. Las cifras duplican la distancia oficial de ida y añaden margen familiar.", sourceLabel: "Ruta oficial de Vall de Boí",
    trails: [{ label: "Wikiloc · ruta familiar" }, { label: "AllTrails · Estany Llong", note: "Algunos recorridos empiezan más abajo" }], imageAlt: "Estany Llong entre pinos y cumbres de granito",
  },
};

export const activityEs: Record<string, ActivityTranslation> = {
  "aran-keeper": { name: "Ser cuidador de animales por una tarde", place: "Aran Park · Bossòst", age: "Los dos niños · 3–11 años", duration: "2 h 30", headline: "Alimentad marmotas, conoced la mini-granja y descubrid cómo cuidan a osos, linces y lobos.", detail: "Aquí los niños participan en algunas tareas de cuidado, no es solo una visita al parque. El programa publicado se hace lunes y jueves de 16:00 a 18:30; los menores de diez participan con un adulto de pago.", bookingNote: "Reservad con al menos 24 horas y consultad el calendario actual antes de organizar el día.", imageAlt: "Ilustración en gouache de ciervos, oso, lobo y un ave de montaña en distintos hábitats pirenaicos", imageCredit: "Ilustración original del proyecto" },
  "fauna-centre": { name: "Nutrias, visón amenazado y centro de conservación", place: "Centre de Fauna · El Pont de Suert", age: "Los dos niños · programa familiar", duration: "1–2 h", headline: "Un centro de recuperación y cría con visitas guiadas para familias.", detail: "Trabaja con nutrias, el visón europeo en peligro crítico, tritones del Montseny y truchas autóctonas. También organiza rutas de naturaleza y talleres de temporada sobre insectos, arañas y cangrejos.", bookingNote: "Reservad y consultad el calendario actual de talleres.", imageAlt: "Ilustración en gouache de una nutria y fauna amenazada de humedales pirenaicos", imageCredit: "Ilustración original del proyecto" },
  "torrassa-kayak": { name: "Kayak y juegos de agua en el lago de la Torrassa", place: "La Guingueta d’Àneu", age: "Los dos en un kayak familiar", duration: "1–3 h", headline: "Kayaks, canoas, hidropedales e hinchables en agua tranquila bajo las montañas.", detail: "Los kayaks triples y cuádruples permiten llevar a los pequeños en el asiento central: la mejor opción de remo para toda la familia. No hace falta experiencia.", bookingNote: "Es un trayecto largo; combinadlo con Espot/Sant Maurici en vez de hacer otro viaje al este.", imageAlt: "Ilustración en gouache de una familia remando con seguridad en las aguas tranquilas del lago de la Torrassa", imageCredit: "Ilustración original del proyecto" },
  "garona-rafting": { name: "Rafting familiar en el Garona", place: "Les → Pont de Rei", age: "Desde 6 años · solo el de seis", duration: "Unas 2 h", headline: "Ocho kilómetros de rápidos clase II–III con guía y equipo infantil.", detail: "Una gran opción para un adulto y el mayor. El pequeño de cuatro años no puede participar: tratadlo como actividad dividida.", bookingNote: "Depende del caudal; reservad y reconfirmad edad mínima y condiciones el día anterior." },
  naturaran: { name: "Circuitos de aventura NaturAran", place: "Les", age: "Desde 6 años y 135 cm", duration: "Unas 2 h 30", headline: "Cuerdas, puentes, escalada y una tirolina de 250 metros entre árboles.", detail: "Puede gustarle mucho al mayor si llega a la altura, pero este año no sirve para toda la familia: el circuito de menores de seis no abre en 2026.", bookingNote: "Abierto a diario en agosto, 10:30–13:30 y 16:30–20:30. Medid la altura antes de reservar." },
  "palai-geu": { name: "Piscinas y hielo en Palai de Gèu", place: "Vielha", age: "Los dos niños", duration: "2–3 h", headline: "Un plan a prueba de lluvia con piscinas cubiertas templadas, piscina de verano y sesiones de patinaje.", detail: "La escapada de lluvia más fácil desde el camping: dos piscinas interiores climatizadas, una exterior y una pista de hielo con alquiler de patines.", bookingNote: "Consultad el horario diario de baño y patinaje público; las competiciones pueden cambiar el acceso." },
  "beret-play": { name: "Parque de juegos de verano de Beret", place: "Pla de Beret", age: "Los dos niños", duration: "2–4 h", headline: "Hinchables al aire libre, zona interior, pumptrack y paseos a caballo opcionales.", detail: "Es nuevo en 2026 y queda junto a la ruta en telesilla del Clòt der Os. Las zonas de juego están pensadas para pequeños y abren a diario durante el periodo de verano publicado.", bookingNote: "Horario publicado: 10:00–18:00. Preguntad allí por caballos y límites de altura." },
  monnatura: { name: "Rastreo de fauna y planetario", place: "MónNatura Pirineus · Son", age: "Los dos niños · precio infantil 3–12", duration: "2–4 h", headline: "Seguid huellas, probad la ruta interactiva del gato montés o quedaos para el planetario y el cielo nocturno.", detail: "Es un centro de aprendizaje ambiental, no un parque de atracciones. Encaja como complemento en el lado este o como día tranquilo.", bookingNote: "Las actividades tienen horario y requieren reserva; mirad qué sesión de fauna coincide con vuestra fecha." },
};

export const peakEs: Record<string, PeakTranslation> = {
  "gran-encantat": { name: "Gran Encantat", note: "La icónica montaña de dos puntas reflejada en Estany de Sant Maurici." },
  "amitges-needles": { name: "Agulles d’Amitges", note: "Dos espectaculares agujas de granito sobre los lagos de Amitges." },
  montardo: { name: "Montardo", note: "La gran pirámide sobre Colomèrs y el lado de Valarties." },
  molieres: { name: "Tuc de Molières", note: "Una referencia de 3.000 metros al fondo del valle de Molières." },
  montcorbison: { name: "Montcorbison", note: "La montaña boscosa justo sobre Vielha y Bassa d’Oles." },
  mauberme: { name: "Tuc de Maubèrme", note: "Una cima remota y muy reconocible en el horizonte norte de Beret y Varradòs." },
  aneto: { name: "Macizo de Aneto / Maladeta", note: "El horizonte más alto de los Pirineos, visible con cielo claro desde miradores occidentales y meridionales." },
};

export function localizeHike(hike: Hike, language: Language): Hike {
  if (language === "en") return hike;
  const copy = hikeEs[hike.id];
  return {
    ...hike,
    ...copy,
    image: { ...hike.image, alt: copy.imageAlt, credit: copy.imageCredit ?? hike.image.credit },
    trails: hike.trails.map((trail, index) => ({ ...trail, ...copy.trails?.[index] })),
  };
}

export function localizeActivity(activity: Activity, language: Language): Activity {
  if (language === "en") return activity;
  const copy = activityEs[activity.id];
  return { ...activity, ...copy, image: activity.image ? { ...activity.image, alt: copy.imageAlt ?? activity.image.alt, credit: copy.imageCredit ?? activity.image.credit } : undefined };
}

export function localizePeak(peak: Peak, language: Language): Peak {
  return language === "es" ? { ...peak, ...peakEs[peak.id] } : peak;
}
