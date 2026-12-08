import { projects, type Project } from "./projects";
import { services } from "./services";
import { getPost, type Post } from "./blog";

// Which service pages a project's scope lines belong to.
export function servicesForScope(scope: string[]) {
  const text = scope.join(" ").toLowerCase();
  return services.filter((s) => {
    if (s.slug === "steel-stud-framing") return /stud|framing|partition/.test(text);
    if (s.slug === "insulation") return /insulation|spray foam/.test(text);
    if (s.slug === "drywall") return /drywall|taping|level|finish/.test(text);
    if (s.slug === "acoustical-ceilings") return /ceiling|t-bar|acoustical/.test(text);
    if (s.slug === "basement-development") return /basement|suite/.test(text);
    return false;
  });
}

// Projects that show a service in action, in list order. Basements fall back to the
// residential projects so that page is never left without examples.
export function projectsForService(slug: string, limit = 6): Project[] {
  let list = projects.filter((p) => servicesForScope(p.scope).some((s) => s.slug === slug));
  if (list.length === 0 && slug === "basement-development") {
    list = projects.filter((p) => p.category === "Residential");
  }
  return list.slice(0, limit);
}

// The next projects after this one in the list, wrapping around, so every project page
// is linked from several other project pages rather than only from the Projects page.
export function moreProjects(slug: string, count = 3): Project[] {
  const i = projects.findIndex((p) => p.slug === slug);
  const others = projects.filter((p) => p.slug !== slug);
  if (i < 0) return others.slice(0, count);
  return [...others.slice(i), ...others.slice(0, i)].slice(0, count);
}

// Blog posts worth reading next to each service page. Slugs are checked against the
// post list, so a missing post is skipped rather than linked.
const readingByService: Record<string, string[]> = {
  "acoustical-ceilings": ["how-can-t-bar-ceiling-transform-your-office"],
  drywall: ["different-levels-of-drywall-taping", "proper-drywall-taping-mudding", "drywall-installation-cost"],
  "steel-stud-framing": ["steel-stud-framing", "commercial-demising-wall"],
  insulation: ["know-about-spray-foam-insulation", "loosefill-insulation", "soundproofing-in-your-home"],
  "basement-development": ["basement-development-in-calgary", "basement-development-for-homeowners"],
};

export function postsForService(slug: string): Post[] {
  return (readingByService[slug] ?? []).map((s) => getPost(s)).filter((p): p is Post => Boolean(p));
}

export const tBarPostSlug = "how-can-t-bar-ceiling-transform-your-office";
