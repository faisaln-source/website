import { baseURL, routes as routesConfig } from "@/resources";

export default async function sitemap() {
  const active = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig] && route !== "/work",
  );
  return active.map((route) => ({ url: `${baseURL}${route}` }));
}
