/**
 * Turns a path into a file from public/ (e.g. "/kone/bara.svg") into a URL
 * that works under the app's base path, e.g. "/konicek/kone/bara.svg" on GitHub Pages.
 */
export function publicUrl(
  path: string,
  base: string = import.meta.env.BASE_URL,
): string {
  const prefix = base.endsWith("/") ? base : `${base}/`;
  return prefix + path.replace(/^\/+/, "");
}
