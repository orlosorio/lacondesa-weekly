import { features } from "./field-guides";
import { pair, places, type Copy, type PlaceId, type Lang } from "./places";

export const themes = {
  coffee: pair("Coffee & bread", "Café y pan"),
  walk: pair("Walks", "Paseos"),
  food: pair("Food & drink", "Comida y bebida"),
  night: pair("After dark", "De noche"),
  stay: pair("Where to stay", "Hospedaje"),
  shopping: pair("Shopping", "Tiendas"),
  culture: pair("Culture", "Cultura"),
  local: pair("Local life", "Vida de barrio"),
};
export type Theme = keyof typeof themes;
type Guide = {
  datePublished: string;
  dateModified: string;
  slug: Copy;
  title: Copy;
  theme: Theme;
  art: string;
  intro: Copy;
  tip: Copy;
  ids: PlaceId[];
  notes?: Partial<Record<PlaceId, Copy>>;
  question?: Copy;
  answer?: Copy;
  sources?: [string, string][];
  route?: boolean;
};

export const guides: Guide[] = [
  ...features,
  {
    slug: pair("best-coffee-shops-condesa", "cafeterias-en-la-condesa"),
    title: pair("5 coffee stops in La Condesa", "5 cafeterías en la Condesa"),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "coffee",
    theme: "coffee",
    intro: pair(
      "An espresso on Alfonso Reyes, a book and a table on Nuevo León or a café by the park. Here’s where to go depending on what you want with your coffee.",
      "Un espresso en Alfonso Reyes, un libro y una mesa en Nuevo León o un café junto al parque. Elige según lo que se te antoje acompañar con la taza.",
    ),
    tip: pair(
      "For coffee to go, start at Chiquitito. To talk over breakfast, choose Maque. If your plans change halfway through the morning, Banú and Curiosa are only a few doors apart.",
      "Para pedir y seguir caminando, empieza en Chiquitito. Para desayunar y platicar, elige Maque. Si a media mañana cambia el plan, Banú y Curiosa están a unas puertas de distancia.",
    ),
    ids: ["chiquitito", "pendulo", "maque", "banu", "curiosa"],
  },
  {
    slug: pair("roma-norte-walking-tour", "que-hacer-en-la-roma-norte"),
    title: pair(
      "A walk through Roma Norte in 5 stops",
      "La Roma Norte a pie en 5 paradas",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "roma",
    theme: "walk",
    intro: pair(
      "Start with a pastry on Colima, then let two squares and a pair of exhibition spaces lead you across Roma Norte on foot.",
      "Empieza con pan en Colima. Dos plazas y un par de espacios de exposiciones te van a llevar de un extremo al otro de la Roma Norte.",
    ),
    tip: pair(
      "Take your bread up to Río de Janeiro before doubling back to the MODO. From there, head south on Orizaba and cross the median of Álvaro Obregón to reach Luis Cabrera.",
      "Llévate el pan a Río de Janeiro antes de volver al MODO. De ahí baja por Orizaba y cruza el camellón de Álvaro Obregón para llegar a Luis Cabrera.",
    ),
    ids: ["rosetta", "rio", "modo", "lamm", "cabrera"],
    route: true,
  },
  {
    slug: pair(
      "where-to-eat-tacos-condesa-roma",
      "tacos-en-la-condesa-y-la-roma",
    ),
    title: pair(
      "4 taquerías in Condesa and Roma",
      "4 taquerías en la Condesa y la Roma",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "tacos",
    theme: "food",
    intro: pair(
      "Guisados on Ámsterdam, pastor on Campeche, crispy cheese on Chiapas and a standing counter in Roma Sur. Pick a taco before you pick a neighborhood.",
      "Guisados en Ámsterdam, pastor en Campeche, costras en Chiapas y una barra para comer de pie en la Roma Sur. Elige el taco y luego el barrio.",
    ),
    tip: pair(
      "For a lunch break, follow the pots at Hola. If what you crave is the edge of a tortilla gone crisp, go for a volcán at Los Alexis. Save Los Parados for a quick stop after the cinema.",
      "A la hora de la comida, sigue las cazuelas de Hola. Si lo tuyo es el borde crujiente de la tortilla, prueba un volcán en Los Alexis. Deja Los Parados para una parada rápida saliendo del cine.",
    ),
    ids: ["hola", "tizoncito", "alexis", "parados"],
  },
  {
    slug: pair("museums-in-chapultepec", "museos-de-chapultepec"),
    title: pair(
      "Which Chapultepec museum to visit?",
      "¿Qué museo de Chapultepec visitar?",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "museum",
    theme: "culture",
    intro: pair(
      "Five ways to spend a museum day off Paseo de la Reforma, from the Mexica gallery to the hilltop rooms of Chapultepec Castle.",
      "Cinco formas de pasar un día de museos junto a Paseo de la Reforma, de la sala Mexica a las habitaciones del Castillo de Chapultepec.",
    ),
    tip: pair(
      "Give either Anthropology or the castle the better part of a morning. For a shorter visit with time outdoors, pair the Tamayo with the sculpture garden at the Museum of Modern Art. Check opening days separately.",
      "Dedica buena parte de la mañana a Antropología o al Castillo. Para una visita más corta y un rato al aire libre, combina el Tamayo con el jardín del Museo de Arte Moderno. Consulta los días de apertura de cada recinto.",
    ),
    ids: ["mna", "castle", "tamayo", "mam", "lago"],
  },
  {
    slug: pair("best-parks-la-condesa", "parques-y-plazas-de-la-condesa"),
    title: pair(
      "4 green corners of La Condesa",
      "4 rincones verdes de la Condesa",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "park",
    theme: "walk",
    intro: pair(
      "Choose between the big stage at Parque México, a quiet bench at Parque España, a shaded loop and a tiny fountain square.",
      "Elige entre el foro del Parque México, una banca tranquila en el Parque España, una vuelta bajo los árboles y una pequeña plaza con fuente.",
    ),
    tip: pair(
      "The two big parks are connected by Avenida Sonora. To walk without retracing your steps, cross at the lights and use part of the Ámsterdam median on your way back.",
      "La avenida Sonora conecta los dos parques grandes. Para evitar volver por el mismo camino, cruza por el semáforo y regresa por un tramo del camellón de Ámsterdam.",
    ),
    ids: ["mexico", "espana", "amsterdam", "popo"],
  },
  {
    slug: pair("best-restaurants-la-condesa", "restaurantes-en-la-condesa"),
    title: pair(
      "4 Condesa restaurants for a long meal",
      "4 restaurantes en la Condesa para la sobremesa",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "patio",
    theme: "food",
    intro: pair(
      "A garden, a rooftop, Baja California on a leafy avenue and a Korean table on Pachuca. Four different answers to where to eat in Condesa.",
      "Un jardín, una azotea, cocina de Baja California sobre una avenida arbolada y una mesa coreana en Pachuca. Cuatro respuestas a dónde comer en la Condesa.",
    ),
    tip: pair(
      "For two, book MeroToro and take the long way home around the oval. With a bigger group, ask Jowong about sharing. If the terrace is the point, confirm the seating when you reserve.",
      "Para dos, reserva en MeroToro y regresa por el lado largo del óvalo. Si van en grupo, pregunta en Jowong por los platos para compartir. Si buscas terraza, confirma la mesa al reservar.",
    ),
    ids: ["botanico", "esquina", "merotoro", "jowong"],
  },
  {
    slug: pair("best-bars-la-condesa", "bares-en-la-condesa-y-roma-norte"),
    title: pair(
      "4 bars in Condesa and Roma Norte",
      "4 bares en la Condesa y la Roma Norte",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "bar",
    theme: "food",
    intro: pair(
      "Mezcal on Álvaro Obregón or a cocktail near the David? These four bars make good final stops after dinner on either side of Insurgentes.",
      "¿Mezcal en Álvaro Obregón o un coctel cerca del David? Estos cuatro bares son buenas paradas para cerrar la noche después de cenar a ambos lados de Insurgentes.",
    ),
    tip: pair(
      "Pick one close to dinner. Baltra pairs well with Ámsterdam, Felina with Alfonso Reyes, Brujas with the streets around Orizaba and La Clandestina with a walk from Parque España.",
      "Elige uno cerca de la cena. Baltra queda bien si estás en Ámsterdam, Felina si vienes de Alfonso Reyes, Brujas desde Orizaba y La Clandestina si sales del Parque España.",
    ),
    ids: ["baltra", "felina", "clandestina", "brujas"],
  },
  {
    slug: pair("bookstores-condesa-mexico-city", "librerias-en-la-condesa"),
    title: pair(
      "3 Condesa bookshops and a writer’s house",
      "3 librerías y la casa de un escritor en la Condesa",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "books",
    theme: "culture",
    intro: pair(
      "Find secondhand English books on Celaya, Mexican literature in a former cinema and the library that belonged to Alfonso Reyes.",
      "Encuentra libros de segunda mano en inglés sobre Celaya, literatura mexicana en un antiguo cine y la biblioteca de Alfonso Reyes.",
    ),
    tip: pair(
      "For an English paperback, take the stairs on Celaya. For an afternoon with a child, start with the Fondo. If the house is your priority, arrange your visit there first and fit the bookshops around it.",
      "Para buscar novela en inglés, sube las escaleras de Celaya. Para una tarde con niños, empieza por el Fondo. Si te interesa conocer la casa, agenda esa visita primero y acomoda las librerías alrededor.",
    ),
    ids: ["volcano", "pendulo", "fce", "capilla"],
  },
  {
    slug: pair("paseo-de-la-reforma-walk", "paseo-de-la-reforma-a-pie"),
    title: pair(
      "From the Ángel to Chapultepec on foot",
      "Del Ángel a Chapultepec a pie",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "angel",
    theme: "walk",
    intro: pair(
      "Walk west along Paseo de la Reforma past the Diana and into the trees. The route ends above the avenue at the National History Museum.",
      "Camina hacia el poniente por Paseo de la Reforma, pasa la Diana y entra al bosque. La ruta termina en lo alto del cerro, en el Museo Nacional de Historia.",
    ),
    tip: pair(
      "Start on the Juárez side of Reforma and follow signs for the first section of the park. If you would rather skip the hill, finish at the Altar a la Patria. Check park and museum access before leaving.",
      "Empieza del lado de la Juárez y sigue las señales hacia la primera sección del bosque. Si prefieres evitar la cuesta, termina en el Altar a la Patria. Revisa los accesos al bosque y al museo antes de salir.",
    ),
    ids: ["angel", "diana", "altar", "castle"],
    route: true,
  },
  {
    slug: pair("best-barber-shops-neighborhood", "barberias-condesa-roma"),
    title: pair(
      "3 barbers in Condesa and Roma",
      "3 barberías en la Condesa y la Roma",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "barber",
    theme: "local",
    intro: pair(
      "Book a haircut close to Nuevo León, the Cibeles fountain or Mercado Medellín. Each listing links to the shop so you can check appointments directly.",
      "Reserva un corte cerca de Nuevo León, la fuente de Cibeles o el Mercado Medellín. Cada ficha enlaza con la barbería para que consultes las citas directamente.",
    ),
    tip: pair(
      "Check the street in your confirmation. Several shops have more than one branch. When booking a beard trim and a cut, look for a combined slot so you have enough time for both.",
      "Comprueba la calle en la confirmación. Varias barberías tienen más de una sucursal. Si quieres corte y arreglo de barba, busca la opción combinada para que te aparten tiempo suficiente.",
    ),
    ids: ["bardos", "capital", "logia"],
  },
  {
    slug: pair("bakeries-roma-condesa", "panaderias-roma-condesa"),
    title: pair(
      "3 bakeries for a Roma or Condesa morning",
      "3 panaderías para empezar el día en la Roma o la Condesa",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "bread",
    theme: "coffee",
    intro: pair(
      "A guava roll, a pastry with Persian roots or pan dulce by Parque México. Follow the bread from Colima to Aguascalientes and Ozuluama.",
      "Un rol de guayaba, una pieza de inspiración persa o pan dulce junto al Parque México. Sigue la ruta del pan de Colima a Aguascalientes y Ozuluama.",
    ),
    tip: pair(
      "To share, choose one familiar bread and one you have never tried. Start near Colima if you are visiting the galleries, or stick to the two bakeries near the park if you are walking the oval.",
      "Para compartir, elige una pieza conocida y otra que nunca hayas probado. Si vas a las galerías, empieza en Colima. Para dar la vuelta al óvalo, quédate con las dos panaderías cercanas al parque.",
    ),
    ids: ["rosetta", "banu", "maque"],
  },
  {
    slug: pair("things-to-do-roma-sur", "que-hacer-en-la-roma-sur"),
    title: pair(
      "A market, a movie and tacos in Roma Sur",
      "Mercado, cine y tacos en la Roma Sur",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "market",
    theme: "local",
    intro: pair(
      "Let the showtime at Cine Tonalá decide when to leave Mercado Medellín. End the afternoon at a taquería on Monterrey.",
      "Deja que la cartelera del Cine Tonalá marque la hora de salida del Mercado Medellín. Termina la tarde en una taquería sobre Monterrey.",
    ),
    tip: pair(
      "Choose a matinee first. A late start can leave you with fewer stalls to explore at the market. Take a shopping bag but leave bulky purchases for another day if you are going to the cinema.",
      "Elige primero una función de tarde. Si empiezas muy tarde, quizá queden pocos puestos abiertos. Lleva una bolsa para el mercado y deja las compras voluminosas para otro día si vas a entrar al cine.",
    ),
    ids: ["medellin", "tonala", "parados"],
    route: true,
  },
  {
    slug: pair("things-to-do-colonia-juarez", "que-hacer-en-la-juarez"),
    title: pair(
      "A day behind Reforma in Colonia Juárez",
      "Un día en la Juárez detrás de Reforma",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "juarez",
    theme: "walk",
    intro: pair(
      "Trace Londres from the antique dealers of Zona Rosa to a house of wax figures, with a detour to Havre for coffee and a final stop for cacao.",
      "Recorre Londres desde los anticuarios de la Zona Rosa hasta una casa de figuras de cera, con una vuelta por Havre para tomar café y una última parada para conocer el cacao.",
    ),
    tip: pair(
      "The two ends of Londres are further apart than the shared street name suggests. Walk east, use Café Nin as the halfway break and choose just one museum if you want a shorter afternoon.",
      "Los dos extremos de Londres están más lejos de lo que sugiere compartir calle. Camina al oriente, descansa en Café Nin y elige un solo museo si prefieres una tarde más corta.",
    ),
    ids: ["bazar", "nin", "cera", "mucho"],
    route: true,
  },
  {
    slug: pair("art-deco-condesa-walk", "arquitectura-art-deco-condesa"),
    title: pair(
      "Art Deco details around Parque México",
      "Detalles art déco alrededor del Parque México",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "deco",
    theme: "culture",
    intro: pair(
      "Look for the repeating curves of Hipódromo in an apartment building, an open-air theatre and a tiled fountain. All three can be seen from public paths.",
      "Busca las curvas que se repiten en la Hipódromo en un edificio de departamentos, un teatro al aire libre y una fuente de azulejos. Los tres se ven desde espacios públicos.",
    ),
    tip: pair(
      "Start with the balconies of the Basurto, find the columns of the Foro Lindbergh inside the park and finish with the small arches at Popocatépetl. Bring a sketchbook and try drawing each silhouette in a single line.",
      "Empieza por los balcones del Basurto, busca las columnas del Foro Lindbergh dentro del parque y termina en los arcos de Popocatépetl. Lleva una libreta e intenta dibujar cada silueta de un solo trazo.",
    ),
    ids: ["basurto", "mexico", "popo"],
    route: true,
  },
  {
    slug: pair(
      "what-to-do-when-it-rains-roma-condesa",
      "planes-con-lluvia-roma-condesa",
    ),
    title: pair(
      "5 rainy day plans in Roma and Condesa",
      "5 planes para un día de lluvia en la Roma y la Condesa",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "rain",
    theme: "local",
    intro: pair(
      "A cinema for a long shower, an exhibition for an overcast afternoon and a bookshop for when you have no idea how long the rain will last.",
      "Una sala de cine para un aguacero largo, una exposición para una tarde nublada y una librería para cuando no sabes cuánto va a durar la lluvia.",
    ),
    tip: pair(
      "Pick the closest pair. In Roma Norte the MODO and Casa Lamm fit into one afternoon. Near Nuevo León take a book to a café table. In Roma Sur, check the next screening before heading out.",
      "Elige por cercanía. En la Roma Norte puedes combinar el MODO con Casa Lamm. Cerca de Nuevo León, llévate un libro a la mesa del café. En la Roma Sur, revisa la siguiente función antes de salir.",
    ),
    ids: ["tonala", "modo", "lamm", "pendulo", "fce"],
  },
  {
    slug: pair("free-things-to-do-roma-norte", "que-hacer-gratis-roma-norte"),
    title: pair(
      "4 free sights in Roma Norte",
      "4 lugares para visitar gratis en la Roma Norte",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "plaza",
    theme: "walk",
    intro: pair(
      "A fountain from Madrid, a copy of the David, a mansion and a tree-lined square. Enjoy this Roma walk without buying a ticket.",
      "Una fuente de Madrid, una réplica del David, una casona y una plaza arbolada. En este paseo por la Roma no necesitas comprar boleto.",
    ),
    tip: pair(
      "Stick to the public squares and take in Casa Lamm from the median. At Río de Janeiro, walk the perimeter to see how the apartment façades change on every side.",
      "Recorre las plazas públicas y mira Casa Lamm desde el camellón. En Río de Janeiro, da la vuelta al perímetro para ver cómo cambian las fachadas de los edificios en cada lado.",
    ),
    ids: ["cibeles", "rio", "lamm", "cabrera"],
    route: true,
  },
  {
    slug: pair(
      "breakfast-near-parque-mexico",
      "desayunos-cerca-del-parque-mexico",
    ),
    title: pair(
      "Breakfast near Parque México",
      "Dónde desayunar cerca del Parque México",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "breakfast",
    theme: "coffee",
    intro: pair(
      "Four morning stops for a walk around the park, whether you want a full breakfast on Ozuluama or something to take along to the Foro Lindbergh.",
      "Cuatro paradas para una mañana de paseo por el parque, desde un desayuno en forma en Ozuluama hasta algo para llevar al Foro Lindbergh.",
    ),
    tip: pair(
      "If your group wants to sit down together, start on Ozuluama. To take breakfast into the park, pick up pastries and drinks on the same block of Aguascalientes and walk north.",
      "Si quieren sentarse a desayunar juntos, empiecen en Ozuluama. Para llevar el desayuno al parque, compren pan y bebidas en la misma cuadra de Aguascalientes y caminen hacia el norte.",
    ),
    ids: ["maque", "banu", "curiosa", "pendulo"],
  },
  {
    slug: pair("date-night-roma-norte", "cita-en-roma-norte"),
    title: pair(
      "An afternoon date in Roma Norte",
      "Una cita de tarde en la Roma Norte",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "wine",
    theme: "food",
    intro: pair(
      "Start with seafood, stroll past the Cibeles fountain and end with a drink on Plaza Río de Janeiro. Three easy decisions for a first date.",
      "Empieza con mariscos, pasea por la Cibeles y termina con una copa en la Plaza Río de Janeiro. Tres decisiones fáciles para una primera cita.",
    ),
    tip: pair(
      "Keep lunch unhurried. Check the opening time at Brujas before setting off and leave the stretch between the two squares free for a walk. The David makes a good second meeting point.",
      "Coman sin prisa. Consulten a qué hora abre Brujas y dejen libre el tramo entre las dos plazas para ir caminando. El David funciona como segundo punto de encuentro.",
    ),
    ids: ["contramar", "cibeles", "rio", "brujas"],
    route: true,
  },
  {
    slug: pair(
      "specialty-coffee-roma-juarez-condesa",
      "cafe-de-especialidad-roma-juarez-condesa",
    ),
    title: pair(
      "Where to stop for coffee across 3 barrios",
      "Dónde tomar café en tres colonias",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "pour",
    theme: "coffee",
    intro: pair(
      "Compare a roaster’s bar in Roma, a literary café in Juárez and a tiny shop in Hipódromo. Each suits a different kind of coffee break.",
      "Compara una barra de tostadores en la Roma, un café literario en la Juárez y un local diminuto en la Hipódromo. Cada uno se presta para una pausa distinta.",
    ),
    tip: pair(
      "Choose Almanegra to talk brewing methods, Nin to linger with a book and Chiquitito to make a brief stop. If you want to compare beans, ask for the same preparation at each shop.",
      "Elige Almanegra para hablar de métodos, Nin para leer un rato y Chiquitito para una parada breve. Si quieres comparar granos, pide la misma preparación en cada lugar.",
    ),
    ids: ["almanegra", "nin", "chiquitito"],
  },
  {
    slug: pair("avenida-amsterdam-walking-guide", "vuelta-avenida-amsterdam"),
    title: pair(
      "What to see on Avenida Ámsterdam",
      "Una vuelta por Avenida Ámsterdam",
    ),
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "walk",
    theme: "walk",
    intro: pair(
      "Follow the old track around Hipódromo and choose a stop by street number. A taco counter, a Baja California kitchen and a cocktail bar are all within reach of the loop.",
      "Sigue la antigua pista de la Hipódromo y elige dónde parar por número de calle. Hay tacos, cocina de Baja California y una barra de coctelería a un paso del circuito.",
    ),
    tip: pair(
      "Treat the avenue as a loop with exits. For a quick meal, step off at 135. For a longer lunch, head to 204. In the evening, look for Iztaccíhuatl and turn towards Baltra.",
      "Piensa en la avenida como una pista con salidas. Para comer rápido, sal en el 135. Para una comida larga, sigue hasta el 204. Por la noche busca Iztaccíhuatl y dobla hacia Baltra.",
    ),
    ids: ["amsterdam", "hola", "merotoro", "baltra"],
  },
];
export type { Guide };
export const basePath = (lang: Lang) => (lang === "en" ? "" : "/es");
export const directoryPath = (lang: Lang) =>
  lang === "en" ? "/spots" : "/es/lugares";
export const listsPath = (lang: Lang) =>
  lang === "en" ? "/lists" : "/es/guias";
export const guidePath = (g: Guide, lang: Lang) =>
  listsPath(lang) + "/" + g.slug[lang];
export const placePath = (p: (typeof places)[PlaceId], lang: Lang) =>
  directoryPath(lang) + "/" + p.area + "/" + p.slug;
