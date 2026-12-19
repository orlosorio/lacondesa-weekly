import { pair, type PlaceId } from "./places";

function next(id: PlaceId, en: string, es: string) {
  return { id, note: pair(en, es) };
}

export const pairings: Record<PlaceId, ReturnType<typeof next>> = {
  mexico: next(
    "basurto",
    "Carry the geometry of the Foro Lindbergh out onto Avenida México. Look for it again in the stacked balconies at number 187.",
    "Llévate en la memoria la geometría del Foro Lindbergh. Vuelve a buscarla en los balcones del número 187 de Avenida México.",
  ),
  espana: next(
    "mexico",
    "Follow Avenida Sonora to compare two very different parks. Trade the quiet pond for a broad stage where people practise dance steps.",
    "Sigue por Sonora para comparar los dos parques. Del estanque tranquilo pasas a una explanada donde la gente ensaya pasos de baile.",
  ),
  amsterdam: next(
    "hola",
    "Break the circuit at number 135. A guisado taco makes a good halfway snack before you pick up the median again.",
    "Interrumpe la vuelta a la altura del 135. Un taco de guisado es buena pausa antes de regresar al camellón.",
  ),
  popo: next(
    "volcano",
    "Walk towards Celaya for a book to read back by the fountain. Check the store’s hours before making the detour.",
    "Ve a Celaya por un libro para leer junto a la fuente de regreso. Consulta el horario de la librería antes de desviarte.",
  ),
  basurto: next(
    "mexico",
    "Keep Avenida México as a handrail until you reach the park. Compare the building’s vertical lines with the horizontal sweep of the pergolas.",
    "Sigue la avenida hasta el parque. Compara las líneas verticales del edificio con el trazo horizontal de las pérgolas.",
  ),
  pendulo: next(
    "amsterdam",
    "For the first chapter of your new book, look for a bench along the median where Nuevo León meets the oval.",
    "Para estrenar el libro, busca una banca en el camellón donde Nuevo León cruza el óvalo.",
  ),
  fce: next(
    "capilla",
    "Ask for a book by Alfonso Reyes, then make an appointment to visit the rooms where he worked on Benjamín Hill.",
    "Pregunta por un libro de Alfonso Reyes y haz cita para conocer los cuartos donde trabajaba, en Benjamín Hill.",
  ),
  volcano: next(
    "popo",
    "Bring the paperback back down to street level. The tilework on the nearby fountain is worth a look on the way to Roma.",
    "Baja con tu nueva lectura a la calle. Vale la pena detenerse a ver los azulejos de la fuente rumbo a la Roma.",
  ),
  capilla: next(
    "fce",
    "Continue the literary afternoon on Tamaulipas. Look for the Fondo editions of the author’s collected works.",
    "Sigue la tarde literaria sobre Tamaulipas. Busca los tomos de las obras completas de Reyes editadas por el Fondo.",
  ),
  chiquitito: next(
    "botanico",
    "If a quick coffee turns into lunch with friends, check for a table a little further along Alfonso Reyes.",
    "Si el café se convierte en comida entre amigos, pregunta por una mesa sin salir de Alfonso Reyes.",
  ),
  curiosa: next(
    "banu",
    "For something to go with your drink, look for the pastry case at number 206 on the same street.",
    "Para acompañar la bebida, date una vuelta por la vitrina del número 206 de la misma calle.",
  ),
  banu: next(
    "curiosa",
    "Walk a few doors down Aguascalientes if someone would prefer a pressed juice or something savoury with breakfast.",
    "Camina unas puertas por Aguascalientes si alguien quiere un jugo prensado o algo salado para el desayuno.",
  ),
  maque: next(
    "mexico",
    "Take your bread across to the park. The shady paths are a pleasant change of pace after the breakfast tables on Ozuluama.",
    "Cruza al parque con el pan. Después del movimiento de las mesas de Ozuluama se agradecen las veredas bajo los árboles.",
  ),
  botanico: next(
    "felina",
    "If you booked a late table, head towards Ometusco for one more conversation away from the dinner crowd.",
    "Si reservaste tarde, sigue hacia Ometusco para alargar la conversación lejos del movimiento de la cena.",
  ),
  merotoro: next(
    "amsterdam",
    "Follow the curve in either direction after your meal. Cross back through Parque México for a shortcut instead of doing a full lap.",
    "Al salir, sigue la curva en cualquier sentido. Si no quieres dar la vuelta completa, corta camino por el Parque México.",
  ),
  esquina: next(
    "espana",
    "If you arrive early for your reservation, walk towards the big trees on the east side of Condesa and back.",
    "Si llegas con tiempo antes de la reservación, da una vuelta hacia los árboles del lado oriente de la Condesa.",
  ),
  jowong: next(
    "esquina",
    "Keep this second address on the west side of Condesa for a return visit, especially if your next meal is for two.",
    "Guarda esta otra dirección del poniente de la Condesa para volver otro día, sobre todo si la próxima comida es en pareja.",
  ),
  hola: next(
    "maque",
    "For a sweet finish after the guisados, leave the oval towards Ozuluama and choose a piece of bread for the walk home.",
    "Después de los guisados, sal del óvalo hacia Ozuluama y elige una pieza de pan dulce para el camino.",
  ),
  tizoncito: next(
    "fce",
    "If you are here in the afternoon, take a look inside the old cinema on Tamaulipas before deciding on dessert.",
    "Si vienes por la tarde, asómate al antiguo cine de Tamaulipas antes de decidir el postre.",
  ),
  baltra: next(
    "merotoro",
    "For dinner beforehand, book on Ámsterdam and leave a gap to walk the curve to Iztaccíhuatl.",
    "Si quieres cenar antes, reserva sobre Ámsterdam y deja un rato para caminar por la curva hacia Iztaccíhuatl.",
  ),
  clandestina: next(
    "espana",
    "Before the bar, spend the last of the daylight by the pond. Meet your friends on the Sonora side of the park.",
    "Antes del bar, aprovecha la última luz junto al estanque. Queda con tus amigos del lado de Sonora.",
  ),
  felina: next(
    "botanico",
    "Start the evening outdoors on Alfonso Reyes before settling in on Ometusco. Reserve the dinner table first.",
    "Empieza la noche al aire libre en Alfonso Reyes antes de instalarte en Ometusco. Reserva primero la mesa para cenar.",
  ),
  bardos: next(
    "pendulo",
    "If a friend is waiting for you, arrange to meet over coffee on Nuevo León after your appointment.",
    "Si te espera alguien, queden de tomar un café sobre Nuevo León al terminar tu cita.",
  ),
  rio: next(
    "brujas",
    "Walk around the square to number 56. After dark, swap the view of the pointed roof for a seat in the bar below.",
    "Rodea la plaza hasta el número 56. Al anochecer, cambia la vista del techo en punta por una mesa en el bar de abajo.",
  ),
  cabrera: next(
    "lamm",
    "Go north along Orizaba to reach the gallery. The wide median on Álvaro Obregón gives you a good view of the house.",
    "Camina al norte por Orizaba para llegar a la galería. Desde el camellón de Álvaro Obregón se ve bien la casa.",
  ),
  cibeles: next(
    "contramar",
    "For lunch, take Durango and look for number 200. Check table availability before leaving the square.",
    "Para comer, toma Durango y busca el número 200. Confirma si hay mesa antes de salir de la plaza.",
  ),
  modo: next(
    "rosetta",
    "Stay on Colima for a pastry after the exhibition. Look at the bakery packaging with the museum’s collection still fresh in mind.",
    "Sigue por Colima en busca de pan después de la muestra. Mira el empaque de la panadería con la colección del museo todavía fresca.",
  ),
  lamm: next(
    "modo",
    "Head to Colima to switch from the scale of a grand house to the small design decisions behind everyday things.",
    "Ve a Colima para pasar de la escala de una casona a los detalles de diseño de los objetos cotidianos.",
  ),
  rosetta: next(
    "rio",
    "Carry the bakery bag up Orizaba and find a bench looking towards the fountain to split your pastries.",
    "Sube por Orizaba con la bolsa de pan y busca una banca frente a la fuente para repartir las piezas.",
  ),
  almanegra: next(
    "medellin",
    "From Zacatecas, continue south towards Campeche. Compare the aroma of freshly ground coffee with the spice stalls inside the market.",
    "Desde Zacatecas, baja hacia Campeche. Compara el aroma del café recién molido con el de los puestos de especias del mercado.",
  ),
  contramar: next(
    "cibeles",
    "Leave a little extra time after the fish to walk to Plaza Villa de Madrid. It’s a natural place to split up or keep exploring Roma.",
    "Después del pescado, camina hasta la Plaza Villa de Madrid. Desde ahí pueden despedirse o seguir recorriendo la Roma.",
  ),
  alexis: next(
    "cabrera",
    "For a sit-down break after the tacos, point your walk towards the quieter of the two squares on Orizaba.",
    "Para descansar después de los tacos, dirige la caminata a la más tranquila de las dos plazas de Orizaba.",
  ),
  brujas: next(
    "rio",
    "Before the bar opens, walk around the fountain and try spotting the architectural detail that gave the building its nickname.",
    "Antes de que abra el bar, rodea la fuente e intenta encontrar el detalle que le dio su apodo al edificio.",
  ),
  capital: next(
    "contramar",
    "Plan a table at number 200 after your appointment at 230. Both addresses are on Durango.",
    "Planea una comida en el número 200 al terminar tu cita en el 230. Las dos direcciones están sobre Durango.",
  ),
  medellin: next(
    "tonala",
    "Check showtimes over lunch at the market. A screening gives the rest of your afternoon in Roma Sur a natural starting time.",
    "Revisa la cartelera mientras comes en el mercado. La función te da una hora para seguir el paseo por la Roma Sur.",
  ),
  tonala: next(
    "parados",
    "Trade the cinema seats for a standing counter on Monterrey and discuss the ending over tacos.",
    "Cambia la butaca por una barra de pie en Monterrey y discute el final de la película entre tacos.",
  ),
  parados: next(
    "medellin",
    "If you come by day, head back towards Campeche to look for fresh fruit to finish the meal.",
    "Si vienes de día, regresa hacia Campeche para buscar fruta fresca de postre.",
  ),
  logia: next(
    "medellin",
    "After a morning appointment, set aside a little time for lunch and a look through the produce stalls.",
    "Después de una cita por la mañana, aparta un rato para comer y recorrer los puestos de frutas y verduras.",
  ),
  nin: next(
    "mucho",
    "Continue east to Milán. After breakfast, the story of how cacao travels from bean to cup makes a good second course.",
    "Sigue al oriente hasta Milán. Después del desayuno, conoce el recorrido del cacao desde la semilla hasta la taza.",
  ),
  mucho: next(
    "cera",
    "For a second indoor stop, walk towards the low street numbers on Londres. Both museums occupy old houses in Juárez.",
    "Para otra parada bajo techo, camina hacia los números bajos de Londres. Ambos museos ocupan antiguas casonas de la Juárez.",
  ),
  cera: next(
    "mucho",
    "Switch senses on Milán, where the smell of cacao takes over from the visual guessing game on Londres.",
    "Cambia de sentido en Milán, donde el aroma del cacao toma el lugar de las adivinanzas visuales de Londres.",
  ),
  bazar: next(
    "angel",
    "When you finish browsing, head north towards Reforma. The golden figure above the trees will help you get your bearings.",
    "Al terminar de curiosear, camina al norte hacia Reforma. La figura dorada sobre los árboles te ayuda a orientarte.",
  ),
  angel: next(
    "diana",
    "Follow Reforma towards Chapultepec. Look back as you walk to see the column framed by the trees along the boulevard.",
    "Sigue por Reforma rumbo a Chapultepec. De vez en cuando voltea para ver cómo los árboles enmarcan la columna.",
  ),
  diana: next(
    "altar",
    "Continue towards the park and follow the signs for the first section. The path to the columns takes you off the busy avenue.",
    "Continúa hacia el bosque y busca las señales de la primera sección. El camino a las columnas te aleja del ruido de la avenida.",
  ),
  altar: next(
    "castle",
    "Look up through the trees for the castle. Leave time for the uphill approach before the museum’s last admission.",
    "Busca el Castillo entre los árboles. Deja tiempo para la subida antes de la última entrada al museo.",
  ),
  castle: next(
    "lago",
    "After descending the hill, change the view from rooftops to water. Check the cultural program for an afternoon performance.",
    "Al bajar del cerro, cambia la vista de las azoteas por la del agua. Consulta si hay alguna función por la tarde.",
  ),
  mam: next(
    "tamayo",
    "Compare the curves of the modern art museum with the angles of the Tamayo across Reforma. Use the designated pedestrian crossing.",
    "Compara las curvas del museo con los ángulos del Tamayo al otro lado de Reforma. Usa el cruce peatonal señalado.",
  ),
  tamayo: next(
    "mna",
    "Follow the park edge towards Anthropology. Even if you only have time for one gallery, make a stop in the courtyard.",
    "Sigue por la orilla del bosque rumbo a Antropología. Aunque solo te alcance para una sala, haz una pausa en el patio.",
  ),
  mna: next(
    "tamayo",
    "For a change in scale, follow the paths towards the smaller contemporary art museum and study its stepped profile from the lawn.",
    "Para cambiar de escala, sigue los senderos hacia el museo de arte contemporáneo y observa su perfil escalonado desde el pasto.",
  ),
  lago: next(
    "mam",
    "If the lake is your first stop, finish the afternoon among outdoor sculptures on the Reforma side of the park.",
    "Si empiezas en el lago, termina la tarde entre esculturas al aire libre del lado de Reforma.",
  ),
  restRosetta: next(
    "maia",
    "Before your meal, cross Colima for an exhibition inside Casa Basalta.",
    "Antes de sentarte a comer, cruza Colima para ver la exposición de Casa Basalta.",
  ),
  maximo: next(
    "quent",
    "Cross the median at the intersection for a coffee on the even-numbered side of the avenue.",
    "Cruza el camellón por la esquina para tomar café en la acera de los pares.",
  ),
  meroma: next(
    "modo",
    "The museum is across the street. Its exhibitions make an easy pre-lunch stop.",
    "El museo queda enfrente. Aprovecha la exposición antes de comer.",
  ),
  expendio: next(
    "parnita",
    "At the same street number you can choose your tacos individually on another visit.",
    "En el mismo número hay otra opción para cuando prefieras elegir tus tacos a la carta.",
  ),
  quent: next(
    "maximo",
    "If you have a table booked at Máximo, the café is on the opposite side of the avenue.",
    "Si reservaste en Máximo, el café queda del otro lado de la avenida.",
  ),
  buna: next(
    "rio",
    "Take the short walk to the square and find the bronze David among the trees.",
    "Camina hasta la plaza y busca al David de bronce entre los árboles.",
  ),
  cardinal: next(
    "omr",
    "Keep to Córdoba and follow the numbers down to the gallery at 100.",
    "Sigue por Córdoba en dirección a los números bajos hasta la galería del 100.",
  ),
  lalo: next(
    "almanegra",
    "If you like a second coffee after breakfast, cross to the coffee bar at 180.",
    "Si te gusta alargar el desayuno con otro café, cruza a la barra del 180.",
  ),
  madre: next(
    "cabrera",
    "Stay on Orizaba for a bench beside the fountain in Plaza Luis Cabrera.",
    "Sigue por Orizaba para encontrar una banca cerca de la fuente de la plaza Luis Cabrera.",
  ),
  limantour: next(
    "lamm",
    "Start earlier with a look at the house on the opposite side of the median.",
    "Empieza la tarde con una visita a la casona del otro lado del camellón.",
  ),
  rayo: next(
    "cibeles",
    "Use the fountain as a meeting point before walking to Salamanca.",
    "Antes de caminar a Salamanca, queden de verse en la fuente.",
  ),
  nadie: next(
    "cardinal",
    "Start on nearby Córdoba for coffee before the evening shifts to vinyl.",
    "Empieza con un café en Córdoba antes de pasar a los vinilos.",
  ),
  bosques: next(
    "rio",
    "Head to the square to leaf through your find on a bench.",
    "Estrena tu lectura en una banca de la plaza.",
  ),
  grados: next(
    "rosetta",
    "Cross to number 179 for bread on your way home.",
    "Cruza al 179 para llevarte pan a casa.",
  ),
  carla: next(
    "supra",
    "Finish the afternoon with a view over the avenue from number 151.",
    "Cierra la tarde con una vista de la avenida desde el 151.",
  ),
  delirio: next(
    "modo",
    "Walk towards number 145 to see how the museum looks at everyday objects.",
    "Sigue al 145 para ver cómo aborda el museo los objetos de todos los días.",
  ),
  omr: next(
    "cardinal",
    "Compare notes over coffee further along Córdoba.",
    "Comparen impresiones con un café en la misma calle.",
  ),
  arroniz: next(
    "norden",
    "Make a second stop on Monterrey to compare two curatorial programs.",
    "Haz una segunda parada en Monterrey para comparar dos programas curatoriales.",
  ),
  maia: next(
    "meroma",
    "For lunch, the kitchens of Meroma are almost opposite the gallery.",
    "Para comer, la cocina de Meroma queda casi enfrente de la galería.",
  ),
  norden: next(
    "nima",
    "Consider a base on Colima if you plan several days of gallery visits.",
    "Si planeas varios días de galerías, considera hospedarte en Colima.",
  ),
  nima: next(
    "grados",
    "Follow Colima down to number 180 for Mexican design.",
    "Camina por Colima hacia el 180 para ver diseño mexicano.",
  ),
  valise: next(
    "cibeles",
    "On your first walk, use Cibeles to get your bearings on the western side of Roma Norte.",
    "En tu primer paseo, ubica la Cibeles para orientarte al poniente de la Roma Norte.",
  ),
  brick: next(
    "lamm",
    "Casa Lamm makes a good first stop for a walk along Álvaro Obregón.",
    "Casa Lamm sirve de punto de partida para recorrer Álvaro Obregón.",
  ),
  goliana: next(
    "lalo",
    "Head out towards Zacatecas if you want breakfast in a livelier room.",
    "Sal hacia Zacatecas si te apetece desayunar en un salón más animado.",
  ),
  condesadf: next(
    "espana",
    "Spend the gap between checkout and lunch beside the trees in Parque España.",
    "Aprovecha el rato entre la salida del hotel y la comida bajo los árboles del Parque España.",
  ),
  fernando: next(
    "baltra",
    "For an evening on the same street, find the bar at 36D.",
    "Para salir sin cambiar de calle, busca el bar del 36D.",
  ),
  decu: next(
    "chiquitito",
    "Walk over to Alfonso Reyes for your first coffee.",
    "Acércate a Alfonso Reyes por el primer café del día.",
  ),
  andaz: next(
    "banu",
    "Walk along Aguascalientes to pick up Persian pastries at 206.",
    "Sigue por Aguascalientes hasta el 206 para probar repostería persa.",
  ),
  foro: next(
    "reloj",
    "Look for another Art Deco landmark among the trees at the southern end of the park.",
    "Busca otro detalle art déco entre los árboles del lado sur del parque.",
  ),
  reloj: next(
    "estanque",
    "Leave the geometric fountain behind and follow the paths towards the duck pond.",
    "Deja atrás la fuente geométrica y sigue los caminos hacia el estanque de los patos.",
  ),
  estanque: next(
    "foro",
    "For a change of pace, trade the shade of the water for the open space by the stage.",
    "Cambia la sombra de la orilla por el espacio abierto frente al escenario.",
  ),
  ardente: next(
    "mexico",
    "Meet at the park before heading to Laredo.",
    "Cítense en el parque antes de pasar a Laredo.",
  ),
  madonna: next(
    "chiquitito",
    "Stay on Alfonso Reyes if there is time for a coffee before your booking.",
    "Sigue por Alfonso Reyes si te da tiempo de un café antes de tu reserva.",
  ),
  bikini: next(
    "amsterdam",
    "Pick up the curve of Ámsterdam when you are ready to walk again.",
    "Cuando vuelvan las ganas de caminar, retoma la curva de Ámsterdam.",
  ),
  orinoco: next(
    "lamm",
    "Across the median you can see how the old house sits back from the street.",
    "Al otro lado del camellón se ve cómo la casona se separa de la calle.",
  ),
  carinito: next(
    "cardinal",
    "For coffee afterwards, make your way towards Córdoba.",
    "Si se antoja un café después, camina hacia Córdoba.",
  ),
  parnita: next(
    "expendio",
    "Save this other address within number 84 for a longer meal built around corn.",
    "Guarda el otro comedor del número 84 para una comida larga alrededor del maíz.",
  ),
  supra: next(
    "carla",
    "Visit the designer’s store earlier in the afternoon on the same avenue.",
    "Pasa primero por la tienda de la diseñadora en la misma avenida.",
  ),
  balmori: next(
    "almanegra",
    "Start the afternoon with a coffee on the same street at number 180.",
    "Empieza la tarde con un café en el 180 de la misma calle.",
  ),
  roof: next(
    "cabrera",
    "Start with a lap around the fountain before heading upstairs.",
    "Antes de subir, da una vuelta alrededor de la fuente de la plaza.",
  ),
  shakespeare: next(
    "lardo",
    "A table on Agustín Melgar works well before the show if you allow time for the walk.",
    "Una mesa en Agustín Melgar funciona antes de la obra si dejas tiempo para caminar.",
  ),
  bajo: next(
    "shakespeare",
    "If the concert is sold out, check the theatre listings on Zamora.",
    "Si se agotaron los boletos del concierto, revisa la cartelera del teatro en Zamora.",
  ),
  nipa: next(
    "fce",
    "Round off a gift hunt with books from the former Bella Época cinema.",
    "Completa la búsqueda de regalos con libros en el antiguo cine Bella Época.",
  ),
  roxy: next(
    "espana",
    "Make the walk to Parque España a second chapter of the outing.",
    "Deja el paseo por el Parque España para después de la nieve.",
  ),
  lardo: next(
    "espana",
    "Walk to the park after breakfast and find the old ahuehuete by the pond.",
    "Después de desayunar, camina al parque a buscar el ahuehuete cerca del estanque.",
  ),
};
