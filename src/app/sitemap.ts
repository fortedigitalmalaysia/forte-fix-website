import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://www.fortefix.my";

  return [
    {
      url: siteUrl,
    },
    {
      url: `${siteUrl}/find-us`,
    },
    {
      url: `${siteUrl}/warranty`,
    },
  ];
}