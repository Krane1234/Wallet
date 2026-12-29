const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes local public asset paths (e.g. "/images/hero-home.jpg") with the
 * configured Next.js basePath when built for GitHub Pages subpath hosting.
 */
export function assetPath(src: string): string {
  if (!src.startsWith("/") || !BASE_PATH) {
    return src;
  }
  return `${BASE_PATH}${src}`;
}
