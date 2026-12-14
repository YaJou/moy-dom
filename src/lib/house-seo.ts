import type { House } from "@/types/house";
import { siteConfig } from "@/data/site";
import { getHouseCover } from "@/lib/house-images";
import { getCityCatalogHref } from "@/lib/catalog-urls";
import { formatPrice } from "@/lib/utils";
import type { Metadata } from "next";
import type { HouseDetailContent } from "@/data/house-detail";

function formatLandSeo(land: number): string {
  return Number.isInteger(land) ? String(land) : String(land).replace(".", ",");
}

/** «в Энгельсе», «в Саратове», «в Балаково». */
function cityInPrepositional(city: string): string {
  if (/о$/i.test(city) || /е$/i.test(city)) return city;
  if (/в$/i.test(city) || /ф$/i.test(city)) return `${city}е`;
  if (/а$/i.test(city)) return `${city.slice(0, -1)}е`;
  return `${city}е`;
}

/** Title ~54 знака; с шаблоном layout «| Кров-Сервис» — около 68. */
export function buildHouseTitle(house: House): string {
  const price = formatPrice(house.price);
  const land = formatLandSeo(house.land);
  const city = cityInPrepositional(house.city);
  const soldPrefix = house.badge === "sold" ? "Продан: " : "";
  return `${soldPrefix}Дом ${house.area} м² с участком ${land} сот. в ${city} — ${price}`;
}

/**
 * Meta description: главное в первых ~150 знаках, всего ориентир ≤160.
 * Не дублируем длинный shortDescription целиком.
 */
export function buildHouseDescription(house: House): string {
  const land = formatLandSeo(house.land);
  const price = formatPrice(house.price);
  const city = cityInPrepositional(house.city);
  const district = house.district.replace(/[«»""]/g, "").trim();
  const place = district ? `${city}, ${district}` : city;
  const feature =
    house.featureLine?.trim() ||
    `${house.bedrooms} ${house.bedrooms === 1 ? "спальня" : house.bedrooms < 5 ? "спальни" : "спален"}`;

  const soldLead = house.badge === "sold" ? "Продан. " : "";
  const core = `${soldLead}Дом ${house.area} м² с участком ${land} сот. в ${place}. ${feature}. Цена ${price}.`;
  const phone = ` Звоните: ${siteConfig.phone}.`;
  const withPhone = `${core}${phone}`;

  if (withPhone.length <= 160) return withPhone;
  if (core.length <= 150) return core;
  return `${core.slice(0, 147).trimEnd()}…`;
}

export function buildHouseMetadata(house: House): Metadata {
  const title = buildHouseTitle(house);
  const description = buildHouseDescription(house);
  const image = getHouseCover(house);
  const path = `/catalog/${house.id}/`;
  const url = `${siteConfig.url}${path}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: "ru_RU",
      images: [{ url: image, width: 1200, height: 630, alt: house.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function buildHouseSchemas(
  house: House,
  detail: HouseDetailContent
) {
  const image = getHouseCover(house);
  const path = `/catalog/${house.id}/`;
  const url = `${siteConfig.url}${path}`;
  const absoluteImage = image.startsWith("http")
    ? image
    : `${siteConfig.url}${image}`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Каталог", item: `${siteConfig.url}/catalog/` },
      {
        "@type": "ListItem",
        position: 3,
        name: house.city,
        item: `${siteConfig.url}${getCityCatalogHref(house.city)}`,
      },
      { "@type": "ListItem", position: 4, name: house.title, item: url },
    ],
  };

  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: house.title,
    description: house.shortDescription,
    image: (house.images.length ? house.images : [image]).map((img) =>
      img.startsWith("http") ? img : `${siteConfig.url}${img}`
    ),
    brand: { "@type": "Brand", name: house.builder },
    sku: `house-${house.id}`,
    offers: {
      "@type": "Offer",
      url,
      price: house.price,
      priceCurrency: "RUB",
      availability:
        house.badge === "sold"
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: house.builder,
        telephone: siteConfig.phone,
      },
    },
  };

  const residence = {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    name: house.title,
    description: house.shortDescription,
    image: absoluteImage,
    url,
    address: {
      "@type": "PostalAddress",
      streetAddress: house.address,
      addressLocality: house.city,
      addressRegion: "Саратовская область",
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: house.lat,
      longitude: house.lng,
    },
    floorSize: {
      "@type": "QuantitativeValue",
      value: house.area,
      unitCode: "MTK",
    },
    numberOfRooms: house.rooms,
    numberOfBathroomsTotal: house.specs.bathroom.includes("2") ? 2 : 1,
  };

  const listing = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: house.title,
    description: house.shortDescription,
    url,
    datePosted: `${house.specs.buildYear}-01-01`,
    image: absoluteImage,
    offers: {
      "@type": "Offer",
      price: house.price,
      priceCurrency: "RUB",
      availability:
        house.badge === "sold"
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: detail.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const images = house.images.map((img, i) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: img.startsWith("http") ? img : `${siteConfig.url}${img}`,
    name: `${house.title} — фото ${i + 1}`,
    description: house.shortDescription,
  }));

  return { breadcrumb, product, residence, listing, faq, images };
}
