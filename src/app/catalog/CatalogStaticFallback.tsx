import { CatalogHouseCard } from "@/components/cards/CatalogHouseCard";
import { realHouses } from "@/data/houses";
import { pluralizeHouses, sortHouses } from "@/lib/filters";
import Link from "next/link";

/**
 * SSR-фолбэк для /catalog/: в статическом HTML сразу есть карточки и ссылки.
 * Клиентский CatalogPageClient подменяет его после гидрации (фильтры, карта).
 */
export function CatalogStaticFallback() {
  const houses = sortHouses(realHouses, "price-asc");

  return (
    <>
      <section className="bg-white pb-4 pt-2">
        <div className="container-main">
          <p className="text-sm text-muted">
            Города:{" "}
            <Link href="/catalog/engels/" className="font-semibold text-orange hover:underline">
              Энгельс
            </Link>
            {", "}
            <Link href="/catalog/saratov/" className="font-semibold text-orange hover:underline">
              рядом с Саратовом
            </Link>
            {", "}
            <Link href="/catalog/" className="font-semibold text-orange hover:underline">
              весь каталог
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="catalog-results" className="section-padding bg-white pt-6 sm:pt-8">
        <div className="container-main">
          <p className="mb-5 text-sm font-medium text-text">
            Найдено {houses.length} {pluralizeHouses(houses.length)}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {houses.map((house, index) => (
              <CatalogHouseCard
                key={house.id}
                house={house}
                priority={index < 1}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
