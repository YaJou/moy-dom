import type { MetadataRoute } from "next";
import { blogArticles } from "@/data/blog";
import { allHouses } from "@/data/houses";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

type Entry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  /** Только реальная дата правки контента — иначе не ставим lastmod. */
  lastModified?: string;
};

/**
 * Даты последних содержательных правок статических URL.
 * Обновлять вручную при реальном изменении страницы — не при каждом деплое.
 */
const STATIC_LASTMOD: Record<string, string> = {
  "/": "2026-12-14",
  "/catalog/": "2026-12-14",
  "/catalog/saratov/": "2026-12-14",
  "/catalog/engels/": "2026-10-03",
  "/blog/": "2026-12-14",
  "/blog/checklist/": "2026-10-03",
  "/about/": "2026-10-03",
  "/contacts/": "2026-10-03",
  "/built/": "2026-10-03",
  "/stroitelstvo/": "2026-10-03",
  "/partners/": "2026-10-03",
  "/documents/": "2026-10-03",
  "/cookies/": "2026-10-03",
  "/privacy/": "2026-10-03",
  "/offer/": "2026-10-03",
  "/sitemap/": "2026-12-14",
};

/** Реальные даты правок карточек домов (обновлять при правке объекта). */
const HOUSE_LASTMOD: Record<number, string> = {
  1: "2026-12-14",
  2: "2026-12-14",
  3: "2026-12-14",
  4: "2026-12-14",
  7: "2026-12-14",
  8: "2026-12-14",
  9: "2026-12-14",
  10: "2026-12-14",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: Array<{
    path: string;
    priority: number;
    changeFrequency: Entry["changeFrequency"];
  }> = [
    { path: "/", priority: 1, changeFrequency: "daily" },
    { path: "/catalog/", priority: 0.95, changeFrequency: "daily" },
    { path: "/catalog/saratov/", priority: 0.9, changeFrequency: "weekly" },
    { path: "/catalog/engels/", priority: 0.9, changeFrequency: "weekly" },
    // /catalog/balakovo/ — noindex
    // /compare/, /saved/ — служебные, не в карте сайта
    { path: "/blog/", priority: 0.8, changeFrequency: "weekly" },
    { path: "/blog/checklist/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contacts/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/built/", priority: 0.7, changeFrequency: "weekly" },
    { path: "/stroitelstvo/", priority: 0.85, changeFrequency: "weekly" },
    { path: "/partners/", priority: 0.5, changeFrequency: "monthly" },
    { path: "/documents/", priority: 0.4, changeFrequency: "monthly" },
    { path: "/cookies/", priority: 0.35, changeFrequency: "yearly" },
    { path: "/privacy/", priority: 0.3, changeFrequency: "yearly" },
    { path: "/offer/", priority: 0.3, changeFrequency: "yearly" },
    { path: "/sitemap/", priority: 0.3, changeFrequency: "monthly" },
  ];

  const staticPages: Entry[] = staticPaths.map((entry) => ({
    ...entry,
    lastModified: STATIC_LASTMOD[entry.path],
  }));

  const houses: Entry[] = allHouses.map((h) => ({
    path: `/catalog/${h.id}/`,
    priority: h.badge === "sold" ? 0.5 : 0.9,
    changeFrequency: "weekly" as const,
    lastModified: HOUSE_LASTMOD[h.id],
  }));

  const articles: Entry[] = blogArticles.map((a) => ({
    path: `/blog/${a.slug}/`,
    priority: 0.75,
    changeFrequency: "monthly" as const,
    lastModified: a.dateIso,
  }));

  return [...staticPages, ...houses, ...articles].map((entry) => {
    const item: MetadataRoute.Sitemap[number] = {
      url:
        entry.path === "/"
          ? `${siteConfig.url}/`
          : `${siteConfig.url}${entry.path}`,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    };
    if (entry.lastModified) {
      item.lastModified = new Date(entry.lastModified);
    }
    return item;
  });
}
