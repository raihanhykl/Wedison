/**
 * URL publik artikel CMS. Artikel pindah dari /media-center/articles/<slug>/ ke /articles/<slug>/
 * (Desember 2026); URL lama tetap 301 lewat next.config.ts.
 */
export const ARTICLES_PATH = "/articles";

/** Path artikel tanpa locale, mis. "/articles/judul-artikel" (tanpa trailing slash, gaya seo-strings). */
export function articlePath(slug: string): string {
  return `${ARTICLES_PATH}/${slug}`;
}

/** Href artikel lengkap dengan locale dan trailing slash, mis. "/id/articles/judul-artikel/". */
export function articleHref(locale: string, slug: string): string {
  return `/${locale}${articlePath(slug)}/`;
}

// /media-center/articles/ dan slug lama /media-center/artikel/.
const LEGACY_ARTICLE_PREFIX = /\/media-center\/(?:articles|artikel)\//g;

/**
 * Data dari CMS bisa masih menyimpan URL lama (canonical override, link di isi artikel).
 * Normalkan ke /articles/ saat render supaya tidak ada canonical atau link internal yang
 * menunjuk ke redirect. Data di database tidak diubah.
 */
export function upgradeLegacyArticleUrls(text: string): string {
  return text.replace(LEGACY_ARTICLE_PREFIX, `${ARTICLES_PATH}/`);
}
