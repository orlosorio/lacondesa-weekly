import type { Area, PlaceId } from "./places";

// Original photographs published under https://unsplash.com/license.
export const photos = {
  turquesa: {
    file: "turquesa",
    credit: "Jorge Ramírez",
    source:
      "https://unsplash.com/photos/parked-teal-sedan-beside-curb-YYb5IYFmlX4",
    location: "Condesa",
    alt: {
      es: "Un coche turquesa a la sombra de los árboles en la Condesa",
      en: "A turquoise car under the trees in Condesa",
    },
    focus: 51,
    width: 1440,
    height: 1920,
  },
  maximo: {
    file: "maximo",
    credit: "Evan Wise",
    source:
      "https://unsplash.com/photos/a-kitchen-filled-with-lots-of-pots-and-pans-C4cAkowLvkA",
    location: "Máximo, Roma Norte",
    alt: {
      es: "Cocineros trabajando al otro lado de la barra de Máximo",
      en: "Cooks at work behind the pass at Máximo",
    },
    focus: 60,
    width: 1440,
    height: 2156,
  },
  cruce: {
    file: "cruce",
    credit: "LARAM",
    source:
      "https://unsplash.com/photos/people-crossing-street-in-mexico-city-aAvaMu3l_mw",
    location: "Paseo de la Reforma",
    alt: {
      es: "Peatones cruzando Reforma al atardecer frente al Ángel",
      en: "Pedestrians crossing Reforma with the Ángel in the evening light",
    },
    focus: 56,
    width: 1440,
    height: 1080,
  },
  moto: {
    file: "moto",
    credit: "Sofía Olmedo",
    source:
      "https://unsplash.com/photos/a-motorcycle-drives-down-a-tree-lined-street-with-parked-cars-pCY3DQXnYc4",
    location: "Condesa",
    alt: {
      es: "Una moto bajo la bóveda de árboles de una calle de la Condesa",
      en: "A motorcycle under a canopy of trees in Condesa",
    },
    focus: 91,
    width: 1440,
    height: 2523,
  },
  cafe: {
    file: "cafe",
    credit: "Fantastic Ordinary",
    source:
      "https://unsplash.com/photos/a-glass-of-liquid-sitting-on-top-of-a-wooden-table-1p6pj4KO3WI",
    location: "Ciudad de México",
    alt: {
      es: "Café frío al sol en una mesa de madera",
      en: "A glass of cold coffee in the sun on a wooden table",
    },
    focus: 55,
    width: 1440,
    height: 961,
  },
  taqueria: {
    file: "taqueria",
    credit: "Matthew Stephenson",
    source:
      "https://unsplash.com/photos/a-colorful-taco-shop-entrance-V5mN7urzwOc",
    location: "Ciudad de México",
    alt: {
      es: "Entrada de una taquería de guisados con rótulos pintados a mano",
      en: "A taco counter framed by hand-painted signs",
    },
    focus: 50,
    width: 1440,
    height: 960,
  },
  ventana: {
    file: "ventana",
    credit: "Igor Shalyminov",
    source:
      "https://unsplash.com/photos/a-window-that-has-a-bunch-of-flowers-in-it-yki-mHFf6lQ",
    location: "Roma Norte",
    alt: {
      es: "Flores anaranjadas tras la herrería de una ventana en la Roma Norte",
      en: "Orange flowers behind a wrought-iron window in Roma Norte",
    },
    focus: 66,
    width: 1440,
    height: 2158,
  },
  rosetta: {
    file: "rosetta",
    credit: "Alexandra Tran",
    source:
      "https://unsplash.com/photos/a-bowl-of-food-and-a-glass-of-wine-on-a-table-MELoPfq2yAs",
    location: "Restaurante Rosetta, Roma Norte",
    alt: {
      es: "Pasta con hongos en una mesa de Rosetta",
      en: "Pasta with mushrooms at Rosetta",
    },
    focus: 62,
    width: 1440,
    height: 2160,
  },
  tianguis: {
    file: "tianguis",
    credit: "Carl Campbell",
    source:
      "https://unsplash.com/photos/people-standing-near-green-trees-during-daytime-ZOa4h3N5uzg",
    location: "Plaza Río de Janeiro",
    alt: {
      es: "Puestos bajo sombrillas en la plaza Río de Janeiro",
      en: "Market stalls under bright umbrellas in Plaza Río de Janeiro",
    },
    focus: 50,
    width: 1440,
    height: 810,
  },
  reloj: {
    file: "reloj",
    credit: "Primal Felines",
    source:
      "https://unsplash.com/photos/brown-concrete-outdoor-fountain-near-green-trees-during-daytime-xfH1E6voxUs",
    location: "Parque México",
    alt: {
      es: "El reloj y la fuente del Parque México entre los árboles",
      en: "The clock and fountain framed by trees in Parque México",
    },
    focus: 55,
    width: 1440,
    height: 1080,
  },
  perros: {
    file: "perros",
    credit: "Carl Campbell",
    source:
      "https://unsplash.com/photos/white-short-coated-medium-sized-dog-lying-on-ground-5CB2E_TB9sA",
    location: "Parque España",
    alt: {
      es: "Perros descansando bajo un árbol del Parque España",
      en: "Dogs resting under a tree in Parque España",
    },
    focus: 50,
    width: 1440,
    height: 576,
  },
  curvas: {
    file: "curvas",
    credit: "Fantastic Ordinary",
    source:
      "https://unsplash.com/photos/a-building-that-has-a-bunch-of-windows-on-it-mDBWnK8WVDw",
    location: "Condesa",
    alt: {
      es: "Reflejos en las ventanas curvas de un edificio de la Condesa",
      en: "Reflections in the curved windows of a Condesa building",
    },
    focus: 50,
    width: 1440,
    height: 961,
  },
  rosa: {
    file: "rosa",
    credit: "Fantastic Ordinary",
    source:
      "https://unsplash.com/photos/a-window-with-bars-on-the-outside-of-it-M6ALb9PbaJI",
    location: "Condesa",
    alt: {
      es: "Puerta en arco y detalles de una fachada rosa de la Condesa",
      en: "An archway in a pink façade in Condesa",
    },
    focus: 50,
    width: 1440,
    height: 960,
  },
  chiles: {
    file: "chiles",
    credit: "Matthew Stephenson",
    source:
      "https://unsplash.com/photos/a-vendor-displays-fresh-produce-at-the-market-ADwvXtjEn8M",
    location: "Ciudad de México",
    alt: {
      es: "Una vendedora entre canastas de chiles en un mercado de la ciudad",
      en: "A vendor surrounded by baskets of peppers at a Mexico City market",
    },
    focus: 50,
    width: 1440,
    height: 960,
  },
  flores: {
    file: "flores",
    credit: "Roger Ce",
    source:
      "https://unsplash.com/photos/a-statue-of-a-person-on-a-horse-in-front-of-a-city-gGicXuU6DLQ",
    location: "Ángel de la Independencia",
    alt: {
      es: "El Ángel de la Independencia entre flores de cempasúchil",
      en: "The Ángel de la Independencia behind orange marigolds",
    },
    focus: 37,
    width: 1440,
    height: 2160,
  },
  angel: {
    file: "angel",
    credit: "Angel Maldonado",
    source:
      "https://unsplash.com/photos/angel-of-independence-monument-in-mexico-city-x85aKfJuiEg",
    location: "Paseo de la Reforma",
    alt: {
      es: "El Ángel enmarcado por las copas de los árboles de Reforma",
      en: "The Ángel framed by the trees on Reforma",
    },
    focus: 27,
    width: 1440,
    height: 2160,
  },
} as const;

export type Photo = (typeof photos)[keyof typeof photos];
export function photoSrc(photo: Photo, small = false) {
  return "/images/fotos/" + photo.file + (small ? "-sm" : "") + ".webp";
}

// Neighborhood scenes may illustrate a route. Only documented locations
// are paired with individual listings or stops.
export const locationPhotos: Partial<Record<PlaceId, Photo>> = {
  mexico: photos.reloj,
  reloj: photos.reloj,
  espana: photos.perros,
  rio: photos.tianguis,
  restRosetta: photos.rosetta,
  maximo: photos.maximo,
  angel: photos.flores,
};
export const districtPhotos: Partial<Record<Area, Photo>> = {
  condesa: photos.moto,
  hipodromo: photos.reloj,
  "roma-norte": photos.ventana,
  reforma: photos.angel,
};
export const guidePhotos: Partial<Record<string, Photo>> = {
  cruce: photos.turquesa,
  comedor: photos.maximo,
  angel: photos.cruce,
  coffee: photos.cafe,
  walk: photos.moto,
  tacos: photos.taqueria,
  roma: photos.ventana,
  plaza: photos.tianguis,
  deco: photos.curvas,
  estancia: photos.rosa,
  market: photos.chiles,
  lago: photos.reloj,
  domingo: photos.perros,
  barrios: photos.turquesa,
};
