import { services } from "@/app/services/data";
import { baseURL, routes as routesConfig } from "@/resources";

export default async function sitemap() {
  const active = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig] && route !== "/work",
  );
  const details = services.flatMap((s) => (s.slug ? [`/services/${s.slug}`] : []));
  return [...active, ...details].map((route) => ({ url: `${baseURL}${route}` }));
}
