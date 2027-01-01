import { notFound } from "next/navigation";
import { routes } from "@/resources";

/** Keeps the template's sample posts offline until "/blog" is switched on in once-ui.config.ts. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  if (!routes["/blog"]) notFound();
  return children;
}
