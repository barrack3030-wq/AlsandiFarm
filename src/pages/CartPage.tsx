import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCart } from '../components/CartContext';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/MotionPrimitives';
import { WaveDivider } from '../components/WaveDivider';
import { formatRupiah, usePageSeo } from '../lib/utils';

export function CartPage() {
  usePageSeo({
    title: 'Keranjang Belanja — AL SANDI FARM',
    description:
      'Tinjau daftar belanja Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC/Bibit Ayam KUB, dan Pakan Ternak Anda.',
  });

  const {
    items,
    totalQuantity,
    pricedSubtotal,
    hasUnpricedItems,
    unpricedCount,
    hasDemoPrices,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <>
      <section className="bg-forest-cta text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumbs
            tone="dark"
            items={[{ label: 'Beranda', to: '/' }, { label: 'Keranjang Belanja' }]}
          />
          <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight">
            Keranjang Belanja
          </h1>
          <p className="mt-2 text-sm text-[#EAE5DA]/85 sm:text-base">
            Periksa jumlah produk pilihan Anda sebelum melanjutkan ke checkout WhatsApp.
          </p>
        </div>
        <WaveDivider variant="heroToAlabaster" />
      </section>

      <section className="bg-[#FAF8F5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <Reveal className="border border-[#1B3B2B]/12 bg-[#F3EFE7] px-6 py-20 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAE5DA] text-[#1B3B2B]">
                <ShoppingBag className="h-7 w-7 stroke-[1.6]" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#1B3B2B]">
                Keranjang Anda masih kosong
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5B635E]">
                Silakan pilih Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung,
                DOC/Bibit Ayam KUB, atau Pakan Ternak melalui katalog toko kami.
              </p>
              <Link
                to="/produk"
                className="mt-7 inline-flex min-h-[46px] items-center gap-2 bg-[#C59B27] px-7 py-2.5 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Lihat Katalog Produk</span>
              </Link>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between border-b border-[#1B3B2B]/12 pb-4">
                  <h2 className="font-display text-lg font-bold text-[#1B3B2B] tabular-nums">
                    {items.length} jenis produk · {totalQuantity} total item
                  </h2>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold text-[#8C6A12] hover:underline cursor-pointer"
                  >
                    Kosongkan Keranjang
                  </button>
                </div>

                <ul className="divide-y divide-[#1B3B2B]/12">
                  {items.map(({ product, quantity, lineTotal }) => (
                    <li
                      key={product.slug}
                      className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
                    >
                      <Link
                        to={`/produk/${product.slug}`}
                        className="aspect-[4/3] w-full shrink-0 overflow-hidden border border-[#1B3B2B]/12 bg-[#EAE5DA] sm:h-24 sm:w-32"
                      >
                        <MediaFrame
                          src={product.image}
                          alt={product.imageAlt}
                          illustrationKey={product.illustrationKey}
                          imagePosition={product.imagePosition}
                          className="h-full w-full"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/produk/${product.slug}`}
                          className="font-display text-base font-bold text-[#1B3B2B] hover:text-[#8C6A12]"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#5B635E] tabular-nums">
                          {product.price !== null
                            ? `${formatRupiah(product.price)} / ${product.unitLabel}${
                                product.isDemoPrice ? ' · Harga contoh' : ''
                              }`
                            : 'Harga memerlukan konfirmasi via WhatsApp'}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="inline-flex items-center border border-[#1B3B2B]/20 bg-[#F3EFE7]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.slug, quantity - 1)}
                            aria-label={`Kurangi jumlah ${product.name}`}
                            className="flex h-9 w-9 items-center justify-center text-[#1B3B2B] hover:bg-[#EAE5DA] cursor-pointer"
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
                            className="h-9 w-12 bg-transparent text-center text-sm font-semibold tabular-nums text-[#1B3B2B] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.slug, quantity + 1)}
                            aria-label={`Tambah jumlah ${product.name}`}
                            className="flex h-9 w-9 items-center justify-center text-[#1B3B2B] hover:bg-[#EAE5DA] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="min-w-[6.5rem] text-right text-sm font-bold tabular-nums text-[#1B3B2B]">
                          {lineTotal !== null ? formatRupiah(lineTotal) : 'Konfirmasi'}
                        </p>

                        <button
                          type="button"
                          onClick={() => removeItem(product.slug)}
                          aria-label={`Hapus ${product.name}`}
                          className="p-1.5 text-[#5B635E] transition-colors hover:text-[#8C6A12] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    to="/produk"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1B3B2B] hover:text-[#8C6A12]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Lanjut Belanja</span>
                  </Link>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-4">
                <div className="sticky top-24 border border-[#1B3B2B]/15 bg-[#F3EFE7] p-6 sm:p-7">
                  <h2 className="font-display text-lg font-semibold text-[#1B3B2B]">
                    Ringkasan Pesanan
                  </h2>
                  <dl className="mt-5 space-y-3 border-b border-[#1B3B2B]/12 pb-5 text-sm">
                    <div className="flex items-center justify-between text-[#5B635E]">
                      <dt>Total Kuantitas</dt>
                      <dd className="font-semibold tabular-nums text-[#1B3B2B]">
                        {totalQuantity} item
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="font-bold text-[#1B3B2B]">Estimasi Subtotal</dt>
                      <dd className="font-display text-xl font-semibold tabular-nums text-[#1B3B2B]">
                        {pricedSubtotal > 0 ? formatRupiah(pricedSubtotal) : 'Konfirmasi'}
                      </dd>
                    </div>
                  </dl>

                  {(hasDemoPrices || hasUnpricedItems) && (
                    <p className="mt-4 text-xs leading-relaxed text-[#5B635E]">
                      {hasDemoPrices &&
                        'Sebagian harga merupakan data contoh sementara untuk simulasi keranjang. '}
                      {hasUnpricedItems &&
                        `${unpricedCount} produk akan dikonfirmasi harga resminya melalui WhatsApp.`}
                    </p>
                  )}

                  <Link
                    to="/checkout"
                    className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C59B27] px-6 py-3 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D]"
                  >
                    <span>Lanjut ke Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
