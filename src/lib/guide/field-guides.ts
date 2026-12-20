import { pair, type PlaceId, type Copy } from "./places";
import type { Guide } from "./guides";

// Keep the itinerary, reading order and map in sync with each stop's own text.
function feature({
  stops,
  ...story
}: Omit<Guide, "ids" | "notes"> & { stops: [PlaceId, Copy][] }): Guide {
  return {
    ...story,
    ids: stops.map(([id]) => id),
    notes: Object.fromEntries(stops),
  };
}

export const features = [
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "comedor",
    theme: "food",
    slug: pair("restaurants-roma-norte", "restaurantes-en-roma-norte"),
    title: pair(
      "5 restaurants in Roma Norte, from corn to seafood",
      "5 restaurantes en Roma Norte, del maíz al pescado",
    ),
    intro: pair(
      "A whole fish for the table, hand-made pasta or a procession of tortillas. Pick a Roma Norte restaurant by what you want to share and how much of the day you have.",
      "Un pescado al centro, pasta hecha en casa o tortillas que van llegando de una en una. Elige dónde comer en la Roma Norte según el antojo y el tiempo que tengas.",
    ),
    tip: pair(
      "For a long lunch with friends, start with Contramar. For a meal where the cook sets the pace, leave the afternoon open for Expendio de Maíz.",
      "Para una sobremesa entre amigos, empieza por Contramar. Si quieres dejar el ritmo en manos de la cocina, reserva la tarde para Expendio de Maíz.",
    ),

    question: pair(
      "Which restaurants fit a visit to Colima?",
      "¿Dónde comer si vas a recorrer Colima?",
    ),
    answer: pair(
      "Meroma and Rosetta are on the same block. Pick one for the meal and leave room for the MODO museum or MAIA gallery. The pastry shop at 179 is a separate stop.",
      "Meroma y Rosetta están en la misma cuadra. Elige uno para comer y deja tiempo para el MODO o la galería MAIA. La panadería del 179 es una parada aparte.",
    ),
    stops: [
      [
        "contramar",
        pair(
          "Start with a tuna tostada each. If the table is keen on seafood, ask the size of the fish before adding more starters. The red and green halves make it easy to compare two adobos side by side.",
          "Empieza con una tostada de atún por persona. Si todos quieren pescado, pregunta de qué tamaño viene antes de pedir más entradas. Las mitades roja y verde permiten probar dos adobos en un solo plato.",
        ),
      ],
      [
        "restRosetta",
        pair(
          "Book the dining room if the idea is to sit down for several courses. On a first visit, look for the vegetables and herbs on the day’s menu before going straight to the pasta.",
          "Reserva el comedor si quieres sentarte a probar varios tiempos. En la primera visita, fíjate en las verduras y las hierbas que protagonizan el menú del día antes de ir directo a las pastas.",
        ),
      ],
      [
        "meroma",
        pair(
          "A good choice for two people who want to order together. Ask which pasta is made that day and build the rest of the order around the sauce, from a light first plate to something from the sea.",
          "Buena mesa para dos que van a pedir juntos. Pregunta qué pasta prepararon ese día y arma el resto de la comida según la salsa, desde una entrada ligera hasta algo del mar.",
        ),
      ],
      [
        "maximo",
        pair(
          "For someone who likes to ask where ingredients came from, this is the table. Look for a vegetable or a fish that has just arrived and let that steer your order.",
          "Para quien siempre pregunta de dónde llegó cada ingrediente. Empieza la conversación con la verdura o el pescado que acaba de entrar a la cocina y decide a partir de ahí.",
        ),
      ],
      [
        "expendio",
        pair(
          "There is no long list of dishes to study. Corn takes different forms as the meal unfolds. Ask how the turns work when you arrive and save this one for a day without a fixed appointment afterwards.",
          "Aquí no hay una carta larga que estudiar. El maíz cambia de forma a medida que avanza la comida. Pregunta cómo van los turnos al llegar y elige un día en que no tengas una cita después.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "espresso",
    theme: "coffee",
    slug: pair(
      "specialty-coffee-roma-norte",
      "cafeterias-de-especialidad-roma-norte",
    ),
    title: pair(
      "4 specialty coffee shops in Roma Norte",
      "4 cafeterías de especialidad en Roma Norte",
    ),
    intro: pair(
      "A cup on Orizaba, an espresso on Álvaro Obregón and two quieter detours. Four ways to taste the coffee of Roma Norte, with a question to ask at each bar.",
      "Una taza en Orizaba, un espresso en Álvaro Obregón y dos desvíos por calles más chicas. Cuatro maneras de probar el café de la Roma y una pregunta para cada barra.",
    ),
    tip: pair(
      "If you order the same drink at two places, the difference is easier to taste. Pick one espresso or one filter and keep a note of the origin.",
      "Pide la misma bebida en dos barras y será más fácil distinguir el grano. Elige espresso o filtrado y anota el origen.",
    ),

    question: pair(
      "Where can I have coffee near Plaza Río de Janeiro?",
      "¿Dónde tomar café cerca de la plaza Río de Janeiro?",
    ),
    answer: pair(
      "Buna on Orizaba is the simplest choice. If your next stop is the gallery district around Córdoba, save Cardinal for the end of your visit.",
      "Buna en Orizaba es la opción más directa. Si después vas a las galerías alrededor de Córdoba, deja Cardinal para el final del paseo.",
    ),
    stops: [
      [
        "buna",
        pair(
          "Ask which coffee on the bar is also available as whole beans. Taste a cup first. If you are taking it home, tell the team whether you brew in a French press or a paper filter.",
          "Pregunta qué café de la barra tienen también en bolsa. Pruébalo primero. Si vas a llevártelo, cuenta si usas prensa francesa o filtro de papel en casa.",
        ),
      ],
      [
        "quent",
        pair(
          "Describe the last cup you liked, even if all you remember is chocolate or a sharp citrus finish. A conversation about flavor works better here than trying to pick a brewer by sight.",
          "Describe la última taza que te gustó, aunque solo recuerdes el chocolate o un final cítrico. Hablar de sabores ayuda más que escoger el método por cómo se ve.",
        ),
      ],
      [
        "cardinal",
        pair(
          "For a break on Córdoba, ask how a house recipe differs from a straight filter coffee. Choose the former if you want a treat and the latter to get to know a particular bean.",
          "Para hacer una pausa en Córdoba, pregunta qué lleva una receta de la casa y qué grano usan para el filtrado. La primera es para darse un gusto. El segundo deja conocer mejor el café.",
        ),
      ],
      [
        "almanegra",
        pair(
          "After breakfast on Zacatecas, ask what is on espresso before you add milk. Take one sip while it is hot and another after a minute. The finish can change surprisingly fast.",
          "Al salir de desayunar en Zacatecas, pregunta qué hay en espresso antes de ponerle leche. Prueba un sorbo caliente y otro al minuto. A veces ahí aparece el sabor que se te queda.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "huevos",
    theme: "coffee",
    slug: pair("breakfast-brunch-roma-norte", "desayunos-y-brunch-roma-norte"),
    title: pair(
      "Breakfast in Roma Norte, from a pastry to brunch",
      "Dónde desayunar en Roma Norte, del pan al brunch",
    ),
    intro: pair(
      "Three mornings in the Roma. One begins with a pastry bag on Colima, another with a table on Zacatecas and the third with a long conversation on Orizaba.",
      "Tres mañanas en la Roma. Una empieza con una bolsa de pan en Colima, otra con una mesa en Zacatecas y la tercera con una conversación larga en Orizaba.",
    ),
    tip: pair(
      "Decide whether you want to carry breakfast to a square or sit down with a menu. That choice matters more than the length of the queue at the first bakery.",
      "Decide si quieres llevar el desayuno a una plaza o sentarte con la carta en la mano. Eso importa más que el tamaño de la primera fila que encuentres.",
    ),

    question: pair(
      "What if everyone wants something different?",
      "¿Y si unos quieren dulce y otros salado?",
    ),
    answer: pair(
      "The breakfast menu at Madre Café has both. At Lalo! check the breakfast cutoff if you are arriving near lunchtime, when the kitchen changes gear.",
      "La carta de desayunos de Madre Café tiene de los dos. Si van a llegar a Lalo! cerca de la hora de la comida, pregunten a qué hora cambia el menú.",
    ),
    stops: [
      [
        "rosetta",
        pair(
          "For a morning on foot, check the pastry case before committing to a seat. The guava roll travels well on the short walk to Plaza Río de Janeiro. Buy a second piece only if you want to split it.",
          "Si vas a caminar, asómate a la vitrina antes de buscar mesa. El rol de guayaba aguanta bien la vuelta corta a la plaza Río de Janeiro. La segunda pieza puede ir al centro.",
        ),
      ],
      [
        "lalo",
        pair(
          "Pick this for a sit-down start on the southern side of the neighborhood. Choose your breakfast before looking at the later pasta menu, then cross Zacatecas for a coffee at Almanegra.",
          "Elige esta mesa si empiezas por el sur de la colonia. Decide el desayuno antes de distraerte con las pastas que salen más tarde y cruza Zacatecas por un café en Almanegra.",
        ),
      ],
      [
        "madre",
        pair(
          "The French toast with mascarpone is a natural plate to share after eggs in tomato sauce. Book the café on Orizaba for brunch. The roof upstairs has a different timetable.",
          "El pan francés con mascarpone se presta para partirlo después de unos huevos en salsa de tomate. Reserva en el café de Orizaba para el brunch. La azotea de arriba tiene otro horario.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "vinilos",
    theme: "night",
    slug: pair("cocktail-bars-roma-norte", "bares-de-cocteles-roma-norte"),
    title: pair(
      "4 cocktail bars in Roma Norte for a night out",
      "4 bares en Roma Norte para salir por cocteles",
    ),
    intro: pair(
      "One bar draws you in with the record collection. Another takes Mayahuel as its starting point. Pick a single address in Roma Norte for the kind of evening you want.",
      "A una barra se llega por los discos. Otra empieza por la historia de Mayahuel. Elige una dirección en la Roma Norte según el tipo de noche que buscas.",
    ),
    tip: pair(
      "For a group, agree on the meeting place before reserving. Rayo is closer to Cibeles, while Brujas sits on Plaza Río de Janeiro.",
      "Si van en grupo, elijan el punto de encuentro antes de reservar. Rayo queda del lado de la Cibeles y Brujas está en la plaza Río de Janeiro.",
    ),

    question: pair(
      "Which bar works after dinner on Álvaro Obregón?",
      "¿A cuál ir después de cenar en Álvaro Obregón?",
    ),
    answer: pair(
      "Limantour is right on the avenue. For a change of scene, try the music program on Chihuahua instead. Check the bar’s own booking information for your date.",
      "Limantour está en la avenida. Para cambiar de ambiente, revisa la programación musical de Chihuahua. Consulta las reservas de cada lugar para la fecha que tienes en mente.",
    ),
    stops: [
      [
        "nadie",
        pair(
          "Choose this if you want the music to be part of the conversation. Find out who is playing records and when the session starts before you settle on a dinner time.",
          "Ve si quieres que la música también sea tema de conversación. Averigua quién pone los discos y a qué hora empieza la sesión antes de decidir a qué hora cenar.",
        ),
      ],
      [
        "limantour",
        pair(
          "A good introduction to the city’s cocktail bars. Ask how the Margarita al Pastor brings taco flavors to a glass. If you prefer something less savory, tell the bartender what you usually order.",
          "Una buena entrada a las barras de la ciudad. Pregunta cómo llega el sabor del taco a la Margarita al Pastor. Si prefieres algo menos salado, cuenta qué sueles pedir.",
        ),
      ],
      [
        "rayo",
        pair(
          "Go for a drink built around a Mexican spirit and a plate for the middle. Ask the bar to explain the story behind the ingredients if you are curious about Mayahuel.",
          "Pide un coctel con un destilado mexicano y algo para el centro. Si te intriga Mayahuel, pregunta en la barra qué parte de la historia inspiró los ingredientes.",
        ),
      ],
      [
        "brujas",
        pair(
          "Meet by the fountain outside first. Look up at the pointed roof that gives the building its nickname, then go inside and ask which herbal ingredients appear in the current drinks.",
          "Queden junto a la fuente. Mira el remate de la fachada que le da su apodo a la casona y entra a preguntar qué hierbas aparecen en la carta de temporada.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "colima",
    theme: "shopping",
    slug: pair(
      "shopping-calle-colima-roma-norte",
      "tiendas-calle-colima-roma-norte",
    ),
    title: pair(
      "Shopping on Calle Colima, Roma Norte",
      "De compras por la calle Colima en Roma Norte",
    ),
    intro: pair(
      "Follow the rising street numbers from a grocery shop to a Mexican design store. In between, look at the packaging in a museum and the pastries in a bakery window.",
      "Sigue la numeración desde una tienda de abarrotes hasta una de diseño mexicano. En el camino hay empaques en un museo y pan dulce en una vitrina.",
    ),
    tip: pair(
      "Allow an hour for window-shopping. If you want to go inside the museum or the gallery, add another hour and check the exhibition calendar first.",
      "Calcula una hora para ver escaparates. Si quieres entrar al museo o a la galería, suma otra hora y consulta antes la cartelera.",
    ),
    route: true,
    question: pair(
      "Can I do the walk without buying anything?",
      "¿Se puede hacer el paseo sin comprar nada?",
    ),
    answer: pair(
      "Yes. Use the shopfronts as landmarks and compare the window displays and doorways from the street. Museum admission is separate. For a shorter walk start at the museum.",
      "Sí. Usa las tiendas como referencias y compara desde la calle las vitrinas y las entradas de las casonas. La entrada al museo se paga aparte. Para acortar la vuelta, empieza en el MODO.",
    ),
    stops: [
      [
        "delirio",
        pair(
          "Start at 114 with a look at the pantry shelves. A small sealed jar makes a useful gift for a local host. Ask what will keep on a warm afternoon before you put it in your bag.",
          "Empieza en el 114 con un vistazo a la despensa. Un frasco chico y cerrado puede ser un regalo para quien te invitó a comer. Pregunta qué aguanta una tarde de calor en la bolsa.",
        ),
      ],
      [
        "modo",
        pair(
          "Cross for a different way of looking at a shop. The museum collects everyday things, from packaging to advertising. Check the current theme to see whether you want to spend the hour here.",
          "Cruza para mirar las compras desde otro ángulo. El museo colecciona objetos cotidianos, desde empaques hasta anuncios. Revisa el tema de la muestra para decidir si le dedicas la hora.",
        ),
      ],
      [
        "maia",
        pair(
          "Look for the entrance of Casa Basalta at 159. A pause with a few works of art breaks up the run of storefronts. Check that a show is open before you go in.",
          "Busca la entrada de Casa Basalta en el 159. Una pausa frente a unas cuantas obras corta la sucesión de escaparates. Confirma que haya exposición antes de entrar.",
        ),
      ],
      [
        "grados",
        pair(
          "Go straight to the racks if you want to compare local clothing labels. Ask which pieces came from the same workshop and check the exchange policy before buying a gift.",
          "Ve a los percheros para comparar marcas de ropa locales. Pregunta qué piezas vienen del mismo taller y cómo funcionan los cambios si compras para alguien más.",
        ),
      ],
      [
        "rosetta",
        pair(
          "Finish across the street at 179. A bag of bread is the one purchase worth saving until the end so it does not spend the entire walk under your other finds.",
          "Termina enfrente, en el 179. La bolsa de pan es la compra que sí conviene dejar para el final para que no pase toda la vuelta debajo de las demás.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "galeria",
    theme: "culture",
    slug: pair("art-galleries-roma-norte", "galerias-de-arte-roma-norte"),
    title: pair(
      "4 contemporary art galleries in Roma Norte",
      "4 galerías de arte contemporáneo en Roma Norte",
    ),
    intro: pair(
      "An afternoon between Córdoba and Monterrey. Start inside a converted concrete building and finish on a street that gives you an easy way back to the cafés of Colima.",
      "Una tarde entre Córdoba y Monterrey. Empieza en un edificio de concreto remodelado y termina en una calle que te devuelve a los cafés de Colima.",
    ),
    tip: pair(
      "A gallery can be closed for installation even on a normal opening day. Check the start and end dates for each show before setting off.",
      "Una galería puede estar en montaje aunque sea día de apertura. Verifica el inicio y el cierre de cada muestra antes de salir.",
    ),
    route: true,
    question: pair(
      "When is the best time for a gallery walk?",
      "¿Cuándo conviene ir a las galerías?",
    ),
    answer: pair(
      "Start around midday on a weekday from Tuesday to Friday. For Saturday, check Arróniz and Nordenhake first and reverse the walk if their afternoon window is short.",
      "Prueba a mediodía de martes a viernes. El sábado revisa primero Arróniz y Nordenhake. Si cierran temprano, recorre las paradas en sentido inverso.",
    ),
    stops: [
      [
        "omr",
        pair(
          "Begin with the building. This was a 1970s structure before it became a gallery. Notice where daylight falls and how the scale of the room changes the way you look at a work.",
          "Empieza por el edificio. La estructura es de los años setenta. Fíjate dónde cae la luz natural y cómo cambia la lectura de una obra con la altura de la sala.",
        ),
      ],
      [
        "maia",
        pair(
          "Continue to Casa Basalta on Colima. Give one piece a second look from the doorway on your way out. It is an easy way to compare this setting with the volume of OMR.",
          "Sigue a Casa Basalta en Colima. Al salir, vuelve a mirar una obra desde la puerta. Sirve para comparar la escala de este espacio con la de OMR.",
        ),
      ],
      [
        "arroniz",
        pair(
          "For the Tabasco stop, pick an artist from the exhibition page before your visit. Seeing a work at full scale can change your impression of a digital image entirely.",
          "Para la parada de Tabasco, elige a un artista en la página de la exposición antes de ir. Ver una pieza a escala real puede cambiar por completo la impresión que te dio en pantalla.",
        ),
      ],
      [
        "norden",
        pair(
          "End on Monterrey. Select the Mexico City program online, then note which other cities show work by the same artist. Save a name for the next time you visit.",
          "Termina en Monterrey. Abre el programa de Ciudad de México y busca en qué otras sedes ha expuesto el mismo artista. Guarda un nombre para la próxima visita.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "hospedaje",
    theme: "stay",
    slug: pair("boutique-hotels-roma-norte", "hoteles-boutique-roma-norte"),
    title: pair(
      "4 boutique hotels in Roma Norte, street by street",
      "4 hoteles boutique en Roma Norte, calle por calle",
    ),
    intro: pair(
      "Colima for galleries, Orizaba for walking between squares and Guanajuato for breakfast on Zacatecas. Start with the street you would like to wake up on.",
      "Colima para ir de galerías, Orizaba para caminar entre plazas y Guanajuato para desayunar en Zacatecas. Empieza por la calle en la que te gustaría despertar.",
    ),
    tip: pair(
      "Before booking a room in a converted house, ask which floor it is on, how to reach it and whether its windows face a patio or the street.",
      "Antes de reservar en una casona, pregunta en qué planta queda el cuarto, cómo se llega a él y si la ventana da al patio o a la calle.",
    ),

    question: pair(
      "Which one would you choose for a short first visit?",
      "¿Cuál elegir para una primera visita corta?",
    ),
    answer: pair(
      "Brick puts two useful walking streets, Orizaba and Álvaro Obregón, within easy reach. If you prefer a very small property and most of your plans are on Colima, start with Nima.",
      "Brick deja a la mano dos calles muy útiles para caminar, Orizaba y Álvaro Obregón. Si prefieres una casa pequeña y casi todos tus planes están en Colima, empieza por Nima.",
    ),
    stops: [
      [
        "nima",
        pair(
          "Four rooms make a difference here. A couple can focus on one room’s character, while two couples should check availability together. The design shops and galleries of Colima are the reason to choose this address.",
          "Cuatro habitaciones hacen la diferencia. Una pareja puede elegir por el carácter de un cuarto. Dos parejas deberían revisar disponibilidad juntas. La razón para escoger esta dirección son las tiendas y galerías de Colima.",
        ),
      ],
      [
        "valise",
        pair(
          "Choose this for a stay where the room itself is part of the plan. Compare the individual suites side by side and save the name of the one with the outdoor space or projector you want.",
          "Elige esta casa si la habitación es parte del plan. Compara las suites una por una y apunta el nombre de la que tiene el espacio exterior o el proyector que te interesa.",
        ),
      ],
      [
        "brick",
        pair(
          "A practical base if your party splits up during the day. One person can head towards Plaza Río de Janeiro, another to Luis Cabrera. Agree on a meeting time back at the lobby bar.",
          "Sirve si el grupo se separa durante el día. Unos pueden subir hacia la plaza Río de Janeiro y otros bajar a Luis Cabrera. Queden de verse de nuevo en el bar del hotel.",
        ),
      ],
      [
        "goliana",
        pair(
          "Choose Guanajuato for mornings on the southern streets of Roma Norte. Ask about the rooms overlooking the interior patio if you like to start slowly, then go out for breakfast on Zacatecas.",
          "Quédate en Guanajuato para explorar las calles del sur de la Roma Norte. Pregunta por las habitaciones al patio interior si te gusta empezar con calma. Luego sal a desayunar a Zacatecas.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "estancia",
    theme: "stay",
    slug: pair(
      "where-to-stay-condesa-mexico-city",
      "hoteles-en-la-condesa-cdmx",
    ),
    title: pair(
      "Where to stay in Condesa, 4 hotels near the parks",
      "4 hoteles en la Condesa cerca de los parques",
    ),
    intro: pair(
      "Pick a hotel by your morning routine. A run around Ámsterdam, a walk through Parque España and a swim before breakfast call for different addresses.",
      "Elige hotel según tu primera hora del día. Correr por Ámsterdam, caminar por el Parque España o nadar antes de desayunar llevan a direcciones distintas.",
    ),
    tip: pair(
      "Search for Hipódromo as well as Condesa. Several of the places closest to Parque México use Hipódromo in their postal address.",
      "Incluye Hipódromo en la búsqueda. Varios de los alojamientos más cercanos al Parque México usan ese nombre en su dirección.",
    ),

    question: pair(
      "Which hotel is a good base for both Condesa and Roma Norte?",
      "¿Desde qué hotel se llega bien a la Roma Norte a pie?",
    ),
    answer: pair(
      "Condesa DF is the useful starting point for a walk past Parque España towards Durango and Cibeles. For mornings entirely around Parque México, look at San Fernando instead.",
      "Desde Condesa DF puedes salir junto al Parque España rumbo a Durango y la Cibeles. Si prefieres pasar las mañanas alrededor del Parque México, mira San Fernando.",
    ),
    stops: [
      [
        "condesadf",
        pair(
          "On Avenida Veracruz, the park becomes part of the route home from the Roma. Ask which rooms have a terrace and whether your preferred one faces the street before comparing rates.",
          "En Avenida Veracruz, el parque forma parte del regreso desde la Roma. Antes de comparar tarifas, pregunta qué habitaciones tienen terraza y hacia dónde da la que te interesa.",
        ),
      ],
      [
        "fernando",
        pair(
          "This stretch of Iztaccíhuatl works well for going out twice in one day. Walk to Parque México early, return to rest, then head down the same street for a drink at Baltra.",
          "Este tramo de Iztaccíhuatl se presta para salir dos veces. Camina temprano al Parque México, regresa a descansar y al anochecer busca Baltra en la misma calle.",
        ),
      ],
      [
        "decu",
        pair(
          "For a longer stay, look at how the suite divides up sleeping and sitting space. The Culiacán address also puts you in a good position to explore the southern curve of Ámsterdam.",
          "Para una estancia larga, revisa cómo se reparten la sala y la zona de descanso en la suite. Culiacán también es buen punto de salida hacia la curva sur de Ámsterdam.",
        ),
      ],
      [
        "andaz",
        pair(
          "Pick this one if time by the pool is as important as a walk. Leave part of the morning free for the roof and use the afternoon to follow Aguascalientes towards its bakeries and cafés.",
          "Elige este hotel si pasar tiempo en la alberca te importa tanto como salir a caminar. Deja parte de la mañana para la azotea y sigue por Aguascalientes hacia las panaderías y cafés.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "barrios",
    theme: "stay",
    slug: pair("roma-norte-vs-condesa", "roma-norte-o-condesa"),
    title: pair(
      "Roma Norte or Condesa for a first trip to Mexico City?",
      "¿Roma Norte o Condesa para hospedarte en CDMX?",
    ),
    intro: pair(
      "Pick Condesa for leafy mornings around the parks. Pick Roma Norte for afternoons of galleries and dinner on foot. Here are four landmarks to use when comparing rooms on a map.",
      "Para empezar el día entre árboles, elige la Condesa. Para ir de galerías y salir a cenar a pie, la Roma Norte. Usa estas cuatro referencias para comparar alojamientos en el mapa.",
    ),
    tip: pair(
      "Save the places you will visit more than once. If two of those pins sit on the same street, that tells you more than the neighborhood name on the listing.",
      "Guarda los lugares a los que volverías más de una vez. Si dos de esos puntos caen sobre la misma calle, ya tienes una pista mejor que el nombre de la colonia en el anuncio.",
    ),

    question: pair(
      "Is it worth changing hotels to see both?",
      "¿Conviene cambiar de hotel para conocer las dos?",
    ),
    answer: pair(
      "For a short trip, stay in one place. The stretch between Parque España and Cibeles connects the two on foot. Look up the walk from the exact hotel entrance to your first reservation.",
      "En un viaje corto, quédate en un solo lugar. El tramo entre el Parque España y la Cibeles une las dos colonias a pie. Revisa el trayecto desde la puerta del hotel hasta tu primera reserva.",
    ),
    stops: [
      [
        "mexico",
        pair(
          "Choose the Hipódromo side of Condesa for a daily running loop or a bench in the shade. Look at the cross street as well as the distance. Avenida México and Avenida Ámsterdam are separate curves.",
          "Elige el lado de la Hipódromo si quieres correr a diario o sentarte a leer bajo los árboles. Fíjate en la esquina además de la distancia. Avenida México y Avenida Ámsterdam son curvas distintas.",
        ),
      ],
      [
        "espana",
        pair(
          "This is the compromise for a group split between the two neighborhoods. One way leads to the cafés of Condesa, the other towards Durango and the restaurants near Cibeles.",
          "Funciona para un grupo dividido entre las dos colonias. De un lado quedan los cafés de la Condesa. Del otro, Durango y los restaurantes alrededor de la Cibeles.",
        ),
      ],
      [
        "rio",
        pair(
          "Choose this part of Roma Norte for mornings among old mansions. Orizaba gives you a straight line to Colima and Álvaro Obregón. Check if the room faces a busy ground-floor business.",
          "Elige esta parte de Roma Norte para despertar entre casonas. Orizaba lleva directo a Colima y Álvaro Obregón. Pregunta si la habitación da hacia un local concurrido en planta baja.",
        ),
      ],
      [
        "cabrera",
        pair(
          "A base around Luis Cabrera puts you closer to the southern cafés and galleries. It is a good fit for breakfast on Zacatecas or an afternoon on Tabasco rather than a daily lap of the parks.",
          "Alrededor de Luis Cabrera quedan a la mano los cafés y galerías del sur. Conviene si te ves desayunando en Zacatecas o recorriendo Tabasco más seguido que dando la vuelta a los parques.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "domingo",
    theme: "walk",
    slug: pair("sunday-in-condesa", "que-hacer-en-la-condesa-en-domingo"),
    title: pair(
      "A Sunday morning in Condesa in 5 stops",
      "Qué hacer en la Condesa un domingo por la mañana",
    ),
    intro: pair(
      "Breakfast on Agustín Melgar, two parks and a final stop for something sweet. A Sunday route that can stretch to lunch or end after the first walk.",
      "Desayuno en Agustín Melgar, dos parques y una parada dulce al final. Una ruta de domingo que se puede alargar hasta la comida o terminar después de la primera caminata.",
    ),
    tip: pair(
      "Allow two to three hours with breakfast. If the first stop is busy, walk through Parque España before deciding where to eat.",
      "Calcula entre dos y tres horas con desayuno. Si hay mucha fila en la primera parada, da una vuelta por el Parque España antes de decidir dónde comer.",
    ),
    route: true,
    question: pair("How do I shorten the walk?", "¿Cómo se acorta la vuelta?"),
    answer: pair(
      "From Parque España go straight to Roxy on Fernando Montes de Oca. Save Ámsterdam and Parque México for another morning and avoid the return leg across the neighborhood.",
      "Desde el Parque España ve directo a Roxy en Fernando Montes de Oca. Deja Ámsterdam y el Parque México para otra mañana y ahórrate el regreso por la colonia.",
    ),
    stops: [
      [
        "lardo",
        pair(
          "If you have a table, share something to start while everyone decides on breakfast. Check the time before ordering a second round of coffee. There are two parks ahead.",
          "Si tienes mesa, pide algo al centro mientras todos deciden el desayuno. Mira la hora antes del segundo café. Todavía quedan dos parques por delante.",
        ),
      ],
      [
        "espana",
        pair(
          "Start at the quieter pond and find the ahuehuete. Use the path towards Avenida Sonora when you are ready to cross over to Hipódromo.",
          "Empieza junto al estanque y busca el ahuehuete. Cuando tengas ganas de seguir, toma el camino hacia Avenida Sonora para cruzar a la Hipódromo.",
        ),
      ],
      [
        "amsterdam",
        pair(
          "Take only the arc that leads you towards the park. Watch the curve of the balconies and note how the pedestrian path sits between two narrow lanes of traffic.",
          "Toma solo el arco que te acerca al parque. Mira la curva de los balcones y cómo el paso peatonal corre entre dos carriles estrechos de coches.",
        ),
      ],
      [
        "foro",
        pair(
          "The open plaza is the place to linger on Sunday. Watch the skaters or see what is happening under the pergolas, then head west for the last stop.",
          "La explanada es el lugar para quedarse un rato el domingo. Mira a los patinadores o asómate a las pérgolas antes de seguir al poniente hacia la última parada.",
        ),
      ],
      [
        "roxy",
        pair(
          "End at the Condesa branch. Ask about the day’s fruit ices while you decide between a cone and a cup. The walk back is easier with one hand free.",
          "Termina en la sucursal Condesa. Pregunta por las nieves de fruta del día mientras decides entre cono y vaso. Para seguir caminando, deja una mano libre.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "infancia",
    theme: "local",
    slug: pair("condesa-with-kids", "que-hacer-en-la-condesa-con-ninos"),
    title: pair(
      "Condesa with kids, 4 easy stops",
      "Qué hacer en la Condesa con niños",
    ),
    intro: pair(
      "Look for ducks, count the columns of an open-air stage or pick an ice cream flavor. Four small outings for families, grouped into two pairs so there is always an easy stopping point.",
      "Buscar patos, contar las columnas de un teatro al aire libre o escoger una nieve. Cuatro salidas pequeñas agrupadas en dos pares para poder terminar cuando se acabe la energía.",
    ),
    tip: pair(
      "With little ones, choose the pond and the stage. With more time, try the smaller park and an ice cream. There is no need to cross the neighborhood twice.",
      "Con los más chicos elige el estanque y el foro. Con más tiempo, prueba el parque pequeño y una nieve. Así evitas atravesar la colonia dos veces.",
    ),

    question: pair(
      "Which part of the outing is free?",
      "¿Qué parte del plan es gratis?",
    ),
    answer: pair(
      "The paths in both parks, the pond and the plaza by the stage are public spaces. Bring water and a sketchbook. Ice cream is the optional expense on this list.",
      "Los caminos de ambos parques, el estanque y la explanada del foro son espacios públicos. Lleva agua y una libreta para dibujar. La nieve es el gasto opcional de esta lista.",
    ),
    stops: [
      [
        "estanque",
        pair(
          "Begin with a small challenge. Find a duck in the shade and follow its wake instead of chasing it around the pond. You can sketch the ripples from the path without feeding the birds.",
          "Empieza con un reto. Encuentren un pato a la sombra y sigan con la vista la estela que deja. Desde el camino pueden dibujar las ondas del agua sin darle comida a las aves.",
        ),
      ],
      [
        "foro",
        pair(
          "Ask the children to count the tall white columns and spot the two water pitchers. Look for the curved path under the flowers and pick a meeting spot away from the middle of the skating area.",
          "Pide que cuenten las columnas blancas y encuentren los dos cántaros. Busquen el camino curvo bajo las flores y elijan un punto de reunión fuera del paso de los patinadores.",
        ),
      ],
      [
        "espana",
        pair(
          "For a shorter second outing, look for the big ahuehuete. Compare the shapes of fallen leaves and see who can spot the library before the path circles back.",
          "Para otra salida corta, busquen el gran ahuehuete. Comparen las formas de las hojas caídas y vean quién descubre primero la biblioteca antes de que el camino dé la vuelta.",
        ),
      ],
      [
        "roxy",
        pair(
          "A stop with a simple decision for younger visitors. Choose between a fruit ice and a creamy scoop, then compare the color with the fruit it came from.",
          "Una parada con una decisión sencilla para los más chicos. Elijan entre nieve de fruta y helado de leche. Luego comparen el color con el de la fruta que le da sabor.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "lago",
    theme: "walk",
    slug: pair("parque-mexico-condesa", "que-ver-en-parque-mexico"),
    title: pair(
      "Parque México, a first walk in Condesa",
      "Qué ver en el Parque México de la Condesa",
    ),
    intro: pair(
      "Find the clock that used to play music, the outdoor stage and the duck pond. A short guide to the park itself, with an extra stop on Avenida México for architecture lovers.",
      "Encuentra el reloj que tocaba música, el escenario al aire libre y el estanque de los patos. Una guía del parque con una parada extra en Avenida México si te gusta la arquitectura.",
    ),
    tip: pair(
      "Set aside 45 minutes for the park and use the white columns of the Foro as your meeting point. The park has several entrances along the curve.",
      "Aparta unos 45 minutos para el parque y usa las columnas blancas del foro como punto de encuentro. Hay varias entradas a lo largo de la curva.",
    ),

    question: pair(
      "Are Avenida México and Avenida Ámsterdam the same loop?",
      "¿Avenida México y Avenida Ámsterdam son la misma vuelta?",
    ),
    answer: pair(
      "Avenida México follows the edge of the park. Ámsterdam forms a wider circuit beyond it. If you have the energy, add a stretch of the shaded median after the park.",
      "Avenida México bordea el parque. Ámsterdam traza un circuito más amplio por fuera. Si quedan ganas, añade un tramo del camellón arbolado al terminar.",
    ),
    stops: [
      [
        "foro",
        pair(
          "Stand near the fountain with the two pitchers and face the stage. Notice how the pergolas draw a curve around the plaza while the five columns send your eye straight up.",
          "Párate junto a la fuente de los dos cántaros y mira al escenario. Las pérgolas dibujan una curva alrededor de la explanada mientras las cinco columnas llevan la mirada hacia arriba.",
        ),
      ],
      [
        "reloj",
        pair(
          "Look for the dial at the top of the tower. The detail worth knowing is below it. This was once a place to sit and listen to a public radio in the park.",
          "Busca la carátula en lo alto de la torre. El detalle que vale la pena imaginar queda abajo. Alguna vez la gente se sentaba aquí a escuchar el radio en pleno parque.",
        ),
      ],
      [
        "estanque",
        pair(
          "Follow the paths back into the trees. Take the side of the pond where the branches are reflected in the water. A few minutes here feel very different from the busy plaza.",
          "Vuelve a los caminos entre los árboles. Busca el lado del estanque donde las ramas se reflejan en el agua. Unos minutos aquí se sienten muy distintos al bullicio de la explanada.",
        ),
      ],
      [
        "basurto",
        pair(
          "For the optional last stop, stay outside and look up at number 187 from across Avenida México. The rounded balconies repeat the curves you have just followed on foot.",
          "Para la última parada opcional, mira el número 187 desde la acera opuesta de Avenida México. Las curvas de los balcones repiten las que acabas de recorrer a pie.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "insurgentes",
    theme: "local",
    slug: pair(
      "how-to-get-to-condesa-roma-norte",
      "como-llegar-a-la-condesa-y-roma-norte",
    ),
    title: pair(
      "How to get to Condesa and Roma Norte by Metro and Metrobús",
      "Cómo llegar a la Condesa y Roma Norte en Metro y Metrobús",
    ),
    intro: pair(
      "For Cibeles start at Metro Sevilla. For Parque México try Metrobús Sonora. Here are five destinations and the station to look for before you start walking.",
      "Para la Cibeles busca Metro Sevilla. Para el Parque México prueba Metrobús Sonora. Estas cinco referencias te ayudan a elegir estación según el punto al que quieres llegar.",
    ),
    tip: pair(
      "Metro Line 1 and Metrobús Line 1 are different services. The former runs along Chapultepec here. The latter follows Insurgentes, between the two neighborhoods.",
      "La Línea 1 del Metro y la Línea 1 del Metrobús son servicios distintos. En esta zona el primero corre por Chapultepec. El segundo sigue Insurgentes entre las dos colonias.",
    ),

    question: pair(
      "How do I choose the right stop for my hotel?",
      "¿Cómo elijo la parada para llegar a mi hotel?",
    ),
    answer: pair(
      "Save the exact street number first. Compare the walking route from two stations to the entrance. Before heading out, check the operators’ notices for any changes to service.",
      "Guarda el número exacto del hotel. Compara el recorrido a pie desde dos estaciones hasta la entrada. Antes de salir, revisa los avisos de ambos sistemas por si hay cambios en el servicio.",
    ),
    sources: [
      ["Metro Sevilla", "https://www.metro.cdmx.gob.mx/la-red/linea-1/sevilla"],
      [
        "Metro Chapultepec",
        "https://www.metro.cdmx.gob.mx/la-red/linea-1/chapultepec",
      ],
      [
        "Metrobús · Línea 1",
        "https://metrobus.cdmx.gob.mx/mapas-de-sistema/mapa-linea-1/L1-estaciones",
      ],
    ],
    stops: [
      [
        "cibeles",
        pair(
          "Metro Sevilla, Line 1. Choose the south exit marked for Roma Norte on Avenida Chapultepec. Set your walking destination to Plaza Villa de Madrid, the square around the fountain.",
          "Metro Sevilla, Línea 1. Elige la salida sur hacia la Roma Norte en Avenida Chapultepec. Marca como destino a pie la plaza Villa de Madrid, donde está la fuente.",
        ),
      ],
      [
        "shakespeare",
        pair(
          "Metro Chapultepec, Line 1. Look for the south exit on José Vasconcelos towards Condesa and navigate to Zamora 7. If you have a ticket, allow extra time to find the correct exit.",
          "Metro Chapultepec, Línea 1. Busca la salida sur sobre José Vasconcelos hacia la Condesa y sigue hasta Zamora 7. Si ya tienes boleto para la obra, deja margen para ubicar la salida.",
        ),
      ],
      [
        "lamm",
        pair(
          "Metrobús Álvaro Obregón, Line 1. From Insurgentes, walk east along the avenue towards Orizaba. The house at 99 is a good meeting place for a first walk in Roma Norte.",
          "Metrobús Álvaro Obregón, Línea 1. Desde Insurgentes avanza al oriente por la avenida hacia Orizaba. La casona del 99 es una buena cita para empezar a caminar por la Roma Norte.",
        ),
      ],
      [
        "mexico",
        pair(
          "Metrobús Sonora, Line 1. Take Avenida Sonora towards the parks, on the west side of Insurgentes. If your group is already inside Parque México, ask for a landmark such as the Foro Lindbergh.",
          "Metrobús Sonora, Línea 1. Toma Avenida Sonora rumbo a los parques, al poniente de Insurgentes. Si tu grupo ya está dentro del Parque México, pide una referencia como el Foro Lindbergh.",
        ),
      ],
      [
        "tizoncito",
        pair(
          "Metrobús Campeche, Line 1. The branch named Cholula is on Campeche itself. Follow the street west and watch the numbers as you approach 362-A.",
          "Metrobús Campeche, Línea 1. La sucursal llamada Cholula está en la propia calle de Campeche. Camina hacia el poniente y fíjate en la numeración al acercarte al 362-A.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "pizza",
    theme: "food",
    slug: pair("pizza-in-condesa", "pizzerias-en-la-condesa"),
    title: pair(
      "3 Condesa pizzerias for three kinds of night",
      "3 pizzerías en la Condesa para tres tipos de noche",
    ),
    intro: pair(
      "A quick slice on Chilpancingo, a Neapolitan pie near the park or a table on Alfonso Reyes. Choose by crust and by how long you want to sit down.",
      "Una rebanada rápida en Chilpancingo, una napolitana junto al parque o una mesa en Alfonso Reyes. Elige por la masa y por el tiempo que quieres quedarte.",
    ),
    tip: pair(
      "For a quick stop go to Bikini. If a puffy edge is the point of dinner, start with Ardente. For a group coming from the south of the neighborhood, meet on Alfonso Reyes.",
      "Para una parada rápida ve a Bikini. Si la orilla inflada es la razón de la cena, empieza por Ardente. Si todos vienen del sur de la colonia, queden en Alfonso Reyes.",
    ),

    question: pair(
      "Which one is close to Parque México?",
      "¿Cuál queda cerca del Parque México?",
    ),
    answer: pair(
      "Ardente on Laredo fits a walk around the park. If you are following the outer bend of Ámsterdam instead, compare the route from your nearest cross street to Chilpancingo.",
      "Ardente en Laredo encaja en una vuelta al parque. Si vienes por la curva exterior de Ámsterdam, compara desde tu esquina el camino hasta Chilpancingo.",
    ),
    stops: [
      [
        "bikini",
        pair(
          "A wide slice you can fold is a useful dinner between a walk and a show. Start with one to get a sense of the size before ordering a second. Look for number 35 on Chilpancingo.",
          "Una rebanada que se dobla resuelve la cena entre un paseo y una función. Pide una para medir el tamaño antes de encargar la segunda. Busca el 35 de Chilpancingo.",
        ),
      ],
      [
        "ardente",
        pair(
          "Sit down for this one. A simple tomato and cheese pizza lets you taste the difference between the soft centre and the blistered edge. Divide it as soon as it reaches the table.",
          "Aquí conviene sentarse. Una pizza sencilla con tomate y queso deja probar el contraste del centro suave con la orilla tostada. Repártanla apenas llegue a la mesa.",
        ),
      ],
      [
        "madonna",
        pair(
          "Ask about the dough and compare two toppings over a shared dinner. When sending friends the pin, choose the Alfonso Reyes branch. The Orizaba address would send them to Roma Norte.",
          "Pregunta por la masa y compara dos combinaciones para compartir. Al mandar la ubicación al grupo, elige la de Alfonso Reyes. La de Orizaba los llevaría a la Roma Norte.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "masa",
    theme: "food",
    slug: pair("taquerias-roma-norte", "taquerias-en-roma-norte"),
    title: pair(
      "4 taquerías in Roma Norte, counter or table?",
      "4 taquerías en Roma Norte, ¿barra o mesa?",
    ),
    intro: pair(
      "Choose between chicharrón, a Cantonese-style pork taco, a table with friends and a short menu on Chiapas. Four stops for different appetites in Roma Norte.",
      "Elige entre chicharrón, un taco de cerdo cantonés, una mesa con amigos y una carta corta en Chiapas. Cuatro opciones para distintos antojos en la Roma Norte.",
    ),
    tip: pair(
      "To taste two styles in one outing, order lightly at the first counter. Add salsa after the first bite so the seasoning of each filling comes through.",
      "Si vas a probar dos estilos en una salida, pide poco en la primera barra. Deja la salsa para el segundo bocado y prueba antes el sazón de cada relleno.",
    ),

    question: pair(
      "Where can a group sit down to eat tacos?",
      "¿Dónde se puede comer tacos en grupo y con calma?",
    ),
    answer: pair(
      "Try El Parnita on Yucatán. Look for local E2 because another restaurant shares the same street number. For a quick detour off the avenue, try Orinoco.",
      "Prueba El Parnita en Yucatán. Busca el local E2 porque hay otro comedor en el mismo número. Para una parada rápida sobre la avenida, elige Orinoco.",
    ),
    stops: [
      [
        "orinoco",
        pair(
          "Start with one chicharrón taco and one from the trompo. Compare the crunch with the softer meat, then try the salsas one at a time. This is the easiest stop to add to an Álvaro Obregón walk.",
          "Empieza con uno de chicharrón y otro de trompo. Compara el crujiente con la carne suave y prueba las salsas una por una. Es la parada más fácil de sumar a un paseo por Álvaro Obregón.",
        ),
      ],
      [
        "carinito",
        pair(
          "The Cantonese taco is the starting point if pork belly and a rich glaze appeal to you. Watch the last few seconds of preparation from the tiled counter before taking your plate outside.",
          "Empieza con el cantonés si te gusta el tocino de cerdo con una salsa intensa. Desde la barra de azulejos se ven los últimos segundos de preparación antes de salir con el plato.",
        ),
      ],
      [
        "parnita",
        pair(
          "Save this for a sit-down lunch. Order in rounds with the table so you can compare fillings before deciding which taco deserves a repeat. Check which menu is being served when you arrive.",
          "Deja este para una comida con sobremesa. Pidan por rondas para comparar rellenos y decidir cuál merece repetición. Pregunta qué menú están sirviendo a la hora de llegar.",
        ),
      ],
      [
        "alexis",
        pair(
          "A small menu makes the last decision simple. Ask which filling is on today and get a single taco if you have already eaten elsewhere. Double-check that your pin says Chiapas.",
          "Una carta corta simplifica la última decisión. Pregunta qué relleno hay ese día y pide una pieza si ya comiste en otra parada. Revisa que el mapa te mande a Chiapas.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "azotea",
    theme: "night",
    slug: pair("rooftop-bars-roma-norte", "terrazas-en-roma-norte"),
    title: pair(
      "3 rooftops in Roma Norte for sunset",
      "3 terrazas en Roma Norte para el atardecer",
    ),
    intro: pair(
      "A city panorama, a second floor just above the street and a rooftop tucked inside a house on Orizaba. Choose a terrace by the view you want at the table.",
      "Una panorámica de la ciudad, un segundo piso cerca de la calle y una azotea dentro de una casona en Orizaba. Elige terraza según lo que quieras ver desde la mesa.",
    ),
    tip: pair(
      "When you book, ask whether the table is outside, under cover or in an enclosed area. In the rainy months it is worth asking what happens if the weather turns.",
      "Al reservar, pregunta si la mesa está al aire libre, bajo cubierta o en un salón cerrado. En temporada de lluvias conviene saber qué pasa si cambia el tiempo.",
    ),

    question: pair(
      "Which rooftop would you choose for a wide view?",
      "¿Cuál elegir para ver la ciudad desde arriba?",
    ),
    answer: pair(
      "Supra is the pick for the skyline. Check sunset time for your date and arrive early enough to get upstairs. For a view closer to the neighboring roofs, pick Balmori.",
      "Supra es la elección para ver el horizonte. Consulta a qué hora se pone el sol ese día y llega con tiempo para subir. Si prefieres estar cerca de los techos vecinos, elige Balmori.",
    ),
    stops: [
      [
        "supra",
        pair(
          "Make this the main event if everyone wants to watch the light change over the city. Book before heading over and read the arrival policy. The time on your reservation is for the table.",
          "Haz de esta la parada principal si van a ver cómo cambia la luz en la ciudad. Reserva antes de salir y lee la política de llegada. La hora de la reserva es para estar en la mesa.",
        ),
      ],
      [
        "balmori",
        pair(
          "Two floors above Zacatecas, the appeal is the scale of the block. Start with a late coffee on the same street and head up for something to share. Check the earlier Sunday close.",
          "A dos pisos sobre Zacatecas, el atractivo es la escala de la cuadra. Empieza con un café tarde en la misma calle y sube a compartir algo. El domingo revisa el cierre temprano.",
        ),
      ],
      [
        "roof",
        pair(
          "Choose the rooftop by its own name when booking. The café downstairs is a different plan, even though both use number 131. Check the opening time before inviting friends for an early drink.",
          "Al reservar, busca la azotea por su propio nombre. El café de abajo es otro plan aunque ambos usen el 131. Confirma la hora de apertura antes de citar temprano a tus amigos.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "obregon",
    theme: "walk",
    slug: pair(
      "avenida-alvaro-obregon-roma-norte",
      "avenida-alvaro-obregon-roma-norte",
    ),
    title: pair(
      "Walking Álvaro Obregón in Roma Norte",
      "Avenida Álvaro Obregón a pie por la Roma Norte",
    ),
    intro: pair(
      "Use the tree-lined median as a spine for a coffee, a cultural center, tacos and Mexican fashion. Five addresses in rising order along one of the Roma’s best walking streets.",
      "Usa el camellón arbolado para enlazar un café, un centro cultural, tacos y moda mexicana. Cinco direcciones en orden ascendente por una de las mejores avenidas para caminar en la Roma.",
    ),
    tip: pair(
      "Start at 64 and follow the numbers towards Insurgentes. Check both sidewalks at each intersection. The median is the nicest place to walk, but the doors are on either side.",
      "Empieza en el 64 y sigue la numeración hacia Insurgentes. En cada esquina mira las dos aceras. El camellón es la mejor parte del paseo, pero las puertas están a los lados.",
    ),
    route: true,
    question: pair(
      "How much time should I set aside?",
      "¿Cuánto tiempo le dedico?",
    ),
    answer: pair(
      "An hour is enough for a first look and a coffee. Give it an afternoon if you want to go into Casa Lamm or try on clothes. Leave the last stop for sunset if you have a reservation.",
      "Una hora alcanza para reconocer la avenida y tomar café. Dedícale la tarde si vas a entrar a Casa Lamm o a probarte ropa. Guarda la última parada para el atardecer si tienes reserva.",
    ),
    stops: [
      [
        "quent",
        pair(
          "Buy a coffee at 64 and look across the median towards Máximo. The close numbers make it easy to see how the avenue divides into two distinct walks, one on each side.",
          "Pide café en el 64 y mira al otro lado del camellón hacia Máximo. La cercanía de los números ayuda a entender que en esta avenida hay dos paseos, uno por acera.",
        ),
      ],
      [
        "lamm",
        pair(
          "At the corner with Orizaba, pause for the façade before checking the cultural program. If time is short, follow the line of the garden from the sidewalk and continue to the next crossing.",
          "En la esquina con Orizaba, detente frente a la fachada antes de consultar la cartelera. Si vas con prisa, sigue el jardín desde la banqueta hasta el siguiente cruce.",
        ),
      ],
      [
        "orinoco",
        pair(
          "At 100 the taco counter makes an easy lunch break. If you started after a big breakfast, save the address and carry on towards the next stretch of the median.",
          "En el 100, la taquería resuelve una comida rápida. Si saliste después de un desayuno largo, guarda la dirección y sigue por el siguiente tramo del camellón.",
        ),
      ],
      [
        "supra",
        pair(
          "At 151, look up. If you plan to end here, note the entrance as you walk past and come back after the last shop. A rooftop reservation is useful for a second view of the avenue.",
          "En el 151 mira hacia arriba. Si vas a terminar aquí, ubica la entrada al pasar y vuelve después de la última tienda. Una mesa en la azotea permite mirar la avenida desde otro ángulo.",
        ),
      ],
      [
        "carla",
        pair(
          "Number 200 is the final stop. Look at the shapes of the garments and ask how a piece was put together. From here you can head towards Insurgentes or retrace the walk on the other sidewalk.",
          "La última parada es el 200. Fíjate en la forma de las prendas y pregunta cómo se armó una pieza. Desde aquí puedes seguir hacia Insurgentes o volver por la otra banqueta.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "teatro",
    theme: "night",
    slug: pair(
      "things-to-do-in-condesa-at-night",
      "que-hacer-en-la-condesa-de-noche",
    ),
    title: pair(
      "Condesa at night, theatre, concerts and a late bite",
      "Qué hacer en la Condesa de noche",
    ),
    intro: pair(
      "Choose a play on Zamora or a concert under Circuito Interior, then build dinner around the ticket. Four ideas for an evening on the western side of Condesa.",
      "Elige una obra en Zamora o un concierto bajo Circuito Interior y arma la cena a partir del boleto. Cuatro ideas para pasar la noche al poniente de la Condesa.",
    ),
    tip: pair(
      "Start with the door time on your ticket. Pick one performance and one meal, then check the walk between them before booking dinner.",
      "Empieza por la hora de acceso que aparece en tu boleto. Elige una función y una comida. Revisa el camino entre ambas antes de reservar la mesa.",
    ),

    question: pair(
      "What if there is no show on my date?",
      "¿Qué hago si no hay función ese día?",
    ),
    answer: pair(
      "Make dinner the plan. Share a few plates at Lardo or ask about a table on the rooftop at Esquina Común. Look up opening days before setting off, especially early in the week.",
      "Haz de la cena el plan. Comparte platos en Lardo o pregunta por una mesa en la azotea de Esquina Común. Consulta los días de apertura antes de salir, sobre todo a principios de semana.",
    ),
    stops: [
      [
        "shakespeare",
        pair(
          "For a theatre night, check which room appears on the ticket and how long the play runs. If you are still learning Spanish, ask about the language and format of the performance before buying.",
          "Para una noche de teatro, revisa qué sala aparece en el boleto y cuánto dura la obra. Si alguien del grupo está aprendiendo español, pregunta por el idioma y el formato antes de comprar.",
        ),
      ],
      [
        "bajo",
        pair(
          "For live music, look at the full bill. The time the doors open may be well before the first set. The venue is under the overpass, so share the actual map pin with your group.",
          "Para música en vivo, revisa el cartel completo. Puede pasar un buen rato entre la apertura y el primer grupo. El foro queda bajo el puente. Comparte el punto preciso del mapa.",
        ),
      ],
      [
        "lardo",
        pair(
          "Go before the show if you want to order several plates. Tell the team when you need to leave and check the time again before adding a final dish for the table.",
          "Ve antes de la función si quieres pedir varios platos. Comenta a qué hora tienes que irte y vuelve a mirar el reloj antes de pedir algo más al centro.",
        ),
      ],
      [
        "esquina",
        pair(
          "For a night with no fixed curtain time, see if you can reserve the terrace for dinner. This one is better when you can let the kitchen and conversation set the pace.",
          "Si la noche no depende de un telón, busca reserva para cenar en la terraza. Es un plan para dejar que la cocina y la conversación marquen el ritmo.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "telas",
    theme: "shopping",
    slug: pair("where-to-shop-condesa", "tiendas-y-regalos-en-la-condesa"),
    title: pair(
      "Shopping in Condesa, 4 places for a gift",
      "4 tiendas en la Condesa para encontrar un regalo",
    ),
    intro: pair(
      "A Mexican clothing label, two very different bookshops and a box of Persian pastries. Match the stop to the person you have in mind.",
      "Una firma de ropa mexicana, dos librerías muy distintas y una caja de repostería persa. Elige la parada según la persona que tienes en mente.",
    ),
    tip: pair(
      "Buy the books first and the pastries last. If you are giving clothing, check the exchange window and ask whether the recipient needs the original receipt.",
      "Compra primero los libros y deja los panes para el final. Si vas a regalar ropa, pregunta cuánto tiempo hay para cambios y si hace falta llevar el recibo original.",
    ),

    question: pair(
      "What fits in a small suitcase?",
      "¿Qué cabe en una maleta pequeña?",
    ),
    answer: pair(
      "A slim edition from the Fondo de Cultura Económica or a paperback from Under the Volcano travels well. For a dinner invitation in town, the bakery is a good last stop.",
      "Una edición delgada del Fondo de Cultura Económica o un libro de bolsillo de Under the Volcano viajan bien. Para una cena en la ciudad, deja la panadería como última parada.",
    ),
    stops: [
      [
        "nipa",
        pair(
          "For someone whose style you know, compare the drape of two fabrics in person. Note the measurements of a garment they already own before visiting the Mazatlán shop.",
          "Para alguien cuyo estilo conoces, compara en persona la caída de dos telas. Antes de ir a la tienda de Mazatlán, anota las medidas de una prenda que ya use.",
        ),
      ],
      [
        "fce",
        pair(
          "For a reader of Spanish, start with a Mexican author and ask for a short edition. Take a moment to look at how the bookstore fits inside the old cinema before you leave.",
          "Para quien lee en español, empieza por un autor mexicano y pregunta por una edición breve. Antes de salir, mira cómo se acomoda la librería dentro del antiguo cine.",
        ),
      ],
      [
        "volcano",
        pair(
          "For a reader of English who enjoys a surprise, browse secondhand titles upstairs on Celaya. Check the opening hours and allow time to leaf through more than one shelf.",
          "Para quien lee en inglés y disfruta la sorpresa, sube a buscar títulos de segunda mano en Celaya. Consulta el horario y deja tiempo para revisar más de un estante.",
        ),
      ],
      [
        "banu",
        pair(
          "When you are bringing dessert to a friend’s house, ask for a selection of small pastries. Check which ones contain nuts and which will travel best on the way to dinner.",
          "Si te toca llevar el postre a casa de amigos, pide una selección de piezas chicas. Pregunta cuáles llevan nueces y cuáles aguantan mejor el trayecto a la cena.",
        ),
      ],
    ],
  }),
  feature({
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    art: "cruce",
    theme: "walk",
    slug: pair(
      "walk-condesa-to-roma-norte",
      "de-la-condesa-a-roma-norte-a-pie",
    ),
    title: pair(
      "From Condesa to Roma Norte on foot",
      "De la Condesa a Roma Norte a pie",
    ),
    intro: pair(
      "A half-day walk between the parks, the Cibeles fountain and a bookshop in Roma Norte. Five stops with a natural break in the middle for lunch on Durango.",
      "Una caminata de medio día entre los parques, la Cibeles y las librerías de la Roma. Cinco paradas con una pausa a medio camino para comer en Durango.",
    ),
    tip: pair(
      "Start at Parque España and finish on Córdoba. If lunch is the only time you have booked, work backwards from Durango and treat the last two stops as flexible.",
      "Empieza en el Parque España y termina en Córdoba. Si la comida es la única reserva del día, calcula la salida desde la cita en Durango y deja abiertas las dos últimas paradas.",
    ),
    route: true,
    question: pair(
      "Can I do the route in reverse?",
      "¿Puedo hacer la ruta al revés?",
    ),
    answer: pair(
      "Yes. Start at Casa Bosques after it opens, walk to the square and continue west to Cibeles. Save the shade of Parque España for the last stretch. The map button lists the original order.",
      "Sí. Empieza en Casa Bosques cuando abra, pasa por la plaza y sigue al poniente hasta la Cibeles. Deja la sombra del Parque España para el final. El botón del mapa abre el orden original.",
    ),
    stops: [
      [
        "espana",
        pair(
          "Begin under the trees. Before heading out, choose the side of the park towards Avenida Veracruz. Look for the change from curved Condesa streets to the straighter blocks of the Roma.",
          "Empieza bajo los árboles. Al salir, busca el lado de Avenida Veracruz. Fíjate en el paso de las calles curvas de la Condesa a las cuadras más rectas de la Roma.",
        ),
      ],
      [
        "contramar",
        pair(
          "Use Durango 200 as the lunch anchor. If you have a table, leave time for a shared fish. If you are walking straight through, keep this address as your marker for the turn towards the fountain.",
          "Usa Durango 200 como referencia para comer. Si tienes mesa, deja tiempo para compartir un pescado. Si vas de largo, guarda la dirección como señal del giro hacia la fuente.",
        ),
      ],
      [
        "cibeles",
        pair(
          "At Plaza Villa de Madrid, find a point on the outer sidewalk where you can see the lions and the chariot. Rejoin Durango towards Orizaba for the next leg.",
          "En la plaza Villa de Madrid busca un punto en la acera exterior desde donde se vean los leones y el carro. Retoma Durango rumbo a Orizaba para el siguiente tramo.",
        ),
      ],
      [
        "rio",
        pair(
          "The second fountain has an entirely different setting. Sit under the trees, find the replica of David and look up at the roofline of the Casa de las Brujas on the corner.",
          "La segunda fuente cambia de escenario. Siéntate bajo los árboles, busca la réplica del David y levanta la vista hacia el techo de la Casa de las Brujas en la esquina.",
        ),
      ],
      [
        "bosques",
        pair(
          "Finish with the photography books at Córdoba 25. It is a good place to look for a different view of the city you just walked through. If the shop is closed, end the route at the square.",
          "Termina entre los libros de fotografía de Córdoba 25. Es un buen lugar para buscar otra mirada sobre la ciudad que acabas de recorrer. Si la tienda está cerrada, termina en la plaza.",
        ),
      ],
    ],
  }),
];
