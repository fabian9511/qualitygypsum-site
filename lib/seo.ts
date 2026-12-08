import type { Metadata } from "next";
import { site } from "@/lib/site";

// Open Graph fields every page shares. Next.js does not deep-merge `openGraph`:
// a page that sets its own block replaces the layout's whole block and would
// lose the site name, locale and share image, so they live here and are spread
// into every page's block.
export const openGraphDefaults = {
  type: "website",
  locale: "en_CA",
  siteName: site.name,
  images: [
    {
      url: "/images/plans-review.jpg",
      width: 1600,
      height: 1067,
      alt: "Quality Gypsum Services crew reviewing plans on a Calgary jobsite",
    },
  ],
} satisfies Metadata["openGraph"];

type PageMeta = {
  title: string;
  description: string;
  /** Site-relative path with its trailing slash, e.g. "/about/". */
  path: string;
};

// Metadata for one page: the canonical and og:url both come from `path`, so
// they can never disagree, and the Open Graph title and description are the
// page's own rather than the homepage's.
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraphDefaults, title, description, url: path },
  };
}
