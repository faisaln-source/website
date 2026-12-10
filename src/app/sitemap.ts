import { baseURL, routes as routesConfig } from "@/resources";

export default async function sitemap() {
  const active = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig] && route !== "/work",
  );
  const lastModified = new Date().toISOString().split("T")[0];
  return [...active, "/privacy", "/terms"].map((route) => ({
    url: `${baseURL}${route !== "/" ? route : ""}`,
    lastModified,
  }));
}
