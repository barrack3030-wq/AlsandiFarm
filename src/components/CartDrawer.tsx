import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatRupiah } from '../lib/utils';
import { useCart } from './CartContext';
import { MediaFrame } from './MediaFrame';
import { FARM_EASE } from './MotionPrimitives';

export function CartDrawer() {
  const {
    items,
    totalQuantity,
    pricedSubtotal,
    hasUnpricedItems,
    unpricedCount,
    hasDemoPrices,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Belanja AL SANDI FARM"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#12281D]/70"
          />

          {/* Slide-over drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: FARM_EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] text-[#222624] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1B3B2B]/12 bg-[#1B3B2B] px-5 py-4 text-[#FAF8F5]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-[#C59B27]" />
                <div>
                  <h2 className="font-display text-base font-bold leading-tight">
                    Keranjang Belanja
                  </h2>
                  <p className="text-xs text-[#EAE5DA]/75 tabular-nums">
                    {totalQuantity} item dipilih
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Tutup keranjang"
                className="flex h-10 w-10 items-center justify-center border border-[#EAE5DA]/25 text-[#FAF8F5] transition-colors hover:border-[#C59B27] hover:text-[#C59B27] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAE5DA] text-[#1B3B2B]">
                    <ShoppingBag className="h-7 w-7 stroke-[1.6]" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#1B3B2B]">
                    Keranjang Anda masih kosong
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#5B635E]">
                    Jelajahi katalog AL SANDI FARM untuk memilih Telur Ayam Kampung, Telur Ayam
                    Horn, Daging Ayam Kampung, DOC/Bibit Ayam KUB, atau Pakan Ternak.
                  </p>
                  <Link
                    to="/produk"
                    onClick={closeCart}
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 bg-[#C59B27] px-6 py-2.5 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D]"
                  >
                    <span>Mulai Belanja</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#1B3B2B]/12">
                  <AnimatePresence initial={false}>
                    {items.map(({ product, quantity, lineTotal }) => (
                      <motion.li
                        key={product.slug}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.22, ease: FARM_EASE }}
                        className="flex gap-4 py-4 first:pt-0"
                      >
                        <Link
                          to={`/produk/${product.slug}`}
                          onClick={closeCart}
                          className="h-20 w-20 shrink-0 overflow-hidden border border-[#1B3B2B]/12 bg-[#EAE5DA]"
                        >
                          <MediaFrame
                            src={product.image}
                            alt={product.imageAlt}
                            illustrationKey={product.illustrationKey}
                            imagePosition={product.imagePosition}
                            className="h-full w-full"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/produk/${product.slug}`}
                              onClick={closeCart}
                              className="truncate font-display text-sm font-bold text-[#1B3B2B] hover:text-[#8C6A12]"
                            >
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(product.slug)}
                              aria-label={`Hapus ${product.name}`}
                              className="shrink-0 p-1 text-[#5B635E] transition-colors hover:text-[#8C6A12] cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <p className="mt-0.5 text-xs text-[#5B635E] tabular-nums">
                            {product.price !== null
                              ? `${formatRupiah(product.price)} / ${product.unitLabel}${
                                  product.isDemoPrice ? ' · Contoh' : ''
                                }`
                              : 'Konfirmasi harga via WhatsApp'}
                          </p>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center border border-[#1B3B2B]/20 bg-[#F3EFE7]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.slug, quantity - 1)}
                                aria-label={`Kurangi jumlah ${product.name}`}
                                className="flex h-8 w-8 items-center justify-center text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA] cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <input
                                type="number"
                                min={1}
                                max={999}
                                value={quantity}
                                onChange={(e) => {
                                  const next = parseInt(e.target.value.replace(/\D/g, ''), 10);
                                  if (!Number.isNaN(next) && next >= 1) {
                                    updateQuantity(product.slug, Math.min(999, next));
                                  }
                                }}
                                aria-label={`Kuantitas ${product.name}`}
                                className="h-8 w-12 bg-transparent text-center text-xs font-semibold tabular-nums text-[#1B3B2B] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                              />
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.slug, quantity + 1)}
                                aria-label={`Tambah jumlah ${product.name}`}
                                className="flex h-8 w-8 items-center justify-center text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA] cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="text-sm font-bold tabular-nums text-[#1B3B2B]">
                              {lineTotal !== null ? formatRupiah(lineTotal) : 'Konfirmasi'}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer summary */}
            {items.length > 0 && (
              <div className="border-t border-[#1B3B2B]/12 bg-[#F3EFE7] px-5 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-[#5B635E]">
                    <span>Total Kuantitas</span>
                    <span className="font-semibold tabular-nums text-[#1B3B2B]">
                      {totalQuantity} item
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#1B3B2B]">Estimasi Subtotal</span>
                    <span className="font-display text-lg font-semibold tabular-nums text-[#1B3B2B]">
                      {pricedSubtotal > 0 ? formatRupiah(pricedSubtotal) : 'Konfirmasi'}
                    </span>
                  </div>
                  {(hasUnpricedItems || hasDemoPrices) && (
                    <p className="text-xs leading-relaxed text-[#5B635E]">
                      {hasDemoPrices && 'Termasuk harga contoh sementara. '}
                      {hasUnpricedItems &&
                        `${unpricedCount} jenis produk memerlukan konfirmasi harga via WhatsApp.`}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#C59B27] px-5 py-2.5 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D]"
                  >
                    <span>Lanjut ke Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={closeCart}
                      className="flex min-h-[40px] items-center justify-center border border-[#1B3B2B]/25 px-3 py-2 text-xs font-semibold text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA] cursor-pointer"
                    >
                      Lanjut Belanja
                    </button>
                    <Link
                      to="/keranjang"
                      onClick={closeCart}
                      className="flex min-h-[40px] items-center justify-center border border-[#1B3B2B]/25 px-3 py-2 text-xs font-semibold text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA]"
                    >
                      Lihat Keranjang
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
