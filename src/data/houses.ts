import type { House } from "@/types/house";
import { sortByCityPriority } from "@/lib/cities";

function imgs(folder: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return `/images/houses/${folder}/${num}.webp`;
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

/** Проданные — страницы остаются для SEO, в каталоге не показываем. */
export const soldHousesUnsorted: House[] = [
  {
    id: 1,
    slug: "natalino-mehanizatorov-105",
    title: "Дом 105 м² на участке 10 сот.",
    city: "Балаково",
    district: "с. Натальино",
    address:
      "Саратовская обл., Балаковский р-н, с. Натальино, ул. Механизаторов",
    price: 7_250_000,
    area: 105,
    land: 10,
    rooms: 4,
    bedrooms: 3,
    featureLine: "Отдельная котельная",
    image: "/images/houses/natalino-mehanizatorov-105/02.webp",
    images: imgs("natalino-mehanizatorov-105", 2),
    badge: "sold",
    readiness: "building",
    lat: 52.048357,
    lng: 47.912611,
    mapUrl:
      "https://yandex.ru/maps/?ll=47.912611%2C52.048357&z=16",
    shortDescription:
      "Одноэтажный дом 105 м² с террасой 15 м² на участке 10 соток в с. Натальино. Газ по границе, скважина, семейная ипотека.",
    description:
      "Одноэтажный дом в активно развивающемся посёлке Натальино. Площадь 105 м² + терраса 15 м², участок 10 соток. Планировка: 3 спальни, кухня-гостиная с выходом на террасу, 2 санузла, котельная. Облицовка кирпичом, кровля — гибкая черепица Технониколь, пластиковые окна включены в стоимость. Скважина и выгребная яма (4,5 м) в цене. Газовая труба вдоль участка, асфальтированный подъезд.",
    highlights: [
      "Семейная ипотека",
      "Окна и дверь в стоимости",
      "Терраса 15 м²",
      "Скважина и канализация включены",
      "Участок 10 соток в цене",
    ],
    specs: {
      ...baseSpecs,
      terrace: "Терраса 15 м²",
    },
    featured: false,
    builder: "Кров-Сервис",
  },
  {
    id: 2,
    slug: "engels-snt-malinki-troitskaya-100",
    title: "Дом 100 м² на участке 7,5 сот.",
    city: "Энгельс",
    district: 'СНТ «Малинки»',
    address:
      "Саратовская обл., г. Энгельс, СНТ «Малинки», ул. Троицкая",
    price: 6_400_000,
    area: 100,
    land: 7.5,
    rooms: 4,
    bedrooms: 3,
    featureLine: "Кухня-гостиная с террасой",
    image: "/images/houses/engels-snt-malinki-troitskaya-100/02.webp",
    images: imgs("engels-snt-malinki-troitskaya-100", 15),
    badge: "sold",
    readiness: "building",
    lat: 51.4621,
    lng: 46.1558,
    mapUrl: "https://yandex.ru/maps/?ll=46.155800%2C51.462100&z=16",
    shortDescription:
      "Дом 100 м² в СНТ «Малинки», ул. Троицкая: 3 спальни, 2 санузла, кухня-гостиная с выходом на террасу, участок 7,5 соток, скважина и выгребная яма.",
    description:
      "Продаётся одноэтажный дом 100 м² в СНТ «Малинки» (г. Энгельс), ул. Троицкая. Планировка: 3 спальни, 2 санузла, кухня-гостиная с выходом на террасу. Участок 7,5 соток со скважиной и выгребной ямой. Стены — газоблок с облицовочным кирпичом, кровля из гибкой черепицы, пластиковые окна. Подходит под семейную ипотеку.",
    highlights: [
      "СНТ «Малинки», ул. Троицкая",
      "3 спальни, 2 санузла",
      "Кухня-гостиная с террасой",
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
      bathroom: "2 санузла",
      repair: "Под вашу отделку",
      electricity: "Подключено",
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
    featured: false,
    builder: "Кров-Сервис",
  },
  {
    id: 3,
    slug: "natalino-stepnaya-87",
    title: "Дом 87 м² на участке 10 сот.",
    city: "Балаково",
    district: "с. Натальино",
    address:
      "Саратовская обл., Балаковский р-н, с. Натальино, Степная ул.",
    price: 6_490_000,
    area: 87,
    land: 10,
    rooms: 3,
    bedrooms: 2,
    featureLine: "Выход из гостиной во двор",
    image: "/images/houses/natalino-stepnaya-87/02.webp",
    images: imgs("natalino-stepnaya-87", 2),
    badge: "sold",
    readiness: "building",
    lat: 52.046118,
    lng: 47.919969,
    mapUrl:
      "https://yandex.ru/maps/?ll=47.919969%2C52.046118&z=15",
    shortDescription:
      "Компактный дом 87 м² с террасой 15 м². 2 спальни по 16 м², кухня-гостиная, участок 10 соток в Натальино.",
    description:
      "Одноэтажный дом 87 м² + терраса 15 м² на участке 10 соток в с. Натальино. Планировка: 2 большие спальни по 16 м², кухня-гостиная с выходом на террасу, санузел, котельная. Кирпичная облицовка, гибкая черепица Технониколь, пластиковые окна и дверь в стоимости. Скважина, выгребная яма 4,5 м, газ по границе участка.",
    highlights: [
      "Выгодная цена",
      "Семейная ипотека",
      "Терраса 15 м²",
      "2 спальни по 16 м²",
      "Асфальтированный подъезд",
    ],
    specs: {
      ...baseSpecs,
      terrace: "Терраса 15 м²",
    },
    featured: false,
    builder: "Кров-Сервис",
  },
  {
    id: 4,
    slug: "engels-snt-novoe-veselaya-116",
    title: "Дом 116 м² на участке 8 сот.",
    city: "Энгельс",
    district: 'СНТ «Новое»',
    address:
      "Саратовская обл., г. Энгельс, СНТ «Новое», ул. Весёлая",
    price: 7_290_000,
    area: 116,
    land: 8,
    rooms: 4,
    bedrooms: 3,
    featureLine: "Два санузла",
    image: "/images/houses/engels-snt-novoe-veselaya-116/02.webp",
    images: imgs("engels-snt-novoe-veselaya-116", 7),
    badge: "sold",
    readiness: "building",
    lat: 51.4509,
    lng: 46.1701,
    mapUrl: "https://yandex.ru/maps/?ll=46.170100%2C51.450900&z=16",
    shortDescription:
      "Дом 116 м² в СНТ «Новое», ул. Весёлая: 3 спальни, 2 санузла, участок 8 соток, скважина, выгребная яма, 3 мин до магазина и 6 мин до садика.",
    description:
      "Продаётся одноэтажный дом 116 м² в СНТ «Новое» (г. Энгельс), ул. Весёлая. Планировка: 3 спальни, кухня-гостиная с выходом на террасу, 2 санузла. Участок 8 соток со скважиной и выгребной ямой. До детского сада — 6 минут, до магазина — 3 минуты. На въезде на улицу — автоматические ворота, удобный проезд зимой и летом. Подходит под семейную ипотеку.",
    highlights: [
      "Ул. Весёлая, СНТ «Новое»",
      "3 мин до магазина, 6 мин до садика",
      "Автоматические ворота на въезде",
      "Участок 8 соток",
      "Скважина и выгребная яма",
    ],
    specs: {
      floors: 1,
      landCategory: "СНТ",
      buildYear: 2026,
      wallMaterial: "Газоблок + облицовочный кирпич",
      foundation: "Монолитная лента 1,3 м × 0,45 м, бетон М250",
      roof: "Гибкая черепица Технониколь",
      bathroom: "2 санузла",
      repair: "Под вашу отделку",
      electricity: "Подключено",
      water: "Скважина",
      gas: "Планируется",
      sewage: "Выгребная яма",
      parking: "Парковочное место",
      road: "Удобный проезд зимой и летом",
      infrastructure: ["Детский сад рядом", "Магазин рядом", "Автоматические ворота"],
      mortgage: true,
      familyMortgage: true,
      distanceToCenter: "10–15 мин на авто",
      terrace: "С выходом на террасу",
    },
    featured: false,
    builder: "Кров-Сервис",
  },
];

/** Активные объекты в продаже. */
export const activeHousesUnsorted: House[] = [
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
    image: "/images/houses/engels-snt-malinki-pokrovskoye-87/02.webp",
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
    image: "/images/houses/engels-snt-malinki-pokrovskoye-105/02.webp",
    images: [
      "/images/houses/engels-snt-malinki-pokrovskoye-105/02.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/03.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/04.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/05.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/06.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/07.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/08.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/09.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/10.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/11.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/12.webp",
      "/images/houses/engels-snt-malinki-pokrovskoye-105/13.webp",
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
    image: "/images/houses/engels-snt-malinki-pokrovskoye-116/02.webp",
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
    image: "/images/houses/engels-mostootryad-200/02.webp",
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

/** Все дома (активные + проданные) для карточек и URL. */
export const allHousesUnsorted: House[] = [
  ...activeHousesUnsorted,
  ...soldHousesUnsorted,
];

/** Активные дома в каталоге: сначала Энгельс, затем Саратов и Балаково. */
export const realHouses: House[] = sortByCityPriority(activeHousesUnsorted);

/** Все дома с приоритетом городов — для generateStaticParams / getHouseById. */
export const allHouses: House[] = sortByCityPriority(allHousesUnsorted);

export function getHouseById(id: number): House | undefined {
  return allHouses.find((h) => h.id === id);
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

export function isSoldHouse(house: House): boolean {
  return house.badge === "sold";
}
