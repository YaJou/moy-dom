import type { House } from "@/types/house";
import { sortByCityPriority } from "@/lib/cities";

function imgs(folder: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return `/images/houses/${folder}/${num}.jpg`;
  });
}

const baseSpecs = {
  floors: 1,
  landCategory: "ЛПХ",
  buildYear: 2026,
  wallMaterial: "Газоблок + облицовочный кирпич",
  foundation: "Монолитная лента 1,3 м × 0,45 м, бетон М250",
  roof: "Гибкая черепица Технониколь",
  bathroom: "В доме",
  repair: "Под вашу отделку",
  electricity: "Разводка по дому есть, не подключено",
  water: "Скважина",
  gas: "По границе участка",
  sewage: "Выгребная яма",
  parking: "Парковочное место",
  road: "Асфальтированная дорога",
  infrastructure: ["Магазин", "Аптека", "Детский сад", "Школа"],
  mortgage: true,
  familyMortgage: true,
  distanceToCenter: "10 км",
};

export const realHousesUnsorted: House[] = [
  {
    id: 7,
    slug: "engels-snt-malinki-pokrovskoye-87",
    title: "Дом 87 м² на участке 7,5 сот.",
    city: "Энгельс",
    district: 'СНТ «Малинки»',
    address:
      "Саратовская обл., г. Энгельс, СНТ «Малинки», ул. Покровское Заречье",
    price: 6_200_000,
    area: 87,
    land: 7.5,
    rooms: 3,
    bedrooms: 2,
    featureLine: "Кухня-гостиная 33 м² с террасой",
    image: "/images/houses/engels-snt-malinki-pokrovskoye-87/02.jpg",
    images: imgs("engels-snt-malinki-pokrovskoye-87", 16),
    badge: "new",
    readiness: "building",
    lat: 51.4621,
    lng: 46.1558,
    mapUrl: "https://yandex.ru/maps/?ll=46.155800%2C51.462100&z=16",
    shortDescription:
      "Дом 87 м² в СНТ «Малинки», ул. Покровское Заречье: 2 спальни 16,12 и 15,72 м², кухня-гостиная 33,05 м² с выходом на террасу 8,83 м², с/у 6,44 м². Участок 7,5 соток, скважина и выгребная яма.",
    description:
      "Продаётся одноэтажный дом 87 м² в СНТ «Малинки» (г. Энгельс), ул. Покровское Заречье. Планировка: кухня-гостиная 33,05 м² с выходом на террасу 8,83 м², две спальни 16,12 и 15,72 м², санузел 6,44 м², коридор 6,29 м², тамбур 5,93 м², тех. помещение 3,09 м². Участок 7,5 соток: скважина и выгребная яма. Подходит под семейную ипотеку.",
    highlights: [
      "Кухня-гостиная 33,05 м² с террасой 8,83 м²",
      "Спальни 16,12 и 15,72 м²",
      "Санузел 6,44 м²",
      "Участок 7,5 соток",
      "Скважина и выгребная яма",
    ],
    specs: {
      floors: 1,
      landCategory: "СНТ",
      buildYear: 2026,
      wallMaterial: "Газоблок + облицовочный кирпич",
      foundation: "Монолитная лента 1,3 м × 0,45 м, бетон М250",
      roof: "Гибкая черепица Технониколь",
      bathroom: "1 санузел 6,44 м²",
      repair: "Черновая отделка",
      electricity: "Разводка по дому есть, не подключено",
      water: "Скважина",
      gas: "Планируется",
      sewage: "Выгребная яма",
      parking: "Парковочное место",
      road: "Новая дорога до города",
      infrastructure: ["Магнит", "Остановка", "Строительные магазины"],
      mortgage: true,
      familyMortgage: true,
      distanceToCenter: "5–7 мин на авто",
      terrace: "Терраса 8,83 м²",
    },
    featured: true,
    builder: "Кров-Сервис",
  },
  {
    id: 8,
    slug: "engels-snt-malinki-pokrovskoye-105",
    title: "Дом 105 м² на участке 7,5 сот.",
    city: "Энгельс",
    district: 'СНТ «Малинки»',
    address:
      "Саратовская обл., г. Энгельс, СНТ «Малинки», ул. Покровское Заречье",
    price: 6_950_000,
    area: 105,
    land: 7.5,
    rooms: 4,
    bedrooms: 3,
    featureLine: "Гардероб и терраса",
    image: "/images/houses/engels-snt-malinki-pokrovskoye-105/02.jpg",
    images: [
      "/images/houses/engels-snt-malinki-pokrovskoye-105/02.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/03.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/04.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/05.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/06.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/07.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/08.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/09.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/10.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/11.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/12.jpg",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/13.jpg",
    ],
    badge: "new",
    readiness: "building",
    lat: 51.4621,
    lng: 46.1558,
    mapUrl: "https://yandex.ru/maps/?ll=46.155800%2C51.462100&z=16",
    mapApproximate: true,
    shortDescription:
      "Дом 105 м² в СНТ «Малинки», ул. Покровское Заречье: 3 спальни, 2 с/у, гардероб, кухня-гостиная с выходом на террасу. Участок 7,5 соток, скважина и выгребная яма. Черновая отделка, готов к продаже.",
    description:
      "Продаётся одноэтажный дом 105 м² в СНТ «Малинки» (г. Энгельс), ул. Покровское Заречье. Планировка: 3 спальни, 2 санузла, гардероб, кухня-гостиная с выходом на террасу. Участок 7,5 соток: скважина и выгребная яма. Дом готов к продаже, отделка черновая — можно сразу делать свою чистовую. Подходит под семейную ипотеку.",
    highlights: [
      "3 спальни и гардероб",
      "2 санузла",
      "Кухня-гостиная с выходом на террасу",
      "Участок 7,5 соток",
      "Скважина и выгребная яма",
      "Черновая отделка, готов к продаже",
    ],
    specs: {
      floors: 1,
      landCategory: "СНТ",
      buildYear: 2026,
      wallMaterial: "Газоблок + облицовочный кирпич",
      foundation: "Монолитная лента 1,3 м × 0,45 м, бетон М250",
      roof: "Гибкая черепица Технониколь",
      bathroom: "2 санузла",
      repair: "Черновая отделка",
      electricity: "Разводка по дому есть, не подключено",
      water: "Скважина",
      gas: "Планируется",
      sewage: "Выгребная яма",
      parking: "Парковочное место",
      road: "Новая дорога до города",
      infrastructure: ["Магнит", "Остановка", "Строительные магазины"],
      mortgage: true,
      familyMortgage: true,
      distanceToCenter: "5–7 мин на авто",
      terrace: "С выходом на террасу",
    },
    featured: true,
    builder: "Кров-Сервис",
  },
  {
    id: 9,
    slug: "engels-snt-malinki-pokrovskoye-116",
    title: "Дом 116 м² на участке 7,5 сот.",
    city: "Энгельс",
    district: 'СНТ «Малинки»',
    address:
      "Саратовская обл., г. Энгельс, СНТ «Малинки», ул. Покровское Заречье",
    price: 7_100_000,
    area: 116,
    land: 7.5,
    rooms: 4,
    bedrooms: 3,
    featureLine: "Два санузла и терраса",
    image: "/images/houses/engels-snt-malinki-pokrovskoye-116/02.jpg",
    images: imgs("engels-snt-malinki-pokrovskoye-116", 10),
    badge: "new",
    readiness: "building",
    lat: 51.4621,
    lng: 46.1558,
    mapUrl: "https://yandex.ru/maps/?ll=46.155800%2C51.462100&z=16",
    mapApproximate: true,
    shortDescription:
      "Дом 116 м² в СНТ «Малинки», ул. Покровское Заречье: 3 спальни, 2 с/у, кухня-гостиная с выходом на террасу. Участок 7,5 соток, скважина и выгребная яма. Черновая отделка.",
    description:
      "Продаётся одноэтажный дом 116 м² в СНТ «Малинки» (г. Энгельс), ул. Покровское Заречье. Планировка: 3 спальни, 2 санузла, кухня-гостиная с выходом на террасу. Участок 7,5 соток: скважина и выгребная яма. Отделка черновая — можно сразу делать свою чистовую. Подходит под семейную ипотеку.",
    highlights: [
      "3 спальни",
      "2 санузла",
      "Кухня-гостиная с выходом на террасу",
      "Участок 7,5 соток",
      "Скважина и выгребная яма",
      "Черновая отделка",
    ],
    specs: {
      floors: 1,
      landCategory: "СНТ",
      buildYear: 2026,
      wallMaterial: "Газоблок + облицовочный кирпич",
      foundation: "Монолитная лента 1,3 м × 0,45 м, бетон М250",
      roof: "Гибкая черепица Технониколь",
      bathroom: "2 санузла",
      repair: "Черновая отделка",
      electricity: "Разводка по дому есть, не подключено",
      water: "Скважина",
      gas: "Планируется",
      sewage: "Выгребная яма",
      parking: "Парковочное место",
      road: "Новая дорога до города",
      infrastructure: ["Магнит", "Остановка", "Строительные магазины"],
      mortgage: true,
      familyMortgage: true,
      distanceToCenter: "5–7 мин на авто",
      terrace: "С выходом на террасу",
    },
    featured: true,
    builder: "Кров-Сервис",
  },
  {
    id: 10,
    slug: "engels-mostootryad-200",
    title: "Современный дом 200 м² в Энгельсе (Мостоотряд)",
    city: "Энгельс",
    district: "Мостоотряд",
    address: "Саратовская обл., г. Энгельс, квартал Мостоотряд",
    price: 21_900_000,
    area: 200,
    land: 10,
    rooms: 4,
    bedrooms: 3,
    featureLine: "Кухня-гостиная 60 м² · потолки до 5 м",
    image: "/images/houses/engels-mostootryad-200/02.jpg",
    images: imgs("engels-mostootryad-200", 22),
    badge: "new",
    readiness: "building",
    lat: 51.498987,
    lng: 46.073299,
    mapUrl: "https://yandex.ru/maps/?ll=46.073299%2C51.498987&z=15",
    mapApproximate: true,
    shortDescription:
      "Купить дом 200 м² хай-тек в Энгельсе, Мостоотряд: участок 10 соток, кухня-гостиная 60 м² с потолками до 5 м, 3 спальни, 2 с/у. Под чистовую отделку, 21,9 млн ₽.",
    description:
      "Продаётся современный одноэтажный дом 200 м² на ровном участке 10 соток (примерно 33×33 м) в квартале Мостоотряд, г. Энгельс. Архитектура хай-тек с плоской кровлей, панорамным остеклением и высокими потолками: до 5 м в кухне-гостиной 60 м² и около 3,5 м в остальных помещениях. Планировка: 3 спальни, 2 санузла, гардеробная и просторная общая зона. Уже выполнены тёплый пол и стяжка, разводка электрики, штукатурка стен, отмостка и водоотвод, две выгребные ямы по 3 кольца Ø1,5 м, забор с кирпичными колоннами. Остаётся чистовая отделка под ваш интерьер.",
    highlights: [
      "Кухня-гостиная 60 м², потолки до 5 м",
      "3 спальни, 2 санузла, гардероб",
      "Плоская кровля, стиль хай-тек",
      "Участок 10 соток 33×33 м",
      "Тёплый пол, стяжка, штукатурка, электрика",
      "Забор с кирпичными колоннами",
    ],
    specs: {
      floors: 1,
      landCategory: "ИЖС",
      buildYear: 2025,
      wallMaterial: "Штукатурка + облицовочный кирпич",
      foundation: "Монолитная лента",
      roof: "Плоская кровля",
      bathroom: "2 санузла",
      repair: "Под чистовую отделку",
      electricity: "Разведена по дому",
      water: "Уточняется на просмотре",
      gas: "Уточняется на просмотре",
      sewage: "2 выгребные ямы по 3 кольца Ø1,5 м",
      parking: "Место под парковку на участке",
      road: "Подъезд в квартале Мостоотряд",
      infrastructure: ["Магазины", "Остановка", "Школа", "Детский сад"],
      mortgage: true,
      familyMortgage: true,
      distanceToCenter: "15–20 мин на авто",
      terrace: "Панорамное остекление, выход во двор",
    },
    featured: true,
    builder: "Кров-Сервис",
  },
];

/** Дома: сначала Энгельс, затем Саратов и Балаково. */
export const realHouses: House[] = sortByCityPriority(realHousesUnsorted);

export function getHouseById(id: number): House | undefined {
  return realHouses.find((h) => h.id === id);
}

export function getHousesByCity(city: string): House[] {
  return realHouses.filter((h) => h.city === city);
}

export function getFeaturedHouses(): House[] {
  return realHouses.filter((h) => h.featured);
}

export function getMinHousePrice(): number {
  if (realHouses.length === 0) return 0;
  return Math.min(...realHouses.map((h) => h.price));
}
