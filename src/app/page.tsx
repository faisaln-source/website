import { Schema } from "@once-ui-system/core/modules";
import { home, about, person, baseURL } from "@/resources";
import { JsonLd, business } from "@/utils/JsonLd";
import { pageMeta } from "@/utils/pageMeta";
import HomeClient from "./HomeClient";

export const metadata = pageMeta(home);

export default function Home() {
  return (
    <>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <JsonLd data={business} />
      <JsonLd data={{ "@type": "WebSite", name: "MakeWise", alternateName: "MakeWise Digital Solutions", url: baseURL }} />
      <HomeClient />
    </>
  );
}
