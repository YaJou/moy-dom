import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogPageClient } from "./CatalogPageClient";
import { CatalogStaticFallback } from "./CatalogStaticFallback";

export const metadata: Metadata = buildPageMetadata({
  title: "Каталог готовых домов",
  description:
    "Каталог готовых частных домов в Энгельсе, Саратове и Балаково. Фильтр по цене, площади, количеству комнат и готовности. Ипотека и рассрочка.",
  path: "/catalog/",
});

export default function CatalogPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Главная", href: "/" },
          { label: "Каталог домов" },
        ]}
      />
      <section className="bg-white pb-2 pt-2 sm:pb-4">
        <div className="container-main">
          <h1 className="section-title">Каталог домов</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Дома с участком в Энгельсе, Саратове и Балаково.
            Сравните расположение, планировки и комплектации. Сохраните
            подходящие дома и выберите, какие посмотреть лично.
          </p>
        </div>
      </section>
      {/*
        useSearchParams() требует Suspense. В статическом HTML раньше попадал
        только «Загрузка каталога…» — робот не видел карточки. Фолбэк теперь
        сразу отдаёт полный список домов со ссылками, как на страницах городов.
      */}
      <Suspense fallback={<CatalogStaticFallback />}>
        <CatalogPageClient />
      </Suspense>
    </>
  );
}
