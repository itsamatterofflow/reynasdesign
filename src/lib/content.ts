import { getCollection, type CollectionEntry } from 'astro:content';

export type Brand = CollectionEntry<'brands'>;
export type Project = CollectionEntry<'projects'>;

export async function getBrands() {
  return (await getCollection('brands', (b) => !b.data.hidden)).sort((a, b) => a.data.order - b.data.order);
}

export async function getProjects() {
  const rank = Object.fromEntries((await getBrands()).map((b) => [b.id, b.data.order]));
  return (await getCollection('projects', (p) => p.data.brand in rank && !p.data.hidden)).sort((a, b) =>
    a.data.brand === b.data.brand ? a.data.order - b.data.order : (rank[a.data.brand] ?? 99) - (rank[b.data.brand] ?? 99),
  );
}

export async function getBrandProjects(brand: string) {
  return (await getProjects()).filter((p) => p.data.brand === brand);
}

export const projectHref = (p: Project) => `/work/${p.id}`;
export const brandHref = (id: string) => `/brands/${id}`;
