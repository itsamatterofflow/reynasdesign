import { getCollection, type CollectionEntry } from 'astro:content';

export type Brand = CollectionEntry<'brands'>;
export type Project = CollectionEntry<'projects'>;

export async function getBrands() {
  return (await getCollection('brands', (b) => !b.data.hidden)).sort((a, b) => a.data.order - b.data.order);
}

// Every project on the site, plus new versions that are waiting (see `replaces`)
async function getAllProjects() {
  const rank = Object.fromEntries((await getBrands()).map((b) => [b.id, b.data.order]));
  return (await getCollection('projects', (p) => p.data.brand in rank && !p.data.hidden)).sort((a, b) =>
    a.data.brand === b.data.brand ? a.data.order - b.data.order : (rank[a.data.brand] ?? 99) - (rank[b.data.brand] ?? 99),
  );
}

export async function getProjects() {
  return (await getAllProjects()).filter((p) => !p.data.replaces);
}

// Projects in the new design. Waiting versions only get a page with `npm run dev`, or with PREVIEW=1 on a build.
export async function getNewPages() {
  const preview = import.meta.env.DEV || process.env.PREVIEW === '1';
  return (await getAllProjects()).filter((p) => p.data.status === 'published' && p.data.page && (preview || !p.data.replaces));
}

// The words, picture and link for a project on its brand page and on /work/
export async function getCard(project: Project) {
  const waiting = (await getAllProjects()).find((p) => p.data.replaces === project.id);
  const { page, title, headline, cover, coverLabel } = (waiting ?? project).data;
  return {
    name: page?.short ?? title,
    full: page?.full ?? page?.short ?? title,
    blurb: page?.blurb ?? headline,
    image: page?.thumb ?? cover!,
    imageLabel: page?.thumbLabel ?? coverLabel!,
    href: projectHref(project),
  };
}

// A brand's published projects, in the order of its journey
export async function getBrandProjects(brand: string) {
  return (await getProjects()).filter((p) => p.data.brand === brand && p.data.status === 'published');
}

export const projectHref = (p: Project) => `/work/${p.id}/`;
export const processHref = (p: Project) => `/work/${p.id}/process/`;
export const brandHref = (id: string) => `/brands/${id}/`;

// The project after this one in its brand, unless the page picks another. The last one goes back to the first.
export async function getNextProject(project: Project) {
  const all = await getBrandProjects(project.data.brand);
  const i = all.findIndex((p) => p.id === (project.data.replaces ?? project.id));
  const chosen = all.find((p) => p.id === project.data.page?.next?.project);
  return { next: chosen ?? all[(i + 1) % all.length], isLast: !chosen && i === all.length - 1 };
}
