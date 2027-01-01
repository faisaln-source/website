import { Meta } from "@once-ui-system/core";
import { baseURL } from "@/resources";

/** Page metadata with a canonical link, which Meta.generate only adds for multi-language pages. */
export function pageMeta({
  title,
  description,
  path,
}: { title: string; description: string; path: string }) {
  return {
    ...Meta.generate({
      title,
      description,
      baseURL,
      path,
      image: `/api/og/generate?title=${encodeURIComponent(title)}`,
    }),
    alternates: { canonical: `${baseURL}${path}` },
  };
}
