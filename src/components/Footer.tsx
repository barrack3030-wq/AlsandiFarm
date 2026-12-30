import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/site';
import { categories } from '../data/categories';
import { WaveDivider } from './WaveDivider';

const quickLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/produk', label: 'Produk' },
  { to: '/keranjang', label: 'Keranjang' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/artikel', label: 'Artikel' },
  { to: '/kontak', label: 'Kontak' },
];

export function Footer() {
  const socialLinks = [
    { label: 'Instagram', url: siteConfig.social.instagram },
    { label: 'Facebook', url: siteConfig.social.facebook },
    { label: 'TikTok', url: siteConfig.social.tiktok },
  ];

  return (
    <>
      <WaveDivider variant="alabasterToFooter" />
      <footer className="bg-forest-cta text-[#EAE5DA]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FAF8F5] p-0.5 ring-1 ring-[#C59B27]/45">
                <img
                  src={siteConfig.logoUrl}
                  alt={siteConfig.logoAlt}
                  className="h-full w-full scale-[1.06] rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-wide text-[#FAF8F5]">
                  {siteConfig.brandName}
                </p>
                <p className="mt-0.5 text-[11px] font-medium tracking-wider text-[#C59B27]">
                  {siteConfig.tagline}
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EAE5DA]/75">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#EAE5DA]/65">
              {socialLinks.map((social) =>
                social.url ? (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#C59B27]"
                  >
                    {social.label}
                  </a>
                ) : (
                  <span key={social.label} className="text-[#EAE5DA]/45">
                    {social.label}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#C59B27]">
              Navigasi
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#EAE5DA]/80 transition-colors hover:text-[#FAF8F5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#C59B27]">
              Kategori
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/kategori/${category.slug}`}
                    className="text-[#EAE5DA]/80 transition-colors hover:text-[#FAF8F5]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#C59B27]">
              Kontak &amp; Lokasi
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-[#EAE5DA]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]/90" />
                <span>{siteConfig.location.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]/90" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </li>
              {siteConfig.contact.emailDisplay && (
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]/90" />
                <span>{siteConfig.contact.emailDisplay}</span>
              </li>
              )}
            </ul>
          </div>
        </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#EAE5DA]/12 pt-8 text-xs text-[#EAE5DA]/60 sm:flex-row sm:items-center">
            <p>© {siteConfig.copyrightYear} {siteConfig.brandName}. Seluruh hak dilindungi.</p>
            <p>{siteConfig.location.short}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
