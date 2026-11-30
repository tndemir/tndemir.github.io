import { readdirSync } from 'node:fs';
import { getCollection } from 'astro:content';

export async function getProjects() {
  const projects = await getCollection('projects');
  const slugs = new Set<string>();

  for (const { data } of projects) {
    if (slugs.has(data.slug)) throw new Error(`Duplicate project slug: ${data.slug}`);
    slugs.add(data.slug);

    const items = data.media.flatMap((block) => 'items' in block ? block.items : []);
    const files = items.flatMap((item) => [
      item.file, item.type === 'video' ? item.poster : item.still,
    ]);
    if (data.cover) files.push(data.cover.file, data.cover.still);
    const folder = `public/media/${data.slug}`;
    if (files.some(Boolean)) {
      const available = readdirSync(folder, { withFileTypes: true, throwIfNoEntry: false }) ?? [];
      const names = new Set(available.filter((entry) => entry.isFile()).map((entry) => entry.name));
      for (const file of files) {
        if (file && !names.has(file)) throw new Error(`Missing media: ${folder}/${file}`);
      }
    }
  }

  return projects.sort((a, b) => a.data.order - b.data.order ||
    a.data.slug.localeCompare(b.data.slug));
}
