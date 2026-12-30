import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

interface SeoOptions {
  title: string;
  description: string;
  noindex?: boolean;
}

/**
 * Memperbarui metadata SEO saat halaman berubah dalam aplikasi React.
 * Canonical URL selalu mengikuti path aktif dan menggunakan domain utama.
 */
export function usePageSeo({ title, description, noindex }: SeoOptions): void {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        const match = selector.match(/\[(name|property)="([^"]+)"\]/);
        if (match) element.setAttribute(match[1], match[2]);
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    const normalizedPath =
      pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}`;
    const canonicalUrl = `https://alsandifarm.com${normalizedPath}`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    setMeta('meta[name="robots"]', 'content', noindex ? 'noindex, follow' : 'index, follow');
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [title, description, noindex, pathname]);
}

export function formatIndonesianDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
