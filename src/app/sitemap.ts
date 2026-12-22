import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getPublicVehicles } from "@/lib/vehicles";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { vehicles } = await getPublicVehicles();
  const paths = ["", "/autok", "/rolunk", "/kapcsolat", "/adatkezeles", "/impresszum", "/sutik"];
  return [
    ...paths.map((path) => ({
      url: `${site.url}${path || "/"}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...vehicles.map((vehicle) => ({
      url: `${site.url}/autok/${vehicle.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
