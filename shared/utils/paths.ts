// Addresses of the SEO pages (spec section 12). Shared with the server: the sitemap builds them the same way.
export function cityPath(slug: string): string {
  return `/boleias/${slug}`;
}

export function routePath(originSlug: string, destinationSlug: string): string {
  return `${cityPath(originSlug)}/${destinationSlug}`;
}
