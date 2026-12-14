import dynamic from "next/dynamic";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeFilter } from "@/components/home/HomeFilter";
import { HomeCatalog } from "@/components/home/HomeCatalog";
import { HomeIncluded } from "@/components/home/HomeIncluded";
import { HomeMortgage } from "@/components/home/HomeMortgage";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { HomeViewingSection } from "@/components/home/HomeViewingSection";
import { SeoIntro } from "@/components/sections/SeoIntro";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import {
  getCityLanding,
  type CitySlug,
} from "@/data/city-landings";
import Link from "next/link";

const HomeFloorPlans = dynamic(
  () =>
    import("@/components/home/HomeFloorPlans").then((m) => m.HomeFloorPlans),
  { loading: () => null }
);
const HomeLocations = dynamic(
  () => import("@/components/home/HomeLocations").then((m) => m.HomeLocations),
  { loading: () => null }
);
const HomeConstruction = dynamic(
  () =>
    import("@/components/home/HomeConstruction").then(
      (m) => m.HomeConstruction
    ),
  { loading: () => null }
);
const HomeTrust = dynamic(
  () => import("@/components/home/HomeTrust").then((m) => m.HomeTrust),
  { loading: () => null }
);
const HomeArticles = dynamic(
  () => import("@/components/home/HomeArticles").then((m) => m.HomeArticles),
  { loading: () => null }
);

interface CityLandingPageProps {
  slug: CitySlug;
}

export function CityLandingPage({ slug }: CityLandingPageProps) {
  const landing = getCityLanding(slug);
  const housesCity = landing.catalogHousesFrom ?? landing.city;
  const includedPhoto =
    slug === "balakovo" || slug === "saratov"
      ? "/images/houses/engels-snt-malinki-pokrovskoye-87/02.webp"
      : undefined;

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Главная", href: "/" },
          { label: "Каталог", href: "/catalog/" },
          { label: landing.city },
        ]}
      />
      <HomeHero
        city={landing.city}
        title={landing.title}
        titleAccent={landing.titleCities}
        subtitle={landing.subtitle}
        catalogHref="#homes"
        heroHousesFrom={landing.heroHousesFrom}
        staticHeroImage={
          landing.staticHeroOnly ? landing.heroImage : undefined
        }
      />
      {!landing.staticHeroOnly ? (
        <HomeFilter initialCity={housesCity} />
      ) : null}
      <HomeCatalog
        city={landing.city}
        housesFromCity={landing.catalogHousesFrom}
        title={landing.catalogTitle ?? `Дома в ${landing.city}`}
        subtitle={
          landing.catalogSubtitle ??
          "Сравните расположение, планировку и комплектацию"
        }
        catalogHref={landing.catalogHref}
        proximityBadge={landing.proximityBadge}
        emptyMessage={
          slug === "balakovo"
            ? "Сейчас в Балаково нет домов в продаже. Смотрите актуальные объекты в Энгельсе или оставьте заявку."
            : undefined
        }
        emptyCtaHref={slug === "balakovo" ? "/catalog/engels/" : undefined}
        emptyCtaLabel={
          slug === "balakovo" ? "Дома в Энгельсе" : undefined
        }
        limit={6}
      />

      {landing.routeMap ? (
        <section className="bg-surface pb-12 pt-2">
          <div className="container-main">
            <h2 className="h2-desktop font-extrabold text-text">
              {landing.routeMap.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-muted">
              {landing.routeMap.note}
            </p>
            <div className="mt-6 overflow-hidden rounded-panel border border-border bg-page">
              <iframe
                src={landing.routeMap.embedUrl}
                title={landing.routeMap.title}
                className="h-[360px] w-full border-0 sm:h-[440px]"
                loading="lazy"
                allowFullScreen
              />
            </div>
            <p className="mt-3">
              <Link
                href={landing.routeMap.openUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-orange hover:underline"
              >
                Открыть маршрут в Яндекс Картах ↗
              </Link>
            </p>
          </div>
        </section>
      ) : null}

      <HomeIncluded city={housesCity} photo={includedPhoto} />
      {!landing.staticHeroOnly ? (
        <HomeFloorPlans city={housesCity} />
      ) : null}
      <SeoIntro
        title={landing.seoIntroTitle}
        paragraphs={landing.seoIntroParagraphs}
        image={landing.heroImage}
        imageAlt={landing.heroImageAlt}
      />
      <HomeLocations />
      <HomeConstruction />
      <HomeMortgage />
      <HomeTrust />
      <HomeFAQ />
      <HomeViewingSection />
      <HomeArticles />
    </>
  );
}
