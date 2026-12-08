import type { MetadataRoute } from "next"

const BASE = "https://www.whatiscompound.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE,                          lastModified: new Date(), changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE}/services`,            lastModified: new Date(), changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/services/weddings`,   lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/studio`,              lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/archive`,             lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/objects`,             lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/story`,               lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/universe`,            lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ]
}
