import { cmsArticles, cmsHtml, cmsImage, plainText } from './cms';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  /** Meta title dari CMS; kosong = judul + nama usaha. */
  seoTitle?: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  sections: ArticleSection[];
  /** Isi dari CMS (sudah disanitasi). Dipakai menggantikan sections. */
  html?: string;
}

/**
 * DATA ARTIKEL EDUKASI PETERNAKAN
 * Konten berikut bersifat informatif umum untuk pembaca dan peternak.
 */
const fromCms: Article[] = cmsArticles.map((a) => {
  const text = plainText(a.content);
  return {
    slug: a.slug,
    title: a.title,
    seoTitle: a.seo?.title,
    category: a.category,
    publishedAt: a.publishDate,
    readingTime: a.readingTime || `${Math.max(1, Math.round(text.split(' ').length / 200))} menit baca`,
    excerpt: a.seo?.description || a.excerpt || (text.length > 155 ? `${text.slice(0, 152).trimEnd()}…` : text),
    image: cmsImage(a.image),
    imageAlt: a.altText || a.title,
    imagePosition: a.imagePosition ?? undefined,
    sections: [],
    html: cmsHtml(a.content),
  };
});

export const articles: Article[] = [...fromCms].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((item) => item.slug === slug);
}

export function getArticleCategories(): string[] {
  return Array.from(new Set(articles.map((item) => item.category)));
}

export function getRelatedArticles(article: Article, limit = 2): Article[] {
  return articles.filter((item) => item.slug !== article.slug).slice(0, limit);
}
