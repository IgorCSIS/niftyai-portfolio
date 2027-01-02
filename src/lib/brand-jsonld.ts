/** Fills the {{name}}, {{fullName}}, {{url}}, {{email}} and {{handle}} marks in the structured data files from data/brand.mjs. */
import { brand } from "../data/brand.mjs";

export function withBrand<T>(data: T): T {
  const text = JSON.stringify(data).replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    if (!(key in brand)) throw new Error(`No "${key}" in brand.mjs for the structured data`);
    return brand[key as keyof typeof brand];
  });
  return JSON.parse(text);
}

interface Page { slug: string; name: string; faq: readonly { q: string; a: string }[] }

/** Page, breadcrumb and questions for a service page. */
export function servicePageGraph({ slug, name, faq }: Page) {
  const url = `${brand.url}/${slug}/`;
  return {
    "@graph": [
      {
        "@type": "WebPage", "@id": `${url}#webpage`, url, name, inLanguage: "en-US",
        isPartOf: { "@id": `${brand.url}/#website` },
        about: { "@id": `${brand.url}/#business` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: brand.name, item: `${brand.url}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      {
        "@type": "FAQPage", "@id": `${url}#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}
