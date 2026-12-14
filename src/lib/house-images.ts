import type { House } from "@/types/house";
import { getFloorPlanImage } from "@/lib/floor-plan";

const FALLBACK =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80";

/** Сколько фото после плана: фасад / внутри / участок (0 = нет вкладки). */
export type HouseGallerySplit = {
  facade: number;
  interior: number;
  plot: number;
};

const GALLERY_SPLIT_BY_ID: Record<number, HouseGallerySplit> = {
  // план + 7 фасад + 8 внутри, фоток участка нет
  7: { facade: 7, interior: 8, plot: 0 },
  // без плана: 5 фасад/терраса + 5 внутри
  8: { facade: 5, interior: 5, plot: 0 },
  // без плана: 4 фасад + 6 внутри
  9: { facade: 4, interior: 6, plot: 0 },
  // план + 9 фасад/участок + 12 внутри
  10: { facade: 9, interior: 12, plot: 0 },
};

export function getHouseGallerySplit(houseId: number): HouseGallerySplit | null {
  return GALLERY_SPLIT_BY_ID[houseId] ?? null;
}

/** Главное фото для карточки — 02.webp */
export function getHouseCover(house: House): string {
  return house.images[1] ?? house.images[0] ?? house.image ?? FALLBACK;
}

/** Галерея: 02.webp первым, затем 01.webp (проект/план), остальные по порядку */
export function getHouseGallery(house: House): string[] {
  if (house.images.length === 0) {
    return [house.image || FALLBACK];
  }
  if (house.images.length === 1) return house.images;

  const [first, second, ...rest] = house.images;
  return [second, first, ...rest];
}

export function isProjectVisualization(src: string): boolean {
  return /\/01\.(jpg|jpeg|webp|png)$/i.test(src);
}

export function isFloorPlan(src: string): boolean {
  return isProjectVisualization(src) || /plan/i.test(src);
}

const FACADE_SUBJECTS = [
  "фасад",
  "фасад с улицы",
  "терраса",
  "вход",
  "вид с участка",
  "экстерьер",
  "крыльцо",
];

const INTERIOR_SUBJECTS = [
  "кухня-гостиная",
  "спальня",
  "санузел",
  "коридор",
  "тамбур",
  "техническое помещение",
  "гостиная",
  "вторая спальня",
];

const PLOT_SUBJECTS = ["участок", "двор", "территория"];

export type CatalogCardSlideKind = "facade" | "interior" | "plan" | "plot";

export type CatalogCardSlide = {
  kind: CatalogCardSlideKind;
  label: string;
  subject: string;
  src: string;
};

export type HousePhotoMeta = {
  src: string;
  kind: CatalogCardSlideKind;
  subject: string;
  alt: string;
};

/** Место для alt: «СНТ Малинки», без кавычек. */
export function formatHousePlace(house: House): string {
  const fromDistrict = house.district
    .replace(/[«»""]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (fromDistrict) return fromDistrict;
  return house.city;
}

export function getHouseImageAlt(house: House, subject: string): string {
  return `Дом ${house.area} м² в ${formatHousePlace(house)}, ${subject}`;
}

function subjectForKind(kind: CatalogCardSlideKind, index: number): string {
  if (kind === "plan") return "планировка";
  if (kind === "plot") return PLOT_SUBJECTS[index % PLOT_SUBJECTS.length];
  if (kind === "interior") {
    return INTERIOR_SUBJECTS[index % INTERIOR_SUBJECTS.length];
  }
  return FACADE_SUBJECTS[index % FACADE_SUBJECTS.length];
}

function labelForSubject(subject: string): string {
  if (subject === "планировка") return "Планировка";
  if (subject === "кухня-гостиная") return "Кухня-гостиная";
  if (subject.startsWith("фасад") || subject === "экстерьер") return "Фасад";
  if (subject === "терраса" || subject === "крыльцо" || subject === "вход") {
    return "Фасад";
  }
  if (
    subject === "участок" ||
    subject === "двор" ||
    subject === "территория"
  ) {
    return "Участок";
  }
  return subject.charAt(0).toUpperCase() + subject.slice(1);
}

/** Все фото дома с kind/subject/alt для галереи и карточек. */
export function getHousePhotoMetaList(house: House): HousePhotoMeta[] {
  const plan = getFloorPlanImage(house.id);
  const split = getHouseGallerySplit(house.id);
  const withoutPlan = house.images.filter((src) => !isFloorPlan(src));
  const items: Omit<HousePhotoMeta, "alt">[] = [];

  const push = (
    kind: CatalogCardSlideKind,
    src: string | null | undefined,
    indexInKind: number
  ) => {
    if (!src) return;
    if (items.some((item) => item.src === src)) return;
    items.push({
      kind,
      src,
      subject: subjectForKind(kind, indexInKind),
    });
  };

  if (split) {
    const facadeImgs = withoutPlan.slice(0, split.facade);
    const interiorImgs = withoutPlan.slice(
      split.facade,
      split.facade + split.interior
    );
    const plotImgs =
      split.plot > 0
        ? withoutPlan.slice(
            split.facade + split.interior,
            split.facade + split.interior + split.plot
          )
        : [];
    facadeImgs.forEach((src, i) => push("facade", src, i));
    interiorImgs.forEach((src, i) => push("interior", src, i));
    plotImgs.forEach((src, i) => push("plot", src, i));
  } else {
    const cover = getHouseCover(house);
    const rest = withoutPlan.filter((src) => src !== cover);
    const mid = Math.max(1, Math.ceil(rest.length / 2));
    push("facade", cover, 0);
    rest.slice(0, mid).forEach((src, i) => push("facade", src, i + 1));
    rest.slice(mid).forEach((src, i) => push("interior", src, i));
    if (withoutPlan.length >= 10) {
      push("plot", withoutPlan[withoutPlan.length - 1], 0);
    }
  }

  if (plan) push("plan", plan, 0);
  if (items.length === 0) push("facade", house.image, 0);

  return items.map((item) => ({
    ...item,
    alt: getHouseImageAlt(house, item.subject),
  }));
}

export function getHouseImageAltForSrc(house: House, src: string): string {
  const match = getHousePhotoMetaList(house).find((item) => item.src === src);
  if (match) return match.alt;
  return getHouseImageAlt(house, "фото");
}

/** Слайды для карусели карточки каталога с подписями. */
export function getCatalogCardSlides(house: House): CatalogCardSlide[] {
  return getHousePhotoMetaList(house)
    .slice(0, 8)
    .map((item) => ({
      kind: item.kind,
      label: labelForSubject(item.subject),
      subject: item.subject,
      src: item.src,
    }));
}

export function formatGasLabel(gas: string): string {
  if (/подключ/i.test(gas)) return "Газ подключён";
  if (/границ/i.test(gas)) return "Газ по границе";
  if (/планир/i.test(gas)) return "Газ планируется";
  return gas;
}

export function formatRepairLabel(repair: string): string {
  if (/под ваш|предчист/i.test(repair)) return "Под вашу отделку";
  return repair;
}

export { FALLBACK as HOUSE_IMAGE_FALLBACK };
