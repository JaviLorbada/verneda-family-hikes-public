import type { Language } from "../i18n";

export type Words = { en: string; es: string };
export type ToolKey = "binoculars" | "magnifier" | "torch" | "camera" | "map" | "water" | "snack" | "raincoat" | "ticket";
export type DiscoveryType = "lake" | "waterfall" | "viewpoint" | "animal" | "tree" | "cave" | "village" | "mine" | "lift" | "bridge" | "flower" | "river";

export type MazeDiscovery = {
  id: string;
  type: DiscoveryType;
  icon: string;
  title: Words;
  reveal: Words;
  fact: Words;
  tool: ToolKey;
};

export type MazeMission = {
  hikeId: string;
  guide: Words;
  guideIcon: string;
  badge: Words;
  badgeIcon: string;
  call: Words;
  story: Words;
  accent: string;
  discoveries: MazeDiscovery[];
};

export type TrailTool = {
  icon: string;
  name: Words;
  use: Words;
};

export const words = (en: string, es: string): Words => ({ en, es });
export const say = (copy: Words, language: Language) => copy[language];

export const trailTools: Record<ToolKey, TrailTool> = {
  binoculars: { icon: "🔭", name: words("Binoculars", "Prismáticos"), use: words("Bring faraway peaks and animals close without leaving the path.", "Acercan cumbres y animales lejanos sin salir del sendero.") },
  magnifier: { icon: "🔎", name: words("Explorer lens", "Lupa exploradora"), use: words("Spot tiny tracks, leaves and virtual berries—look, never pick or taste.", "Descubre huellas, hojas y frutos virtuales: mira, nunca recojas ni pruebes.") },
  torch: { icon: "🔦", name: words("Cave torch", "Linterna de cuevas"), use: words("Shine a safe light on caves and nearby trick paths without going inside.", "Ilumina cuevas y desvíos con trampa sin entrar en ningún hueco.") },
  camera: { icon: "📸", name: words("Memory camera", "Cámara de recuerdos"), use: words("Collect a picture or a memory while leaving the real treasure wild.", "Colecciona una foto o un recuerdo y deja el tesoro real en la naturaleza.") },
  map: { icon: "🗺️", name: words("Trail map", "Mapa de ruta"), use: words("Find the next turn and help the grown-up keep the team on route.", "Encuentra el siguiente giro y ayuda al adulto a seguir la ruta.") },
  water: { icon: "💧", name: words("Water bottle", "Botella de agua"), use: words("A sip powers the explorer; mountain water is not for drinking untreated.", "Un sorbo da energía; el agua de montaña no se bebe sin tratar.") },
  snack: { icon: "🥪", name: words("Adventure snack", "Merienda de aventura"), use: words("Refuel at a safe pause point and carry every wrapper home.", "Recarga fuerzas en un lugar seguro y llévate todos los envoltorios.") },
  raincoat: { icon: "🌧️", name: words("Rain shell", "Chubasquero"), use: words("A light shield for quick mountain showers and cool wind.", "Un escudo ligero para chubascos rápidos y viento fresco.") },
  ticket: { icon: "🎟️", name: words("Magic travel ticket", "Billete de viaje mágico"), use: words("For the chairlift or mountain taxi that starts this adventure.", "Para el telesilla o taxi de montaña que inicia la aventura.") },
};

const d = (
  id: string,
  type: DiscoveryType,
  icon: string,
  titleEn: string,
  titleEs: string,
  revealEn: string,
  revealEs: string,
  factEn: string,
  factEs: string,
  tool: ToolKey,
): MazeDiscovery => ({ id, type, icon, title: words(titleEn, titleEs), reveal: words(revealEn, revealEs), fact: words(factEn, factEs), tool });

const baseMazeMissions: MazeMission[] = [
  {
    hikeId: "sant-maurici-ratera",
    guide: words("Marmi the Marmot", "Marmi la Marmota"), guideIcon: "🦫",
    badge: words("Encantats Explorer", "Explorador de Els Encantats"), badgeIcon: "⛰️", accent: "#2e89a7",
    call: words("Wake the two stone giants", "Despierta a los dos gigantes de piedra"),
    story: words("Guide your little hiker from Sant Maurici through the secrets beneath Els Encantats.", "Guía a tu pequeño senderista desde Sant Maurici por los secretos que esconden Els Encantats."),
    discoveries: [
      d("mirror", "lake", "🪞", "The mountain mirror", "El espejo de la montaña", "Sant Maurici is holding an upside-down mountain in its still water.", "Sant Maurici guarda una montaña boca abajo en sus aguas tranquilas.", "Reflections are sharpest when the lake is calm and the sun is low.", "Los reflejos son más nítidos cuando el lago está tranquilo y el sol está bajo.", "camera"),
      d("ratera", "waterfall", "💦", "Ratera’s silver ribbon", "La cinta plateada de Ratera", "The hidden roar is Cascada de Ratera, tumbling between two mountain lakes.", "El rugido secreto es la Cascada de Ratera, que salta entre dos lagos.", "Fast water stays powerful even when nearby rocks look dry.", "El agua rápida sigue siendo potente aunque las rocas cercanas parezcan secas.", "water"),
      d("encantats", "viewpoint", "⛰️", "The twin mountain teeth", "Los dos dientes de montaña", "Gran Encantat and Petit Encantat are guarding the lake.", "Gran Encantat y Petit Encantat vigilan el lago.", "Gran Encantat rises to 2,748 metres—one of the Pyrenees’ great silhouettes.", "Gran Encantat alcanza 2.748 metros, una gran silueta de los Pirineos.", "binoculars"),
      d("marmot-home", "cave", "🕳️", "A marmot’s mountain door", "La puerta de una marmota", "A quiet burrow can be a bedroom, nursery and storm shelter.", "Una madriguera tranquila puede ser dormitorio, guardería y refugio.", "Marmots whistle to warn their family, so quiet feet help you hear them.", "Las marmotas silban para avisar a su familia; los pasos silenciosos ayudan a oírlas.", "magnifier"),
    ],
  },
  {
    hikeId: "artiga",
    guide: words("Joèu the Water Dragon", "Joèu el Dragón de Agua"), guideIcon: "🐉",
    badge: words("Waterfall Whisperer", "Susurrador de Cascadas"), badgeIcon: "💧", accent: "#2b9d74",
    call: words("Follow the river through the mountain", "Sigue el río a través de la montaña"),
    story: words("Joèu disappeared underground. Solve the green maze and find where the water returns.", "Joèu desapareció bajo tierra. Resuelve el laberinto verde y descubre dónde regresa el agua."),
    discoveries: [
      d("underground", "waterfall", "🌊", "The river returns", "Regresa el río", "Icy water bursts from the mountain at Uelhs deth Joèu.", "El agua helada brota de la montaña en Uelhs deth Joèu.", "The water travelled underground through limestone from the Aneto glacier area.", "El agua viajó bajo tierra por la caliza desde la zona glaciar del Aneto.", "water"),
      d("dragon-bridge", "bridge", "🌉", "The dragon bridge", "El puente del dragón", "You crossed above the racing water with careful feet.", "Has cruzado sobre el agua veloz con pasos cuidadosos.", "A bridge is a brilliant listening post when an adult is holding your hand.", "Un puente es un gran puesto de escucha con un adulto de la mano.", "map"),
      d("raspberry", "flower", "🫐", "The ruby forest treasure", "El tesoro rojo del bosque", "A virtual wild raspberry joins your collection; the real ones stay for wildlife.", "Una frambuesa silvestre virtual entra en tu colección; las reales se quedan para la fauna.", "Not every bright berry is edible. Never pick or taste one without expert certainty.", "No todos los frutos brillantes son comestibles. Nunca recojas ni pruebes uno sin total seguridad.", "magnifier"),
      d("moss-home", "cave", "🏡", "The mossy miniature home", "La casita de musgo", "A hollow root has become a tiny forest apartment block.", "Una raíz hueca se ha convertido en un pequeño bloque de pisos del bosque.", "Dead wood shelters beetles, fungi, mice and salamanders, so leave it in place.", "La madera muerta refugia escarabajos, hongos, ratones y salamandras; déjala en su sitio.", "camera"),
    ],
  },
  {
    hikeId: "molieres",
    guide: words("Pica the Pine Marten", "Pica la Marta"), guideIcon: "🐿️",
    badge: words("Valley Adventurer", "Aventurero del Valle"), badgeIcon: "🌲", accent: "#72934b",
    call: words("Cross the forest to the roaring valley", "Cruza el bosque hasta el valle rugiente"),
    story: words("One secret is below your boots, one above your head and two at the wild valley’s end.", "Un secreto está bajo tus botas, otro sobre tu cabeza y dos al fondo del valle salvaje."),
    discoveries: [
      d("giant-pine", "tree", "🌲", "The two-arm pine", "El pino de dos brazos", "This giant pine is a vertical neighbourhood from roots to nests.", "Este pino gigante es un barrio vertical desde las raíces hasta los nidos.", "Compare trunks without scratching bark or leaving the marked path.", "Compara troncos sin rayar la corteza ni salir del camino marcado.", "magnifier"),
      d("pinecone", "tree", "🌰", "The forest spiral code", "El código en espiral del bosque", "A fallen pinecone reveals spirals turning left and right.", "Una piña caída revela espirales que giran a izquierda y derecha.", "Pinecone scales open in dry air and close when the air is damp.", "Las escamas de la piña se abren con aire seco y se cierran con humedad.", "magnifier"),
      d("falls", "waterfall", "💦", "Molières’ white curtain", "La cortina blanca de Molières", "The growing roar has become a white curtain between rock and forest.", "El rugido creciente se ha convertido en una cortina blanca entre roca y bosque.", "This waterfall carries snowmelt from the high Molières basin.", "Esta cascada lleva el deshielo desde la alta cuenca de Molières.", "water"),
      d("crown", "viewpoint", "🏔️", "The 3,000-metre crown", "La corona de 3.000 metros", "The rocky crown ahead is Tuc de Molières.", "La corona rocosa del fondo es el Tuc de Molières.", "The summit reaches 3,010 metres; learning its shape is already an expedition.", "La cima alcanza 3.010 metros; aprender su forma ya es una expedición.", "binoculars"),
    ],
  },
  {
    hikeId: "carlac",
    guide: words("Fina the Forest Fox", "Fina la Zorra del Bosque"), guideIcon: "🦊",
    badge: words("Forest Fox", "Zorro del Bosque"), badgeIcon: "🍃", accent: "#8b7046",
    call: words("Open the storybook forest", "Abre el bosque de cuento"),
    story: words("Carlac hides doors, dragons and a sudden window to the mountains.", "Carlac esconde puertas, dragones y una ventana repentina hacia las montañas."),
    discoveries: [
      d("beech", "tree", "🍃", "The wavy-edged leaf", "La hoja de borde ondulado", "A fallen beech leaf is Carlac’s green calling card.", "Una hoja de haya caída es la tarjeta verde de Carlac.", "Beech shade can keep the forest floor much cooler than open slopes.", "La sombra de las hayas mantiene el suelo mucho más fresco que las laderas abiertas.", "magnifier"),
      d("dragon-root", "tree", "🐲", "The dragon root", "La raíz dragón", "A twisting root has turned into your very own forest dragon.", "Una raíz retorcida se ha convertido en tu propio dragón del bosque.", "Roots anchor trees on steep ground and share water through hidden fungi.", "Las raíces sujetan árboles en pendientes y comparten agua mediante hongos ocultos.", "camera"),
      d("forest-door", "cave", "🕳️", "The no-knocking door", "La puerta donde no se llama", "A tiny dark doorway may shelter a mouse, beetle, lizard or bird.", "Una puerta oscura diminuta puede refugiar un ratón, escarabajo, lagarto o pájaro.", "Animal homes are watched from a distance—never put fingers inside.", "Las casas de animales se miran desde lejos; nunca metas los dedos.", "magnifier"),
      d("coret", "viewpoint", "🌄", "The forest window", "La ventana del bosque", "Coret de Pan opens a bright window beyond the green tunnel.", "Coret de Pan abre una ventana luminosa tras el túnel verde.", "Clearings are good places to watch butterflies and circling birds.", "Los claros son buenos lugares para observar mariposas y aves en círculos.", "binoculars"),
    ],
  },
  {
    hikeId: "aigues",
    guide: words("Berta the Brook Frog", "Berta la Rana del Arroyo"), guideIcon: "🐸",
    badge: words("River Ranger", "Guardián del Río"), badgeIcon: "〰️", accent: "#2d9ab0",
    call: words("Map the river with a thousand bends", "Dibuja el río de las mil curvas"),
    story: words("The water refuses to travel straight. Help Berta complete her twisty map.", "El agua se niega a avanzar recta. Ayuda a Berta a completar su mapa serpenteante."),
    discoveries: [
      d("boardwalk", "bridge", "🪵", "The floating forest path", "El camino flotante del bosque", "The boardwalk carries your boots over a delicate wet meadow.", "La pasarela lleva tus botas sobre un prado húmedo delicado.", "Boardwalks protect wet ground; walk in single file and pass only at wide points.", "Las pasarelas protegen el terreno húmedo; camina en fila y adelanta solo en zonas anchas.", "map"),
      d("bends", "river", "〰️", "Three impossible bends", "Tres curvas imposibles", "You mapped three meanders where the river changes its mind.", "Has dibujado tres meandros donde el río cambia de idea.", "Slow water bends when the ground is nearly flat.", "El agua lenta serpentea cuando el terreno es casi plano.", "camera"),
      d("dragonfly", "animal", "🦋", "The winged nursery", "La guardería con alas", "A dragonfly patrols the calm edge like a tiny helicopter.", "Una libélula patrulla la orilla tranquila como un helicóptero diminuto.", "Dragonflies begin life underwater and can fly forwards, backwards and sideways.", "Las libélulas empiezan bajo el agua y vuelan hacia delante, atrás y de lado.", "binoculars"),
      d("blue-pantry", "flower", "🫐", "The bird’s blue pantry", "La despensa azul de los pájaros", "A virtual berry joins your pack while the real fruit feeds mountain animals.", "Un fruto virtual entra en tu mochila mientras los reales alimentan a los animales.", "The game is spotting, never picking or tasting wild fruit.", "El juego consiste en observar, nunca recoger ni probar frutos silvestres.", "magnifier"),
    ],
  },
  {
    hikeId: "clot-os",
    guide: words("Nèu the Sky Bird", "Nèu el Pájaro del Cielo"), guideIcon: "🦅",
    badge: words("High-Sky Rider", "Jinete del Cielo"), badgeIcon: "🚡", accent: "#6f77bd",
    call: words("Fly to the secret lakes", "Vuela hasta los lagos secretos"),
    story: words("Begin in a flying chair, then weave between lakes, clouds and a faraway king.", "Empieza en una silla voladora y serpentea entre lagos, nubes y un rey lejano."),
    discoveries: [
      d("chair", "lift", "🚡", "The flying chair", "La silla voladora", "Your feet left the ground and the high country floated closer.", "Tus pies dejaron el suelo y la alta montaña se acercó flotando.", "Sit back, use the safety bar when told and secure every loose item.", "Siéntate atrás, usa la barra cuando te indiquen y asegura cada objeto suelto.", "ticket"),
      d("four-lakes", "lake", "4️⃣", "The four blue secrets", "Los cuatro secretos azules", "Four alpine lakes each hold a different piece of sky.", "Cuatro lagos alpinos guardan un trozo distinto de cielo.", "Depth, rock, plants, cloud and sunlight can change a lake’s colour.", "La profundidad, roca, plantas, nubes y luz cambian el color de un lago.", "camera"),
      d("cloud-shadow", "viewpoint", "☁️", "The racing mountain shadow", "La sombra que corre por la montaña", "You caught a cloud’s dark twin racing over the grass.", "Has atrapado a la gemela oscura de una nube corriendo sobre la hierba.", "Fast-growing dark clouds tell grown-ups to recheck the weather.", "Las nubes oscuras que crecen rápido avisan a los adultos de revisar el tiempo.", "raincoat"),
      d("mauberme", "viewpoint", "🔭", "The far mountain king", "El rey lejano de las montañas", "Tuc de Maubèrme rises on the northern skyline.", "El Tuc de Maubèrme se alza en el horizonte norte.", "Clear air can make a summit look close even when it is many kilometres away.", "El aire limpio hace que una cima parezca cercana aunque esté a kilómetros.", "binoculars"),
    ],
  },
  {
    hikeId: "naut-villages",
    guide: words("Tico the Bell Bird", "Tico el Pájaro Campana"), guideIcon: "🐦",
    badge: words("Village Pathfinder", "Explorador de Pueblos"), badgeIcon: "🔔", accent: "#bd7547",
    call: words("Ring the three village bells", "Haz sonar las tres campanas"),
    story: words("Cross two riverbanks and collect the stone secrets of Gessa, Arties and Garòs.", "Cruza las dos orillas y reúne los secretos de piedra de Gessa, Arties y Garòs."),
    discoveries: [
      d("gessa-fountain", "village", "⛲", "The cold stone fountain", "La fuente de piedra fría", "The village fountain is your first old-stone landmark.", "La fuente del pueblo es tu primera señal de piedra antigua.", "Decorated fountains once helped people and animals share mountain water.", "Las fuentes decoradas ayudaban a personas y animales a compartir agua de montaña.", "camera"),
      d("arties-bell", "village", "🔔", "The bell above Arties", "La campana sobre Arties", "A church tower rises above slate roofs like a village compass.", "Una torre se alza sobre los tejados de pizarra como una brújula del pueblo.", "Listen for the bell without entering roads or private courtyards.", "Escucha la campana sin entrar en carreteras ni patios privados.", "map"),
      d("garona-bridge", "bridge", "🌉", "The two-bank bridge", "El puente de las dos orillas", "You crossed the Garona and changed sides of the valley.", "Has cruzado el Garona y cambiado de lado del valle.", "Count careful steps while an adult leads at every road crossing.", "Cuenta pasos con cuidado mientras un adulto guía en cada cruce.", "map"),
      d("montardo-view", "viewpoint", "🏔️", "Montardo over the rooftops", "Montardo sobre los tejados", "A high peak appears beyond the stone villages.", "Una gran cima aparece más allá de los pueblos de piedra.", "Binoculars can separate the summit shape from nearby ridges.", "Los prismáticos ayudan a separar la cima de las crestas cercanas.", "binoculars"),
    ],
  },
  {
    hikeId: "seven-lakes",
    guide: words("Lumi the Lake Sprite", "Lumi el Duende del Lago"), guideIcon: "🧚",
    badge: words("Seven-Lake Seeker", "Buscador de Siete Lagos"), badgeIcon: "💎", accent: "#467db6",
    call: words("Thread the necklace of seven lakes", "Enhebra el collar de siete lagos"),
    story: words("Lumi dropped a blue necklace among the granite. Recover its magic pieces on the way.", "Lumi perdió un collar azul entre el granito. Recupera sus piezas mágicas por el camino."),
    discoveries: [
      d("major-lake", "lake", "💎", "The first blue jewel", "La primera joya azul", "Estanh Major becomes the first shining bead on your lake necklace.", "Estanh Major se convierte en la primera cuenta brillante de tu collar.", "High lakes are cold and fragile; admire them from the marked trail.", "Los lagos altos son fríos y frágiles; admíralos desde la ruta marcada.", "camera"),
      d("granite-cairn", "viewpoint", "🪨", "The granite trail tower", "La torre de granito", "A stone marker confirms that your team is still on the yellow route.", "Una señal de piedra confirma que el equipo sigue en la ruta amarilla.", "Use official paint and signs; never build extra cairns that can confuse walkers.", "Usa marcas y señales oficiales; no construyas hitos que puedan confundir.", "map"),
      d("frog-pool", "animal", "🐸", "The tiny lake guardian", "El pequeño guardián del lago", "A virtual frog guards the calm shallows.", "Una rana virtual vigila las aguas tranquilas.", "Watch amphibians without touching them or stepping into their wet home.", "Observa anfibios sin tocarlos ni entrar en su hogar húmedo.", "binoculars"),
      d("granite-cave", "cave", "🪨", "The granite giant’s cave", "La cueva del gigante de granito", "A dark gap under huge boulders looks like a giant’s secret bedroom.", "Un hueco oscuro bajo grandes bloques parece el dormitorio secreto de un gigante.", "Caves and rock gaps are look-only discoveries; stay on the route and never crawl inside.", "Las cuevas y huecos se miran desde fuera; sigue la ruta y no entres.", "magnifier"),
    ],
  },
  {
    hikeId: "mina-victoria",
    guide: words("Vicky the Mine Bat", "Vicky la Murciélaga Minera"), guideIcon: "🦇",
    badge: words("Mountain Time Traveller", "Viajero del Tiempo"), badgeIcon: "⛏️", accent: "#9a6b3f",
    call: words("Recover the miners’ lost map", "Recupera el mapa perdido de los mineros"),
    story: words("Old wheels, dark doorways and a mountain pond hide above Arres de Sus.", "Ruedas antiguas, puertas oscuras y una laguna se esconden sobre Arres de Sus."),
    discoveries: [
      d("mine-wheel", "mine", "⚙️", "The sleeping iron wheel", "La rueda de hierro dormida", "An old piece of mining machinery wakes in your virtual collection.", "Una antigua máquina minera despierta en tu colección virtual.", "Historic equipment is admired without climbing or pulling on it.", "La maquinaria histórica se observa sin trepar ni tirar de ella.", "camera"),
      d("mine-mouth", "cave", "⛏️", "The mountain’s locked door", "La puerta cerrada de la montaña", "A dark mine entrance tells a story of work beneath the rock.", "Una entrada oscura cuenta una historia de trabajo bajo la roca.", "Mine entry belongs only to an authorised guided visit—never enter alone.", "Solo se entra en una mina con visita guiada autorizada; nunca por cuenta propia.", "map"),
      d("bassa-arres", "lake", "🦆", "The miners’ mountain pond", "La laguna de los mineros", "Bassa d’Arres offers a quiet blue pause after the climb.", "Bassa d’Arres ofrece una pausa azul y tranquila tras la subida.", "Small ponds can shelter insects, frogs and visiting birds.", "Las lagunas pequeñas refugian insectos, ranas y aves visitantes.", "binoculars"),
      d("history-view", "viewpoint", "🏘️", "The village far below", "El pueblo allá abajo", "Arres now looks tiny beneath the old miners’ path.", "Arres parece diminuto bajo el antiguo camino minero.", "A snack at a safe viewpoint turns climbing into a time-travel picnic.", "Una merienda en un mirador seguro convierte la subida en un pícnic temporal.", "snack"),
    ],
  },
  {
    hikeId: "castiero",
    guide: words("Mèu the Map Mouse", "Mèu el Ratón del Mapa"), guideIcon: "🐭",
    badge: words("River-Village Ranger", "Guardián de Río y Pueblos"), badgeIcon: "🗺️", accent: "#5d8d77",
    call: words("Find the secret path out of Vielha", "Encuentra el camino secreto desde Vielha"),
    story: words("Church stones, woodland and river clues lead through the Castièro villages.", "Piedras de iglesia, bosque y pistas del río guían por los pueblos de Castièro."),
    discoveries: [
      d("sant-miqueu", "village", "⛪", "The tall stone compass", "La brújula alta de piedra", "Sant Miquèu’s tower marks the beginning of your expedition.", "La torre de Sant Miquèu marca el comienzo de tu expedición.", "A fixed landmark helps explorers remember which way is home.", "Una señal fija ayuda a recordar el camino de vuelta.", "map"),
      d("woodland-track", "animal", "🐾", "The paw-print crossing", "El cruce de huellas", "Tiny tracks cross the woodland path before disappearing.", "Unas huellas diminutas cruzan el camino y desaparecen.", "Photograph or draw tracks; never follow wildlife away from the trail.", "Fotografía o dibuja huellas; nunca sigas animales fuera del camino.", "magnifier"),
      d("river-stop", "river", "🏞️", "The Garona listening bend", "La curva sonora del Garona", "The river changes its song beside the villages.", "El río cambia de canción junto a los pueblos.", "Fast, slow and splashing water each make a different sound.", "El agua rápida, lenta y saltarina produce sonidos distintos.", "water"),
      d("montcorbison", "viewpoint", "🔭", "Montcorbison’s shoulder", "El hombro de Montcorbison", "The familiar mountain above Vielha appears between the trees.", "La montaña familiar sobre Vielha aparece entre los árboles.", "Learning one skyline shape makes every later viewpoint easier to recognise.", "Aprender una silueta ayuda a reconocerla desde otros miradores.", "binoculars"),
    ],
  },
  {
    hikeId: "porcingles",
    guide: words("Toran the Trail Cat", "Toran el Gato del Sendero"), guideIcon: "🐈",
    badge: words("Secret-Path Scout", "Explorador de Caminos Secretos"), badgeIcon: "🧭", accent: "#667d4e",
    call: words("Carry the message through Toran", "Lleva el mensaje por Toran"),
    story: words("Old paths once used by miners and smugglers twist between forest and stone villages.", "Viejos caminos de mineros y contrabandistas serpentean entre bosque y pueblos de piedra."),
    discoveries: [
      d("stone-wall", "village", "🧱", "The whispering stone wall", "El muro de piedra que susurra", "A dry-stone wall points along the old mountain route.", "Un muro de piedra seca señala la antigua ruta de montaña.", "Dry walls stand through careful stacking, without cement holding every gap.", "Los muros secos se sostienen apilando piedras con cuidado, sin cemento en cada hueco.", "magnifier"),
      d("smuggler-gap", "cave", "🕯️", "The look-only hiding place", "El escondite que solo se mira", "A shadowy rock gap makes a perfect imaginary message hideout.", "Un hueco oscuro parece un escondite perfecto para un mensaje imaginario.", "The real trail stays outside; rock holes may be unstable or occupied by animals.", "La ruta real sigue fuera; los huecos pueden ser inestables o estar ocupados.", "camera"),
      d("hoofprint", "animal", "🐐", "The mountain hoofprint", "La huella de montaña", "A split hoofprint crosses the muddy edge of the path.", "Una huella de pezuña partida cruza el barro junto al camino.", "A magnifier helps compare track shape without touching droppings or nests.", "Una lupa ayuda a comparar huellas sin tocar excrementos ni nidos.", "magnifier"),
      d("toran-balcony", "viewpoint", "🌄", "The wild-valley balcony", "El balcón del valle salvaje", "The quiet Toran valley opens below the historic path.", "El tranquilo valle de Toran se abre bajo el camino histórico.", "Cloud and rain can make old stone slippery, so grown-ups choose the turnaround.", "Las nubes y lluvia vuelven resbaladiza la piedra; el adulto decide cuándo regresar.", "raincoat"),
    ],
  },
  {
    hikeId: "saut-pish",
    guide: words("Pish the Spray Otter", "Pish la Nutria de la Bruma"), guideIcon: "🦦",
    badge: words("Waterfall Hero", "Héroe de la Cascada"), badgeIcon: "💦", accent: "#3a8eb1",
    call: words("Catch the giant waterfall’s rainbow", "Atrapa el arcoíris de la gran cascada"),
    story: words("Follow the spray through a short maze of bridges, stones and forest.", "Sigue la bruma por un laberinto corto de puentes, piedras y bosque."),
    discoveries: [
      d("lower-spray", "waterfall", "🌈", "The rainbow mist", "La bruma arcoíris", "Sunlight paints a tiny rainbow in the drifting spray.", "La luz pinta un pequeño arcoíris en la bruma.", "A rainbow appears when water droplets bend and split sunlight.", "Un arcoíris aparece cuando las gotas desvían y separan la luz.", "camera"),
      d("big-fall", "waterfall", "💦", "The 35-metre giant", "El gigante de 35 metros", "Saut deth Pish thunders down the green mountainside.", "Saut deth Pish ruge por la ladera verde.", "View waterfalls from signed platforms and stay behind every barrier.", "Observa cascadas desde miradores señalizados y tras las barreras.", "water"),
      d("stepping-stones", "bridge", "🪨", "The careful-foot crossing", "El cruce de pasos cuidadosos", "Your little hiker balanced across the virtual stepping stones.", "Tu pequeño senderista ha cruzado las piedras virtuales con equilibrio.", "On the real route, an adult chooses whether water and stones are safe.", "En la ruta real, un adulto decide si el agua y las piedras son seguras.", "map"),
      d("siesso-bird", "animal", "🐦", "The forest singer", "El cantante del bosque", "A hidden bird answers the waterfall with a tiny song.", "Un pájaro oculto responde a la cascada con una canción diminuta.", "Listening quietly often finds birds before binoculars do.", "Escuchar en silencio suele encontrar aves antes que los prismáticos.", "binoculars"),
    ],
  },
  {
    hikeId: "bassa-oles",
    guide: words("Ola the Pond Duck", "Ola la Pata del Lago"), guideIcon: "🦆",
    badge: words("Little-Lake Naturalist", "Naturalista del Lago"), badgeIcon: "🪷", accent: "#548f76",
    call: words("Guard the little lake", "Protege el pequeño lago"),
    story: words("A gentle forest maze hides a mirror, a frog, a mushroom and one enormous view.", "Un laberinto suave esconde un espejo, una rana, una seta y una vista enorme."),
    discoveries: [
      d("oles-mirror", "lake", "🪞", "The little sky mirror", "El pequeño espejo del cielo", "Bassa d’Oles has borrowed the colour of the sky.", "Bassa d’Oles ha tomado prestado el color del cielo.", "Walk around the edge without entering soft banks or disturbing birds.", "Rodea la orilla sin pisar zonas blandas ni molestar a las aves.", "camera"),
      d("pond-frog", "animal", "🐸", "The one-jump frog", "La rana de un salto", "A virtual frog makes one enormous leap beside the pond.", "Una rana virtual da un salto enorme junto a la laguna.", "Real frogs have absorbent skin, so they are never handled.", "Las ranas reales tienen piel absorbente y no deben tocarse.", "binoculars"),
      d("mushroom", "flower", "🍄", "The forest umbrella", "El paraguas del bosque", "A bright mushroom opens its tiny forest umbrella.", "Una seta brillante abre su pequeño paraguas del bosque.", "Wild mushrooms are look-only treasures; some dangerous species look friendly.", "Las setas silvestres solo se miran; algunas peligrosas parecen inofensivas.", "magnifier"),
      d("oles-view", "viewpoint", "🏔️", "The mountain beyond the trees", "La montaña tras los árboles", "Montcorbison peeks above the forest around the lake.", "Montcorbison asoma sobre el bosque que rodea el lago.", "Use the skyline, not an off-trail shortcut, to find the viewpoint.", "Usa el horizonte, no un atajo fuera de ruta, para encontrar el mirador.", "binoculars"),
    ],
  },
  {
    hikeId: "camin-reiau",
    guide: words("Riu the Royal Robin", "Riu el Petirrojo Real"), guideIcon: "🐦",
    badge: words("Camp-to-Trail Explorer", "Explorador del Camping"), badgeIcon: "👑", accent: "#3d8a63",
    call: words("Follow the old royal path home", "Sigue el antiguo camino real hasta casa"),
    story: words("Leave the tent on foot, collect local secrets and find Camping Verneda again.", "Sal de la tienda a pie, reúne secretos del valle y vuelve a encontrar Camping Verneda."),
    discoveries: [
      d("waymark", "village", "🔴", "The painted trail code", "El código pintado del camino", "A red-and-white mark confirms the historic route.", "Una marca roja y blanca confirma la ruta histórica.", "Trail paint belongs on official surfaces; explorers only read the code.", "La pintura de ruta pertenece a señales oficiales; los exploradores solo leen el código.", "map"),
      d("old-wall", "village", "🧱", "The no-cement wall", "El muro sin cemento", "Carefully stacked stones have guarded this path for years.", "Piedras apiladas con cuidado han protegido este camino durante años.", "Look for moss and tiny gaps without moving any stones.", "Busca musgo y huecos diminutos sin mover piedras.", "magnifier"),
      d("garona", "river", "🏞️", "The three-sound river", "El río de tres sonidos", "You collected a rush, a splash and a quiet gurgle from the Garona.", "Has reunido un murmullo, un chapoteo y un gorgoteo del Garona.", "The safe listening place is back from the bank on the marked route.", "El lugar seguro para escuchar está apartado de la orilla y en la ruta.", "water"),
      d("camp-home", "village", "⛺", "The tent at journey’s end", "La tienda al final del viaje", "Camping Verneda appears: the maze has brought your explorer home.", "Aparece Camping Verneda: el laberinto ha llevado a tu explorador a casa.", "A short local walk still deserves water, a weather check and an adult captain.", "Incluso un paseo local necesita agua, revisar el tiempo y un adulto capitán.", "snack"),
    ],
  },
  {
    hikeId: "dera-cascada",
    guide: words("Cadi the Cloud Goat", "Cadi la Cabra de las Nubes"), guideIcon: "🐐",
    badge: words("Sky-to-Valley Navigator", "Navegante del Cielo"), badgeIcon: "☁️", accent: "#7888a8",
    call: words("Find the waterfall path down", "Encuentra el camino de la cascada hacia abajo"),
    story: words("Ride upward, then guide Cadi through meadow clues back to Baqueira.", "Sube volando y guía a Cadi entre pistas de prado hasta Baqueira."),
    discoveries: [
      d("bosque-lift", "lift", "🚡", "The upside-down beginning", "El comienzo al revés", "The maze begins with a chairlift climb and finishes on foot below.", "El laberinto empieza subiendo en telesilla y termina caminando abajo.", "Confirm the final lift time and follow staff instructions.", "Confirma la última hora del telesilla y sigue al personal.", "ticket"),
      d("meadow-flower", "flower", "🌼", "The high-meadow star", "La estrella del prado alto", "A virtual flower joins your album while the real bloom stays rooted.", "Una flor virtual entra en tu álbum mientras la real sigue enraizada.", "Mountain flowers have short growing seasons, so never pick them.", "Las flores de montaña tienen temporadas cortas; nunca las recojas.", "magnifier"),
      d("baqueira-view", "viewpoint", "🏘️", "The tiny base station", "La estación diminuta", "Baqueira 1500 looks miniature far below your boots.", "Baqueira 1500 parece diminuta bajo tus botas.", "A map helps match visible pistes and buildings with the descent route.", "Un mapa ayuda a relacionar pistas y edificios con la bajada.", "map"),
      d("dera-fall", "waterfall", "💦", "The descent waterfall", "La cascada de la bajada", "A bright ribbon of water marks the final part of the adventure.", "Una cinta de agua marca la parte final de la aventura.", "Downhill legs tire differently; a snack stop can restore careful steps.", "Las piernas se cansan de otra forma al bajar; una merienda ayuda a caminar con cuidado.", "snack"),
    ],
  },
  {
    hikeId: "amitges",
    guide: words("Agulla the Rock Eagle", "Agulla el Águila de Roca"), guideIcon: "🦅",
    badge: words("Needle-Lake Adventurer", "Aventurero de las Agujas"), badgeIcon: "🗻", accent: "#596fb0",
    call: words("Reach the stone needles", "Llega hasta las agujas de piedra"),
    story: words("A high-country maze climbs from the lake towards twin waters and granite towers.", "Un laberinto de alta montaña sube desde el lago hacia aguas gemelas y torres de granito."),
    discoveries: [
      d("park-taxi", "lift", "🚕", "The mountain taxi", "El taxi de montaña", "The yellow taxi carries your explorer to the protected park trail.", "El taxi amarillo lleva a tu explorador hasta la ruta protegida.", "Public mountain transport reduces traffic and starts the walk higher.", "El transporte público de montaña reduce tráfico y empieza la ruta más arriba.", "ticket"),
      d("ratera-high", "waterfall", "💦", "The climbing water", "El agua que sube", "Ratera’s water points uphill towards the Amitges country.", "El agua de Ratera señala hacia las tierras altas de Amitges.", "Pause before the high section and let the grown-up check energy and clouds.", "Para antes del tramo alto y deja que el adulto revise fuerzas y nubes.", "water"),
      d("amitges-lakes", "lake", "💙", "The twin blue bowls", "Los dos cuencos azules", "The Amitges lakes shine beneath a crown of pale granite.", "Los lagos de Amitges brillan bajo una corona de granito claro.", "High lakes are fed by snow, rain and small mountain streams.", "Los lagos altos reciben nieve, lluvia y pequeños arroyos.", "camera"),
      d("needles", "viewpoint", "🗻", "The granite needles", "Las agujas de granito", "Agulles d’Amitges point into the sky like a stone castle.", "Las Agulles d’Amitges apuntan al cielo como un castillo de piedra.", "Binoculars reveal cracks and shapes without approaching climbing terrain.", "Los prismáticos muestran grietas y formas sin acercarse a terreno de escalada.", "binoculars"),
    ],
  },
  {
    hikeId: "gerber",
    guide: words("Ger the Granite Lynx", "Ger el Lince de Granito"), guideIcon: "🐈‍⬛",
    badge: words("Three-Lake Tracker", "Rastreador de Tres Lagos"), badgeIcon: "🐾", accent: "#527e9d",
    call: words("Track the three hidden lakes", "Rastrea los tres lagos ocultos"),
    story: words("Small water, wild water and a deep blue lake hide among granite blocks.", "Agua pequeña, agua salvaje y un lago azul profundo se esconden entre bloques de granito."),
    discoveries: [
      d("estanyera", "lake", "💧", "The pocket-sized lake", "El lago de bolsillo", "Estanyera is the first small blue clue in the valley.", "Estanyera es la primera pista azul pequeña del valle.", "A first landmark is a good place to check pace and weather.", "Una primera señal es un buen lugar para revisar ritmo y tiempo.", "map"),
      d("gerber-stream", "waterfall", "🌊", "The tumbling connector", "El conector saltarín", "A stream tumbles between the hidden lakes.", "Un arroyo salta entre los lagos escondidos.", "Wet granite can be slippery even when the rest of the trail is dry.", "El granito mojado resbala aunque el resto del sendero esté seco.", "water"),
      d("three-water", "lake", "3️⃣", "Three pieces of sky", "Tres trozos de cielo", "Your explorer has found the valley’s three shining waters.", "Tu explorador ha encontrado las tres aguas brillantes del valle.", "Count with fingers, then photograph from a stable place on the route.", "Cuenta con los dedos y fotografía desde un lugar estable de la ruta.", "camera"),
      d("lynx-cave", "cave", "🐾", "The granite animal door", "La puerta animal de granito", "A dark boulder gap looks like the doorway to Ger’s secret den.", "Un hueco oscuro entre bloques parece la entrada a la guarida de Ger.", "Never reach into rock holes; wildlife, loose stone or sharp edges may hide inside.", "Nunca metas la mano en huecos; puede haber fauna, piedras sueltas o bordes afilados.", "magnifier"),
    ],
  },
  {
    hikeId: "estany-llong",
    guide: words("Nico the River Newt", "Nico el Tritón del Río"), guideIcon: "🦎",
    badge: words("Long-Lake Ranger", "Guardián del Lago Largo"), badgeIcon: "🌊", accent: "#438f86",
    call: words("Follow the water to the long lake", "Sigue el agua hasta el lago largo"),
    story: words("Boardwalks and black pines lead through Aigüestortes to a lake stretched between peaks.", "Pasarelas y pinos negros guían por Aigüestortes hasta un lago alargado entre cumbres."),
    discoveries: [
      d("planell-boardwalk", "bridge", "🪵", "The meadow boardwalk", "La pasarela del prado", "Your explorer crosses wet ground without squashing the meadow.", "Tu explorador cruza terreno húmedo sin aplastar el prado.", "Stay on wooden paths so many small feet do not widen the trail.", "Sigue las pasarelas para que muchos pies no ensanchen la ruta.", "map"),
      d("black-pine", "tree", "🌲", "The mountain black pine", "El pino negro de montaña", "A tough pine grows where snow and wind visit for months.", "Un pino resistente crece donde nieve y viento visitan durante meses.", "Look for its shape and fallen cones without pulling bark or branches.", "Observa su forma y piñas caídas sin tirar de corteza ni ramas.", "magnifier"),
      d("sant-nicolau", "river", "〰️", "The dancing Sant Nicolau", "El Sant Nicolau bailarín", "The river threads silver curves through the flat valley floor.", "El río dibuja curvas plateadas por el fondo llano del valle.", "Meanders create calm edges for insects, plants and amphibians.", "Los meandros crean orillas tranquilas para insectos, plantas y anfibios.", "camera"),
      d("llong-view", "viewpoint", "🏞️", "The lake that stretches away", "El lago que se alarga", "Estany Llong reaches into the mountains like a blue path.", "Estany Llong se adentra en las montañas como un camino azul.", "A long view is the perfect safe place for a final snack and turnaround check.", "Una vista amplia es perfecta para merendar y decidir el regreso.", "snack"),
    ],
  },
];

const missionExtras: Record<string, MazeDiscovery[]> = {
  "sant-maurici-ratera": [
    d("ratera-lake", "lake", "💙", "Ratera’s blue eye", "El ojo azul de Ratera", "A second lake opens above the waterfall.", "Un segundo lago aparece sobre la cascada.", "Still water can mirror every cloud.", "El agua quieta puede reflejar cada nube.", "camera"),
    d("pine-compass", "tree", "🌲", "The pine compass", "La brújula de pino", "A wind-bent pine points along the path.", "Un pino doblado por el viento señala el camino.", "Use the map too: trees are clues, not signs.", "Usa también el mapa: los árboles no son señales.", "map"),
  ],
  artiga: [
    d("limestone-window", "cave", "🔦", "The limestone window", "La ventana de caliza", "Your torch finds a pale window in the rock.", "La linterna descubre una ventana clara en la roca.", "Look from outside; dark gaps belong to wildlife.", "Mira desde fuera; los huecos son de los animales.", "torch"),
    d("beech-star", "tree", "🍂", "The five-point leaf", "La hoja de cinco puntas", "A beech leaf spins onto the trail.", "Una hoja de haya gira hasta el sendero.", "Match its shape without pulling a living leaf.", "Compara su forma sin arrancar ninguna hoja.", "magnifier"),
  ],
  molieres: [
    d("river-arrow", "river", "🪨", "The river arrow", "La flecha del río", "Three stones point towards the waterfall roar.", "Tres piedras señalan hacia el rugido del agua.", "Follow trail signs, never a river shortcut.", "Sigue las señales, nunca un atajo por el río.", "map"),
    d("woodpecker", "animal", "🐦", "The tapping drummer", "El tamborilero del bosque", "A woodpecker drums somewhere above you.", "Un pájaro carpintero tamborilea sobre ti.", "Stop and listen before lifting the binoculars.", "Para y escucha antes de alzar los prismáticos.", "binoculars"),
  ],
  carlac: [
    d("beech-tunnel", "tree", "🌳", "The green tunnel", "El túnel verde", "Beech branches make a roof over the trail.", "Las ramas de haya forman un techo sobre el camino.", "The map keeps you on the real path below.", "El mapa te mantiene en el camino de verdad.", "map"),
    d("fox-print", "animal", "🐾", "Fina’s muddy print", "La huella de Fina", "A tiny paw print crosses the soft mud.", "Una huella pequeña cruza el barro blando.", "Look closely, then leave it for the next scout.", "Mira de cerca y déjala para el siguiente explorador.", "magnifier"),
  ],
  aigues: [
    d("black-pine-island", "tree", "🌲", "The pine island", "La isla de pinos", "Black pines gather beside a slow river bend.", "Los pinos negros se reúnen junto a una curva lenta.", "The marked path protects their wet roots.", "El camino marcado protege sus raíces húmedas.", "map"),
    d("river-song", "river", "🎵", "The three-note river", "El río de tres notas", "Splash, bubble, hush: you found its song.", "Chapoteo, burbuja, silencio: encontraste su canción.", "Listen from the path, away from the edge.", "Escucha desde el camino, lejos de la orilla.", "water"),
  ],
  "clot-os": [
    d("lift-sign", "lift", "🧭", "The sky-road sign", "La señal del camino del cielo", "A piste sign points towards the lake trail.", "Una señal de pista apunta hacia los lagos.", "Check its arrow against the trail map.", "Comprueba la flecha con el mapa de ruta.", "map"),
    d("gentian", "flower", "💙", "The blue mountain star", "La estrella azul", "A tiny blue flower shines by the trail.", "Una flor azul diminuta brilla junto al camino.", "Enjoy it rooted exactly where it grew.", "Disfrútala justo donde ha crecido.", "magnifier"),
  ],
  "naut-villages": [
    d("arties-bridge", "bridge", "🌉", "The old river bridge", "El viejo puente", "The bridge joins two halves of the village.", "El puente une las dos mitades del pueblo.", "An adult leads at every road crossing.", "Un adulto guía en cada cruce de carretera.", "map"),
    d("roof-swallow", "animal", "🐦", "The rooftop acrobat", "El acróbata del tejado", "A swallow loops above the slate roofs.", "Una golondrina gira sobre los tejados de pizarra.", "Binoculars stay still while the bird moves.", "Los prismáticos se quedan quietos mientras el ave vuela.", "binoculars"),
  ],
  "seven-lakes": [
    d("hidden-blue", "lake", "🔵", "The hidden blue bead", "La cuenta azul escondida", "Another lake appears between granite walls.", "Otro lago aparece entre paredes de granito.", "Count from the marked trail, not the shore.", "Cuenta desde la ruta marcada, no desde la orilla.", "binoculars"),
    d("rock-shelter", "cave", "🔦", "The giant’s porch", "El porche del gigante", "The torch wakes a shadow beneath a boulder.", "La linterna despierta una sombra bajo una roca.", "It is a look-only shelter—never crawl inside.", "Es un refugio para mirar; nunca entres.", "torch"),
  ],
  "mina-victoria": [
    d("miners-lamp", "mine", "🏮", "The miner’s lamp", "La lámpara minera", "A warm light reveals an old stone doorway.", "Una luz cálida descubre una vieja puerta de piedra.", "Only guides decide which historic spaces are safe.", "Solo los guías deciden qué espacios son seguros.", "torch"),
    d("iron-track", "mine", "🛤️", "The little iron road", "El pequeño camino de hierro", "A short rail remembers the mine carts.", "Un raíl corto recuerda los carros de la mina.", "Follow the visitor route around old metal.", "Sigue la ruta de visita junto al metal antiguo.", "map"),
  ],
  castiero: [
    d("stone-bridge", "bridge", "🌉", "The stone arch", "El arco de piedra", "One old arch carries you over the water.", "Un arco antiguo te lleva sobre el agua.", "Cross together and pause only in a wide place.", "Cruzad juntos y parad solo en un sitio ancho.", "map"),
    d("river-heron", "animal", "🪶", "The still fisherman", "El pescador inmóvil", "A heron waits like a statue by the river.", "Una garza espera como una estatua junto al río.", "Watch quietly from far back on the path.", "Obsérvala en silencio desde el camino.", "binoculars"),
  ],
  porcingles: [
    d("old-waymark", "village", "🧭", "The smuggler’s turn", "El giro del contrabandista", "The map solves a sneaky fork in the path.", "El mapa resuelve una bifurcación tramposa.", "Modern signs beat every imaginary secret route.", "Las señales actuales ganan a cualquier ruta secreta.", "map"),
    d("bat-gap", "cave", "🦇", "The bat’s quiet roof", "El techo tranquilo del murciélago", "Your torch finds a high, shadowy crack.", "La linterna descubre una grieta alta y oscura.", "Never shine at real bats or enter their home.", "Nunca alumbres a murciélagos ni entres en su casa.", "torch"),
  ],
  "saut-pish": [
    d("upper-balcony", "viewpoint", "👀", "The waterfall balcony", "El balcón de la cascada", "The whole white waterfall fits in your view.", "Toda la cascada blanca cabe en tu vista.", "Stay behind rails while binoculars do the travelling.", "Quédate tras la barandilla; viajan los prismáticos.", "binoculars"),
    d("spray-moss", "flower", "🌿", "The velvet rock", "La roca de terciopelo", "Mist has dressed a rock in green moss.", "La bruma ha vestido una roca de musgo verde.", "Look with the lens; leave the moss soft and whole.", "Mira con la lupa y deja el musgo intacto.", "magnifier"),
  ],
  "bassa-oles": [
    d("duck-feather", "animal", "🪶", "The floating feather", "La pluma flotante", "A feather sails across the little lake.", "Una pluma navega por la pequeña laguna.", "Watch birds without feeding or following them.", "Mira las aves sin darles comida ni seguirlas.", "binoculars"),
    d("picnic-pine", "tree", "🌲", "The picnic pine", "El pino del pícnic", "A shady pine marks the safe rest spot.", "Un pino con sombra marca el lugar de descanso.", "The map helps everyone return by the same route.", "El mapa ayuda a volver por la misma ruta.", "map"),
  ],
  "camin-reiau": [
    d("camp-bridge", "bridge", "🌉", "The home bridge", "El puente de casa", "This little crossing means camp is getting close.", "Este pequeño cruce dice que el camping está cerca.", "Use the map at every unfamiliar fork.", "Usa el mapa en cada cruce que no conozcas.", "map"),
    d("fox-path", "animal", "🐾", "The secret neighbour", "El vecino secreto", "A paw print proves someone passed at night.", "Una huella demuestra que alguien pasó de noche.", "The lens looks; little hands leave it untouched.", "La lupa mira; las manos no tocan.", "magnifier"),
  ],
  "dera-cascada": [
    d("stream-bridge", "bridge", "🪵", "The splashy crossing", "El cruce con chapoteo", "A wooden bridge carries you over the stream.", "Un puente de madera te lleva sobre el arroyo.", "The route map wins over wet shortcuts.", "El mapa gana a los atajos mojados.", "map"),
    d("cloud-peak", "viewpoint", "🏔️", "The cloud doorway", "La puerta de nubes", "A peak appears when two clouds slide apart.", "Una cima aparece cuando se separan dos nubes.", "Binoculars make the short opening feel enormous.", "Los prismáticos agrandan ese momento.", "binoculars"),
  ],
  amitges: [
    d("amitges-refuge", "village", "🏠", "The high refuge", "El refugio de altura", "A stone roof appears among the peaks.", "Un tejado de piedra aparece entre las cumbres.", "The map shows shelter, but adults check opening times.", "El mapa señala refugio; los adultos miran horarios.", "map"),
    d("golden-eagle", "animal", "🦅", "The sky circle", "El círculo del cielo", "An eagle draws one slow circle overhead.", "Un águila dibuja un círculo lento en el cielo.", "Watch through binoculars without chasing its shadow.", "Mira con prismáticos sin perseguir su sombra.", "binoculars"),
  ],
  gerber: [
    d("white-water", "waterfall", "🫧", "The foamy staircase", "La escalera de espuma", "White water bounces down the granite steps.", "El agua blanca salta por escalones de granito.", "Wet rock stays slippery far from the splash.", "La roca mojada resbala lejos del chapoteo.", "water"),
    d("granite-pass", "viewpoint", "🧭", "The rock-door turn", "El giro de la puerta de roca", "The map finds a path between giant blocks.", "El mapa encuentra un paso entre bloques gigantes.", "Keep to paint marks through rocky ground.", "Sigue las marcas pintadas en terreno rocoso.", "map"),
  ],
  "estany-llong": [
    d("redo-glimpse", "lake", "🔵", "The round blue surprise", "La sorpresa azul redonda", "A second blue shape peeks beyond the pines.", "Una segunda forma azul asoma tras los pinos.", "Binoculars find water without leaving the route.", "Los prismáticos encuentran agua sin salir del camino.", "binoculars"),
    d("planell-turn", "river", "🗺️", "The river-map turn", "El giro del mapa del río", "The map chooses the path beside the bends.", "El mapa elige el camino junto a las curvas.", "At junctions, stop together before choosing.", "En los cruces, parad juntos antes de elegir.", "map"),
  ],
};

const missionFinales: Record<string, MazeDiscovery> = {
  "sant-maurici-ratera": d("encantats-gem", "viewpoint", "💎", "The Encantats sky gem", "La gema del cielo de Els Encantats", "The last blue gem shines between the twin peaks.", "La última gema azul brilla entre las dos cumbres.", "You found all seven secrets beneath the stone giants.", "Has encontrado los siete secretos de los gigantes de piedra.", "binoculars"),
  artiga: d("dragon-gem", "river", "💎", "The dragon’s water gem", "La gema de agua del dragón", "A bright gem flashes beside the returning river.", "Una gema brillante aparece junto al río que regresa.", "Seven finds unlock Joèu’s watery trail.", "Siete hallazgos abren el sendero acuático de Joèu.", "water"),
  molieres: d("thunder-gem", "viewpoint", "💎", "The valley thunder gem", "La gema del trueno del valle", "The waterfall roar wakes a silver gem.", "El rugido de la cascada despierta una gema plateada.", "Seven clues make a proper valley expedition.", "Siete pistas hacen una expedición de verdad.", "binoculars"),
  carlac: d("beech-gem", "tree", "💎", "The beechwood emerald", "La esmeralda del hayedo", "A green gem glows under the storybook leaves.", "Una gema verde brilla bajo las hojas de cuento.", "Seven forest secrets now belong in your passport.", "Ya tienes siete secretos del bosque en tu pasaporte.", "magnifier"),
  aigues: d("river-loop-gem", "river", "💎", "The winding-river gem", "La gema del río serpenteante", "A turquoise gem follows the last river bend.", "Una gema turquesa sigue la última curva del río.", "Seven finds complete the water-path puzzle.", "Siete hallazgos completan el puzle del agua.", "map"),
  "clot-os": d("twin-lake-gem", "lake", "💎", "The twin-lake gem", "La gema de los dos lagos", "Two tiny blue lights join into one gem.", "Dos luces azules pequeñas se unen en una gema.", "Seven discoveries finish the high-lake mission.", "Siete hallazgos terminan la misión de los lagos.", "binoculars"),
  "naut-villages": d("village-gem", "village", "💎", "The village-bell gem", "La gema de la campana", "A golden gem rings without making a sound.", "Una gema dorada suena sin hacer ruido.", "Seven village clues lead safely home.", "Siete pistas de los pueblos llevan a casa.", "map"),
  "seven-lakes": d("seventh-blue-gem", "lake", "💎", "The seventh blue gem", "La séptima gema azul", "The final lake leaves a sapphire in your collection.", "El último lago deja un zafiro en tu colección.", "Seven discoveries for a seven-lake adventure.", "Siete hallazgos para una aventura de siete lagos.", "binoculars"),
  "mina-victoria": d("miner-ruby", "mine", "💎", "The miner’s ruby", "El rubí del minero", "Your torch finds a pretend ruby in the old mine story.", "La linterna encuentra un rubí de mentira en la historia de la mina.", "Seven clues earn the careful miner badge.", "Siete pistas consiguen la insignia minera.", "torch"),
  castiero: d("river-village-gem", "bridge", "💎", "The riverside gem", "La gema junto al río", "A smooth blue gem waits beyond the last bridge.", "Una gema azul espera después del último puente.", "Seven finds connect the riverside villages.", "Siete hallazgos unen los pueblos del río.", "map"),
  porcingles: d("moonstone", "cave", "💎", "The smuggler’s moonstone", "La piedra lunar del contrabandista", "A pale pretend moonstone glows beside the safe trail.", "Una piedra lunar de mentira brilla junto al camino seguro.", "Seven clues beat every sneaky wrong turn.", "Siete pistas ganan a todos los desvíos tramposos.", "torch"),
  "saut-pish": d("rainbow-gem", "waterfall", "💎", "The waterfall rainbow gem", "La gema arcoíris de la cascada", "The spray paints one last colourful gem.", "La bruma pinta una última gema de colores.", "Seven finds complete the waterfall mission.", "Siete hallazgos completan la misión de la cascada.", "water"),
  "bassa-oles": d("forest-lake-gem", "lake", "💎", "The forest-lake emerald", "La esmeralda del lago del bosque", "A green gem reflects between pine shadows.", "Una gema verde se refleja entre las sombras de los pinos.", "Seven gentle secrets circle the little lake.", "Siete secretos rodean la pequeña laguna.", "binoculars"),
  "camin-reiau": d("home-trail-gem", "bridge", "💎", "The home-trail gem", "La gema del camino de casa", "The final gem says the camping is close.", "La última gema dice que el camping está cerca.", "Seven clues bring your explorer safely home.", "Siete pistas llevan al explorador a casa.", "map"),
  "dera-cascada": d("cloud-water-gem", "waterfall", "💎", "The cloud-water gem", "La gema de agua y nubes", "Sunlight and spray make a bright final gem.", "El sol y la bruma forman una última gema brillante.", "Seven finds tame the tumbling descent.", "Siete hallazgos completan el descenso.", "water"),
  amitges: d("granite-gem", "viewpoint", "💎", "The granite-spire gem", "La gema de las agujas de granito", "A crystal gem points towards the high spires.", "Una gema de cristal apunta a las agujas altas.", "Seven high-mountain secrets earn the summit badge.", "Siete secretos de montaña consiguen la insignia.", "binoculars"),
  gerber: d("three-lake-sapphire", "lake", "💎", "The three-lake sapphire", "El zafiro de los tres lagos", "Three blue glints join into one sapphire.", "Tres destellos azules se unen en un zafiro.", "Seven discoveries solve Gerber’s rocky maze.", "Siete hallazgos resuelven el laberinto de Gerber.", "binoculars"),
  "estany-llong": d("long-lake-gem", "lake", "💎", "The long-lake gem", "La gema del lago alargado", "A long blue sparkle becomes your final gem.", "Un destello azul alargado se convierte en tu última gema.", "Seven finds finish the quiet valley quest.", "Siete hallazgos terminan la misión del valle.", "map"),
};

export const mazeMissions: MazeMission[] = baseMazeMissions.map((mission) => ({
  ...mission,
  discoveries: [...mission.discoveries, ...(missionExtras[mission.hikeId] ?? []), missionFinales[mission.hikeId]],
}));
