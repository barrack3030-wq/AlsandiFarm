import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { buildProductInquiryMessage } from '../config/site';
import { getCategoryBySlug } from '../data/categories';
import { stockStatusLabels, type Product } from '../data/products';
import { formatRupiah } from '../lib/utils';
import { useCart } from './CartContext';
import { MediaFrame } from './MediaFrame';
import { useWhatsApp } from './WhatsAppContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryBySlug(product.categorySlug);
  const { items, addItem, updateQuantity } = useCart();
  const { openWhatsApp } = useWhatsApp();
  const [selectedQty, setSelectedQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const cartEntry = items.find((entry) => entry.product.slug === product.slug);
  const cartQty = cartEntry?.quantity ?? 0;

  const handleAdd = () => {
    addItem(product.slug, selectedQty);
    setJustAdded(true);
    setSelectedQty(1);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleDirectInput = (raw: string, onValid: (num: number) => void) => {
    const parsed = parseInt(raw.replace(/\D/g, ''), 10);
    if (Number.isNaN(parsed)) return;
    onValid(Math.max(1, Math.min(999, parsed)));
  };

  return (
    <article className="group flex h-full flex-col">
      {/* Clean editorial product image */}
      <Link
        to={`/produk/${product.slug}`}
        className="bg-cream-gradient relative block overflow-hidden rounded-2xl border border-[#1B3B2B]/10"
      >
        <MediaFrame
          src={product.image}
          alt={product.imageAlt}
          illustrationKey={product.illustrationKey}
          imagePosition={product.imagePosition}
          label={product.name}
          className="aspect-[4/3] w-full"
          imgClassName="duration-700 group-hover:scale-[1.04]"
        />
        {cartQty > 0 && (
          <span
            aria-label={`${cartQty} ${product.unitLabel} di keranjang`}
            className="absolute right-3 top-3 inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-full bg-[#1B3B2B] px-2.5 text-[11px] font-semibold tabular-nums text-[#FAF8F5]"
          >
            {cartQty}×
          </span>
        )}
      </Link>

      {/* Calm editorial metadata */}
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center justify-between gap-3 text-xs text-[#5B635E]">
          <span className="font-medium text-[#8C6A12]">
            {category?.name ?? 'Produk Peternakan'}
          </span>
          <span className="truncate">{stockStatusLabels[product.stockStatus]}</span>
        </div>

        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-[#1B3B2B]">
            <Link
              to={`/produk/${product.slug}`}
              className="transition-colors hover:text-[#8C6A12]"
            >
              {product.name}
            </Link>
          </h3>
          <Link
            to={`/produk/${product.slug}`}
            aria-label={`Lihat detail ${product.name}`}
            className="inline-flex shrink-0 items-center text-[#5B635E] transition-colors hover:text-[#1B3B2B]"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#5B635E]">
          {product.shortDescription}
        </p>

        {/* Price */}
        <div className="mt-4 border-t border-[#1B3B2B]/10 pt-4">
          {product.price !== null ? (
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-display text-[17px] font-semibold tabular-nums text-[#1B3B2B]">
                {formatRupiah(product.price)}
                <span className="ml-1 font-sans text-xs font-normal text-[#5B635E]">
                  / {product.unitLabel}
                </span>
              </p>
              {product.isDemoPrice && (
                <span className="text-[11px] text-[#5B635E]">Harga contoh</span>
              )}
            </div>
          ) : (
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-display text-[15px] font-semibold text-[#1B3B2B]">
                Konfirmasi Harga
              </p>
              <span className="text-[11px] text-[#5B635E]">per {product.unitLabel}</span>
            </div>
          )}
        </div>

        {/* Minimal quantity & actions */}
        <div className="mt-4 space-y-2.5">
          {cartQty > 0 ? (
            <div className="flex items-center gap-2">
              <div className="inline-flex h-10 flex-1 items-center justify-between rounded-full border border-[#1B3B2B]/20 px-1">
                <button
                  type="button"
                  onClick={() => updateQuantity(product.slug, cartQty - 1)}
                  aria-label={`Kurangi jumlah ${product.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={cartQty}
                  onChange={(e) =>
                    handleDirectInput(e.target.value, (num) => updateQuantity(product.slug, num))
                  }
                  aria-label={`Jumlah ${product.name} di keranjang`}
                  className="h-9 w-14 bg-transparent text-center text-sm font-semibold tabular-nums text-[#1B3B2B] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => updateQuantity(product.slug, cartQty + 1)}
                  aria-label={`Tambah jumlah ${product.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    buildProductInquiryMessage(`${product.name} (${cartQty} ${product.unitLabel})`),
                    `Pesan: ${product.name}`
                  )
                }
                className="bg-forest-gradient inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-medium text-[#FAF8F5] transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="inline-flex h-10 shrink-0 items-center rounded-full border border-[#1B3B2B]/15 px-1">
                <button
                  type="button"
                  onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                  aria-label={`Kurangi jumlah ${product.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={999}
                  value={selectedQty}
                  onChange={(e) => handleDirectInput(e.target.value, setSelectedQty)}
                  aria-label={`Pilih kuantitas ${product.name}`}
                  className="h-8 w-10 bg-transparent text-center text-sm font-medium tabular-nums text-[#1B3B2B] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => setSelectedQty((q) => Math.min(999, q + 1))}
                  aria-label={`Tambah jumlah ${product.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={
                  product.purchaseMode === 'direct_cart'
                    ? 'bg-forest-gradient inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-medium text-[#FAF8F5] transition-opacity hover:opacity-90 whitespace-nowrap cursor-pointer'
                    : 'inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#1B3B2B]/25 bg-transparent px-4 text-xs font-medium text-[#1B3B2B] transition-colors hover:border-[#1B3B2B] hover:bg-[#F3EFE7] whitespace-nowrap cursor-pointer'
                }
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <span>Ditambahkan</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                    <span>{product.purchaseMode === 'direct_cart' ? 'Tambah' : 'Daftar Pesan'}</span>
                  </>
                )}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              openWhatsApp(
                buildProductInquiryMessage(`${product.name} (${cartQty || selectedQty} ${product.unitLabel})`),
                `Tanya Produk: ${product.name}`
              )
            }
            className="inline-flex w-full items-center justify-center gap-1.5 py-1 text-xs font-medium text-[#5B635E] transition-colors hover:text-[#8C6A12] cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Pesan / Tanya via WhatsApp</span>
          </button>
        </div>
      </div>
    </article>
  );
}
