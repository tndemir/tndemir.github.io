export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

export function mediaPath(slug: string, file: string) {
  return sitePath(`media/${slug}/${file}`);
}

export function projectPath(slug: string) {
  return sitePath(`projects/${slug}/`);
}
