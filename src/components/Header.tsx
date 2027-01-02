import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { cn } from '../lib/utils';
import { useCart } from './CartContext';
import { FARM_EASE } from './MotionPrimitives';
import { useWhatsApp } from './WhatsAppContext';

const navLinks = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/tentang-kami', label: 'Tentang Kami', end: false },
  { to: '/produk', label: 'Produk', end: false },
  { to: '/galeri', label: 'Galeri', end: false },
  { to: '/artikel', label: 'Artikel', end: false },
  { to: '/kontak', label: 'Kontak', end: false },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [menuHovered, setMenuHovered] = useState(false);
  const location = useLocation();
  const { totalQuantity, openCart, badgePulseKey } = useCart();
  const { openWhatsApp } = useWhatsApp();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      // Abaikan getaran kecil agar menu tidak berkedip
      if (y <= 16) setScrollingDown(false);
      else if (Math.abs(y - lastY) > 4) setScrollingDown(y > lastY);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b text-[#1B3B2B] transition-all duration-300',
        !scrolled || mobileOpen
          ? 'border-[#1B3B2B]/10 bg-white'
          : 'border-transparent bg-white/60 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-[76px] sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Official Brand Logo */}
        <Link
          to="/"
          aria-label="Beranda AL SANDI FARM"
          className="group flex shrink-0 items-center justify-self-start"
        >
          <img
            src={siteConfig.logoHorizontalUrl}
            alt={siteConfig.logoAlt}
            className="h-11 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-12"
          />
        </Link>

        {/* Minimal Desktop Navigation */}
        {/* Area hover tetap ada walau menu tersembunyi */}
        <div
          className="hidden h-full lg:block"
          onMouseEnter={() => setMenuHovered(true)}
          onMouseLeave={() => setMenuHovered(false)}
        >
          <nav aria-label="Navigasi utama" className={cn(
              'bg-forest-header flex h-full items-center gap-5 rounded-b-3xl px-7 shadow-md shadow-[#12281D]/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] xl:gap-8 xl:px-10',
              scrollingDown && !menuHovered && 'invisible -translate-y-full opacity-0'
            )}>
            {navLinks.map((item) => {
              const isProductAlias =
                item.to === '/produk' &&
                (location.pathname.startsWith('/kategori/') ||
                  location.pathname === '/keranjang' ||
                  location.pathname === '/checkout');
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'relative py-1 font-poppins text-[13px] font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200',
                      isActive || isProductAlias
                        ? 'text-[#FAF8F5]'
                        : 'text-[#EAE5DA]/75 hover:text-[#FAF8F5]'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {(isActive || isProductAlias) && (
                        <motion.span
                          layoutId="header-active-underline"
                          transition={{ duration: 0.28, ease: FARM_EASE }}
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#C59B27]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Minimal Actions: Cart + WhatsApp CTA */}
        <div className="flex shrink-0 items-center gap-2.5 justify-self-end sm:gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Buka keranjang belanja (${totalQuantity} item)`}
            className="relative inline-flex h-10 items-center gap-2 rounded-full px-3 text-[13px] font-medium text-[#2E7D32] transition-colors hover:bg-[#2E7D32]/10 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-5 w-5 shrink-0" />
            <motion.span
              key={badgePulseKey}
              initial={badgePulseKey > 0 ? { scale: 1.35 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className={cn(
                'inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1 text-[11px] font-semibold tabular-nums',
                totalQuantity > 0
                  ? 'bg-[#C59B27] text-[#1B3B2B]'
                  : 'bg-[#2E7D32] text-white'
              )}
            >
              {totalQuantity}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => openWhatsApp(undefined, 'Konsultasi AL SANDI FARM')}
            className="bg-[#2E7D32] hover:bg-[#256628] hidden h-10 items-center justify-center gap-2 rounded-full px-5 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md whitespace-nowrap shrink-0 cursor-pointer lg:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1B3B2B] transition-colors hover:bg-[#1B3B2B]/10 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Calm Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: FARM_EASE }}
            className="overflow-hidden border-t border-[#EAE5DA]/12 bg-[#1B3B2B] lg:hidden"
          >
            <div className="px-5 pb-6 pt-2">
              <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-[#EAE5DA]/10">
                {navLinks.map((item) => {
                  const isProductAlias =
                    item.to === '/produk' && location.pathname.startsWith('/kategori/');
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-[48px] items-center font-poppins text-[15px] font-bold transition-colors',
                          isActive || isProductAlias
                            ? 'text-[#C59B27]'
                            : 'text-[#EAE5DA]/90 hover:text-[#FAF8F5]'
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  );
                })}
                <Link
                  to="/keranjang"
                  className="flex min-h-[48px] items-center justify-between font-poppins text-[15px] font-bold text-[#EAE5DA]/90 hover:text-[#FAF8F5]"
                >
                  <span>Keranjang Belanja</span>
                  <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#C59B27] px-1.5 text-[11px] font-semibold tabular-nums text-[#1B3B2B]">
                    {totalQuantity}
                  </span>
                </Link>
              </nav>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openWhatsApp(undefined, 'Konsultasi AL SANDI FARM');
                  }}
                  className="bg-[#2E7D32] flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white transition-all cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Hubungi via WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
