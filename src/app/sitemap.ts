import { MetadataRoute } from "next";

const sitemap = (): MetadataRoute.Sitemap => {
  const routes: MetadataRoute.Sitemap = [
    "/",
    "/services",
    "/contact-us",
    "/cheap-website-design-services",
  ].map((url) => ({
    url: `https://goldenfunc.com${url}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 1,
  }));

  return routes;
};

export default sitemap;
