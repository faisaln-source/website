import { Meta } from "@once-ui-system/core/modules";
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
      // The image already shows the name, and has room for two lines of title
      image: `/api/og/generate?title=${encodeURIComponent(title.replace(" | MakeWise", ""))}`,
    }),
    alternates: { canonical: `${baseURL}${path}` },
  };
}
