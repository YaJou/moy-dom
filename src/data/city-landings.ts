import { getHousesByCity, getMinHousePrice } from "@/data/houses";

export type CitySlug = "saratov" | "engels" | "balakovo";

export interface CityLandingContent {
  slug: CitySlug;
  city: string;
  title: string;
  titleCities: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  seoIntroTitle: string;
  seoIntroParagraphs: string[];
  heroImage: string;
  heroImageAlt: string;
  catalogHref: string;
  districtsNote: string;
  /** Заголовок блока домов (если отличается от «Дома в {city}»). */
  catalogTitle?: string;
  catalogSubtitle?: string;
  /** Показывать дома из другого города (например Энгельс на странице Саратова). */
  catalogHousesFrom?: string;
  /** Подпись на карточках рядом с чужим городом. */
  proximityBadge?: string;
  /** Откуда брать фото для hero, если в самом городе домов нет. */
  heroHousesFrom?: string;
  /** Не подставлять чужой дом в hero — только статичное фото города. */
  staticHeroOnly?: boolean;
  /** Индексировать страницу в поиске. */
  indexable?: boolean;
  /** Блок с картой дороги. */
  routeMap?: {
    title: string;
    note: string;
    embedUrl: string;
    openUrl: string;
  };
}

export const cityLandings: Record<CitySlug, CityLandingContent> = {
  saratov: {
    slug: "saratov",
    city: "Саратов",
    title: "Готовые частные дома",
    titleCities: "рядом с Саратовом",
    subtitle:
      "Актуальные объекты в Энгельсе — около 20 минут до Саратова. Участок и коммуникации в цене, семейная ипотека.",
    seoTitle: "Купить дом в Саратове от застройщика",
    seoDescription:
      "Дома рядом с Саратовом: объекты в Энгельсе — около 20 минут до города. Участок, коммуникации, ипотека. Кров-Сервис.",
    seoIntroTitle: "Дома рядом с Саратовом от застройщика",
    seoIntroParagraphs: [
      "Продаём одноэтажные частные дома рядом с Саратовом — в Энгельсе и ближайших посёлках. До Саратова около 20 минут на авто. Участок, инженерия и понятная комплектация входят в предложение; помогаем с ипотекой и организуем просмотр.",
      "В каталоге — одноэтажные дома под семейную ипотеку. У каждого объекта планировка, характеристики и сопровождение сделки от «Кров-Сервис».",
    ],
    heroImage: "/images/saratov.jpg",
    heroImageAlt: "Частный дом рядом с Саратовом от Кров-Сервис",
    catalogHref: "/catalog/engels/",
    districtsNote: "Энгельс · около 20 минут до Саратова",
    catalogTitle: "Дома рядом с Саратовом",
    catalogSubtitle:
      "Сейчас продаём дома в Энгельсе — до Саратова около 20 минут на авто",
    catalogHousesFrom: "Энгельс",
    proximityBadge: "20 минут до Саратова",
    heroHousesFrom: "Энгельс",
    indexable: true,
    routeMap: {
      title: "Дорога Саратов — Энгельс ≈ 20 минут",
      note: "Дома в СНТ «Малинки» и других посёлках Энгельса. На карте — маршрут от центра Саратова.",
      embedUrl:
        "https://yandex.ru/map-widget/v1/?rtext=51.533563%2C46.034259~51.462100%2C46.155800&rtt=auto&lang=ru_RU",
      openUrl:
        "https://yandex.ru/maps/?rtext=51.533563%2C46.034259~51.462100%2C46.155800&rtt=auto",
    },
  },
  engels: {
    slug: "engels",
    city: "Энгельс",
    title: "Готовые частные дома",
    titleCities: "в Энгельсе",
    subtitle: "СНТ «Малинки» и Мостоотряд — участок и коммуникации в цене",
    seoTitle: "Купить дом в Энгельсе от застройщика",
    seoDescription:
      "Готовые дома в Энгельсе: СНТ «Малинки» и Мостоотряд. Участок, коммуникации, ипотека. Кров-Сервис, Пристанская 70.",
    seoIntroTitle: "Готовые дома в Энгельсе от застройщика",
    seoIntroParagraphs: [
      "Продаём дома в развивающихся посёлках Энгельса — СНТ «Малинки» и квартал Мостоотряд. Участок входит в стоимость. До города — несколько минут на авто.",
      "Семейная ипотека, аккредитация в крупных банках. Офис «Кров-Сервис» — г. Энгельс, Пристанская, 70. Покажем объект и рассчитаем платёж на месте.",
    ],
    heroImage: "/images/engels.jpg",
    heroImageAlt: "Частный дом в Энгельсе от Кров-Сервис",
    catalogHref: "/catalog/engels/",
    districtsNote: "СНТ «Малинки», Мостоотряд",
    indexable: true,
  },
  balakovo: {
    slug: "balakovo",
    city: "Балаково",
    title: "Готовые частные дома",
    titleCities: "в Балаково",
    subtitle:
      "Сейчас в Балаково нет домов в продаже. Смотрите актуальные объекты в Энгельсе или оставьте заявку — сообщим, когда появятся.",
    seoTitle: "Купить дом в Балаково от застройщика",
    seoDescription:
      "Дома в Балаково от Кров-Сервис. Сейчас объектов в продаже нет — смотрите каталог в Энгельсе или оставьте заявку.",
    seoIntroTitle: "Дома в Балаково от застройщика",
    seoIntroParagraphs: [
      "Мы строим и продаём одноэтажные дома в Саратовской области. На этой странице пока нет актуальных объектов в Балаково и окрестностях.",
      "Смотрите готовые дома в Энгельсе или оставьте заявку — напишем, когда появятся варианты рядом с Балаково. Поможем с ипотекой и просмотром.",
    ],
    heroImage: "/images/balakovo.jpg",
    heroImageAlt: "Частный дом в Балаково от Кров-Сервис",
    catalogHref: "/catalog/",
    districtsNote: "Пока нет объектов в продаже",
    catalogTitle: "Дома в Балаково",
    catalogSubtitle: "Сейчас свободных объектов нет — смотрите каталог в Энгельсе",
    staticHeroOnly: true,
    indexable: false,
  },
};

export function getCityLanding(slug: CitySlug): CityLandingContent {
  return cityLandings[slug];
}

export function getCityMinPrice(city: string): number {
  const landing = getCityLandingByName(city);
  const sourceCity = landing?.catalogHousesFrom ?? landing?.heroHousesFrom ?? city;
  const houses = getHousesByCity(sourceCity);
  if (houses.length === 0) return getMinHousePrice();
  return Math.min(...houses.map((h) => h.price));
}

export function getCityLandingByName(city: string): CityLandingContent | undefined {
  return Object.values(cityLandings).find((c) => c.city === city);
}
