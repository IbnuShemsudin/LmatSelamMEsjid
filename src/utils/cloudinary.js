/**
 * Helpers for optimizing Cloudinary image URLs (auto format WebP/AVIF, auto quality, width sizing)
 * without altering local/relative paths or non-Cloudinary URLs.
 */
export function optimizeCloudinaryUrl(url, width = 800) {
  if (!url || typeof url !== 'string') return '';
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url;
  }
  const transform = `f_auto,q_auto,w_${width}`;
  return url.replace('/upload/', `/upload/${transform}/`);
}
