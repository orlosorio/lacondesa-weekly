import { pair, type Lang } from "./places";

export const editors = [
  {
    name: "Orlando Osorio",
    slug: "orlando-osorio",
    role: pair("Editor · Digital strategy", "Editor · Estrategia digital"),
    intro: pair(
      "Orlando edits La Condesa and works on the directory, the maps and how readers find their way from one place to the next.",
      "Orlando edita La Condesa y trabaja en el directorio, los mapas y la manera en que los lectores pasan de una dirección a la siguiente.",
    ),
    biography: [
      pair(
        "A search for a café can mean a counter for an espresso or a table for a two-hour conversation. Orlando’s work on the guide starts with that distinction. His piece on coffee shops in Condesa and Roma compares the experience of sitting down in each neighborhood.",
        "Buscar un café puede querer decir dos cosas muy distintas. A veces basta una barra para tomar un espresso. Otras veces hace falta una mesa para platicar dos horas. De esa diferencia parte el trabajo de Orlando en la guía, incluida su selección de cafeterías de la Condesa y la Roma.",
      ),
      pair(
        "He is cofounder and CEO of Meaningful, where he works on search, content and web development. He has worked with teams including Medium, Reforge and BetterUp, and advises founders on how to bring products to market.",
        "Es cofundador y director general de Meaningful, donde trabaja en posicionamiento en buscadores, contenidos y desarrollo web. Ha colaborado con equipos como Medium, Reforge y BetterUp, y asesora a emprendedores sobre cómo lanzar sus productos.",
      ),
      pair(
        "He hosts Accionables, a podcast about how people build companies. He also works on the website and operations of Curiosa, a café on Aguascalientes in Hipódromo that appears in the directory.",
        "En su podcast Accionables conversa con quienes están construyendo empresas. También apoya la operación y el sitio web de Curiosa, un café de la calle Aguascalientes en la Hipódromo que aparece en el directorio.",
      ),
    ],
    topics: pair(
      "Cafés, restaurants, photography and neighborhood walks",
      "Cafeterías, restaurantes, fotografía y paseos por la colonia",
    ),
    links: [
      ["Orlando Osorio", "https://www.orlandosorio.com/"],
      ["Meaningful", "https://www.m8l.com/"],
      ["LinkedIn", "https://www.linkedin.com/in/orlandoosorio/"],
    ],
    sameAs: [
      "https://www.orlandosorio.com/",
      "https://www.linkedin.com/in/orlandoosorio/",
    ],
  },
  {
    name: "Mónica Belot",
    slug: "monica-belot",
    role: pair("Writer · Food and culture", "Autora · Gastronomía y cultura"),
    intro: pair(
      "Mónica writes about food and everyday life in Mexico City. She founded Curiosa in Hipódromo and teaches brand strategy and design in New York.",
      "Mónica escribe sobre comida y vida cotidiana en la Ciudad de México. Fundó Curiosa en la Hipódromo y enseña estrategia de marca y diseño en Nueva York.",
    ),
    biography: [
      pair(
        "Where do you sit when you go to dinner alone? What turns a juice stand into a daily stop? Mónica explores the rituals around food in her writing for Mexico News Daily, from dining solo in Mexico City to the culture of the afternoon snack.",
        "¿Dónde te sientas cuando vas a cenar a solas? ¿Qué hace que regreses cada mañana a un puesto de jugos? Mónica explora esos rituales en sus textos para Mexico News Daily, desde salir a comer sin compañía en la CDMX hasta la costumbre de botanear.",
      ),
      pair(
        "She founded Curiosa Café on Aguascalientes, a neighborhood café and juice bar listed in this guide. Her work there brings the perspective of someone on the other side of the counter to questions about food, hospitality and the design of a room.",
        "Fundó Curiosa Café en la calle Aguascalientes, una cafetería y barra de jugos que forma parte de esta guía. Ese trabajo le permite mirar la comida, la hospitalidad y el diseño de un espacio desde el otro lado del mostrador.",
      ),
      pair(
        "She leads M.BELOT Studio, a brand strategy, research and writing practice. She teaches at Parsons School of Design and NYU. She holds a master’s in Strategic Design and Management from Parsons and studied politics and philosophy at NYU.",
        "Dirige M.BELOT Studio, su estudio de estrategia de marca, investigación y escritura. Da clases en Parsons School of Design y en NYU. Cursó la maestría en Diseño Estratégico y Gestión en Parsons y estudió política y filosofía en NYU.",
      ),
    ],
    topics: pair(
      "Food culture, design, restaurants and neighborhood businesses",
      "Cultura gastronómica, diseño, restaurantes y comercios de barrio",
    ),
    links: [
      [
        "Mexico News Daily",
        "https://mexiconewsdaily.com/author/monicabelotgmail-com/",
      ],
      ["Curiosa Café", "https://www.curiosacafe.mx/authors/monica-belot"],
      ["Parsons", "https://www.newschool.edu/parsons/faculty/monica-belot/"],
      ["M.BELOT Studio", "https://www.mbelot.com/"],
      ["LinkedIn", "https://www.linkedin.com/in/mbelot/"],
    ],
    sameAs: [
      "https://www.mbelot.com/",
      "https://www.newschool.edu/parsons/faculty/monica-belot/",
      "https://www.curiosacafe.mx/authors/monica-belot",
      "https://www.linkedin.com/in/mbelot/",
    ],
  },
];
export const editorFor = (slug?: string | null) =>
  editors.find((e) => e.slug === slug);
export const teamPath = (lang: Lang) =>
  lang === "es" ? "/es/equipo" : "/team";
export const aboutPath = (lang: Lang) =>
  lang === "es" ? "/es/nosotros" : "/about";
export const authorPath = (slug: string, lang: Lang) =>
  teamPath(lang) + "/" + slug;
