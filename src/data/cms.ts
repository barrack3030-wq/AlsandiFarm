/**
 * Data dari CMS (/admin). Dibaca saat build: setiap "Simpan" di CMS membuat commit
 * ke public/data/*.json, lalu website di-build ulang. File ini hanya berisi konten yang tayang.
 */
import articlesFile from '../../public/data/articles.json';
import productsFile from '../../public/data/products.json';
import galleryFile from '../../public/data/gallery.json';

export interface CmsArticle {
  slug: string; title: string; category: string; content: string; image: string; altText: string;
  publishDate: string; status: string; seo?: { title?: string; description?: string };
  excerpt?: string; readingTime?: string; imagePosition?: string;
}
export interface CmsProduct {
  slug: string; name: string; category: string; shortDescription: string; description: string;
  price: number; unit: string; stock: number; image: string; altText: string; status: string; featured: boolean;
  stockStatus?: string; purchaseMode?: string; illustrationKey?: string; imagePosition?: string | null;
  specifications?: { label: string; value: string }[] | null;
}
export interface CmsPhoto {
  id: string; title: string; description: string; category: string; image: string; altText: string; status: string;
  imagePosition?: string | null;
}

const visible = (x: { status: string }) => x.status === 'published' || x.status === 'out_of_stock';
export const cmsArticles = (articlesFile.items as unknown as CmsArticle[]).filter(visible);
export const cmsProducts = (productsFile.items as unknown as CmsProduct[]).filter(visible);
export const cmsPhotos = (galleryFile.items as unknown as CmsPhoto[]).filter(visible);
export const cmsImage = (path: string) => (path ? `${import.meta.env.BASE_URL}${path}` : '');

const TAGS = ['p', 'br', 'b', 'strong', 'i', 'em', 'u', 'h2', 'h3', 'ul', 'ol', 'li', 'blockquote', 'a', 'div'];

/** Lapisan kedua setelah sanitasi server, plus merapikan **tebal** dan daftar "- " hasil tempel. */
export function cmsHtml(raw: string): string {
  let html = raw.replace(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g, (_m, close, name, attrs) => {
    const tag = String(name).toLowerCase();
    if (!TAGS.includes(tag)) return '';
    const href = tag === 'a' && !close ? /href="(https?:\/\/[^"<>]*)"/.exec(attrs) : null;
    return `<${close}${tag}${href ? ` href="${href[1]}" rel="noopener"` : ''}>`;
  });
  if (!html.startsWith('<')) html = html.replace(/^[^<]+/, (text) => `<p>${text}</p>`);
  return html
    .replace(/<div><br><\/div>/g, '')
    .replace(/<(\/?)div>/g, '<$1p>')
    .replace(/\*\*([^*<]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(?:<p>- .*?<\/p>)+/g, (list) => `<ul>${list.replace(/<p>- (.*?)<\/p>/g, '<li>$1</li>')}</ul>`);
}
export const plainText = (html: string) =>
  html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
