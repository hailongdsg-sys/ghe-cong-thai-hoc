import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllProducts } from "@/lib/products";
import { getAllSlugs } from "@/lib/blog";

const BASE_URL = "https://noithatdongsaigon.vn";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "san-pham",
    "ve-chung-toi",
    "kien-thuc",
    "lien-he",
    "chinh-sach-bao-hanh",
    "chinh-sach-van-chuyen",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${BASE_URL}/${locale}${p ? `/${p}` : ""}`,
        lastModified: new Date(),
        changeFrequency: p === "" ? "weekly" : "monthly",
        priority: p === "" ? 1 : 0.7,
      });
    }

    for (const product of getAllProducts()) {
      entries.push({
        url: `${BASE_URL}/${locale}/san-pham/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }

    for (const slug of getAllSlugs(locale)) {
      entries.push({
        url: `${BASE_URL}/${locale}/kien-thuc/${slug}`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }
  }

  return entries;
}
