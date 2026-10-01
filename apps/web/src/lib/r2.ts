/**
 * Cloudflare R2 Asset URL Helper
 * Reads NEXT_PUBLIC_R2_PUBLIC_URL from environment or falls back to public folder / placeholder.
 */
const R2_BASE_URL = process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.replace(/\/$/, "") || "";

export function getR2ImageUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (R2_BASE_URL) {
    return `${R2_BASE_URL}${cleanPath}`;
  }
  return cleanPath;
}

