import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CircleAlert,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCart } from '../components/CartContext';
import { MediaFrame } from '../components/MediaFrame';
import { ImageReveal } from '../components/MotionPrimitives';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { buildProductInquiryMessage, siteConfig } from '../config/site';
import { getCategoryBySlug } from '../data/categories';
import {
  getProductBySlug,
  getRelatedProducts,
  stockStatusLabels,
} from '../data/products';
import { formatRupiah, usePageSeo } from '../lib/utils';

export function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);
  const category = product ? getCategoryBySlug(product.categorySlug) : undefined;
  const related = product ? getRelatedProducts(product, 3) : [];
  const { items, addItem, openCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const existingCartQty =
    (product && items.find((entry) => entry.product.slug === product.slug)?.quantity) ?? 0;

  usePageSeo({
    title: product
      ? `${product.name} — AL SANDI FARM`
      : 'Produk Tidak Ditemukan — AL SANDI FARM',
    description:
      product?.shortDescription ??
      'Informasi produk yang Anda cari tidak ditemukan di katalog AL SANDI FARM.',
  });

  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-[#3B1B0D]">
          Produk tidak ditemukan
        </h1>
        <p className="mt-3 text-base text-[#66584E]">
          Produk yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Link
          to="/produk"
          className="mt-8 inline-flex min-h-[46px] items-center gap-2 bg-[#F2A900] px-6 py-2.5 text-sm font-bold text-[#3B1B0D] hover:bg-[#D99500]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Katalog</span>
        </Link>
      </section>
    );
  }

  const handleAddToCart = () => {
    addItem(product.slug, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <>
      <section className="border-b border-[#3B1B0D]/10 bg-[#FBF3E2] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Beranda', to: '/' },
              { label: 'Toko & Katalog', to: '/produk' },
              ...(category
                ? [{ label: category.name, to: `/kategori/${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />
        </div>
      </section>

      <section className="bg-[#FFFDF8] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          {/* Sticky Foto Produk */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <ImageReveal className="border border-[#3B1B0D]/12 bg-[#F7E8C8]">
                <MediaFrame
                  src={product.image}
                  alt={product.imageAlt}
                  illustrationKey={product.illustrationKey}
                  imagePosition={product.imagePosition}
                  label={product.name}
                  className="aspect-[4/3] w-full"
                />
              </ImageReveal>
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
              {category && (
                <Link
                  to={`/kategori/${category.slug}`}
                  className="font-semibold text-[#B52A1D] hover:underline underline-offset-4"
                >
                  {category.name}
                </Link>
              )}
              <span aria-hidden="true" className="text-[#3B1B0D]/25">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-[#66584E]">
                {product.stockStatus === 'confirm' ? (
                  <CircleAlert className="h-3.5 w-3.5 text-[#B52A1D]" />
                ) : (
                  <Check className="h-3.5 w-3.5 text-[#3B1B0D]" />
                )}
                <span>{stockStatusLabels[product.stockStatus]}</span>
              </span>
            </div>

            <h1 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-tight text-[#3B1B0D]">
              {product.name}
            </h1>

            {/* Price presentation */}
            <div className="mt-5 border-y border-[#3B1B0D]/12 py-5">
              {product.price !== null ? (
                <div>
                  <p className="font-display text-3xl font-semibold tabular-nums text-[#3B1B0D]">
                    {formatRupiah(product.price)}
                    <span className="ml-2 text-sm font-medium text-[#66584E]">
                      / {product.unitLabel}
                    </span>
                  </p>
                  {product.isDemoPrice && (
                    <p className="mt-1.5 text-xs text-[#66584E]">
                      Catatan: Harga contoh sementara untuk pengujian keranjang — konfirmasi
                      harga resmi dilakukan saat checkout WhatsApp.
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <p className="font-display text-xl font-semibold text-[#3B1B0D]">
                    Harga Memerlukan Konfirmasi
                  </p>
                  <p className="mt-1 text-xs text-[#66584E]">
                    Anda tetap dapat memasukkan item ini ke daftar pesanan atau langsung
                    menanyakannya via WhatsApp.
                  </p>
                </div>
              )}
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#29231F]/85">
              {product.description}
            </p>

            {/* Quantity selector & CTA */}
            <div className="mt-7 space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-sm font-semibold text-[#3B1B0D]">Jumlah</span>
                <div className="inline-flex items-center border border-[#3B1B0D]/25 bg-[#FBF3E2]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="flex h-11 w-11 items-center justify-center text-[#3B1B0D] transition-colors hover:bg-[#F7E8C8] cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={999}
                    value={quantity}
                    onChange={(e) => {
                      const next = parseInt(e.target.value.replace(/\D/g, ''), 10);
                      if (!Number.isNaN(next) && next >= 1) {
                        setQuantity(Math.min(999, next));
                      }
                    }}
                    aria-label={`Kuantitas ${product.name}`}
                    className="h-11 w-16 bg-transparent text-center text-sm font-semibold tabular-nums text-[#3B1B0D] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(999, q + 1))}
                    aria-label="Tambah jumlah"
                    className="flex h-11 w-11 items-center justify-center text-[#3B1B0D] transition-colors hover:bg-[#F7E8C8] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {product.price !== null && (
                  <p className="text-sm text-[#66584E] tabular-nums">
                    Subtotal:{' '}
                    <strong className="text-[#3B1B0D]">
                      {formatRupiah(product.price * quantity)}
                    </strong>
                  </p>
                )}
              </div>

              {existingCartQty > 0 && (
                <p className="text-xs font-semibold text-[#B52A1D] tabular-nums">
                  Sudah ada di keranjang: {existingCartQty} {product.unitLabel}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#F2A900] px-7 py-3 text-sm font-bold text-[#3B1B0D] transition-colors hover:bg-[#D99500] cursor-pointer whitespace-nowrap"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4 stroke-[2.5]" />
                      <span>Ditambahkan ke Keranjang</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>
                        {product.purchaseMode === 'direct_cart'
                          ? 'Tambah ke Keranjang'
                          : 'Tambah ke Daftar Pesanan'}
                      </span>
                    </>
                  )}
                </button>

                <WhatsAppButton
                  message={buildProductInquiryMessage(product.name)}
                  label="Tanya via WhatsApp"
                  contextLabel={`Pertanyaan Produk: ${product.name}`}
                  variant="brown"
                  className="min-h-[48px] px-6"
                />
              </div>

              <button
                type="button"
                onClick={openCart}
                className="text-xs font-semibold text-[#3B1B0D] underline underline-offset-4 transition-colors hover:text-[#B52A1D] cursor-pointer"
              >
                Buka Keranjang Belanja
              </button>
            </div>

            {product.specifications && product.specifications.length > 0 && (
              <div className="mt-9 border-t border-[#3B1B0D]/12 pt-6">
                <h2 className="font-display text-sm font-bold text-[#3B1B0D]">
                  Informasi Produk
                </h2>
                <dl className="mt-3 divide-y divide-[#3B1B0D]/10 text-sm">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
                    >
                      <dt className="text-[#66584E]">{spec.label}</dt>
                      <dd className="font-semibold text-[#3B1B0D]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <p className="mt-6 inline-flex items-center gap-2 text-xs text-[#66584E]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B52A1D]" />
              <span>{siteConfig.location.full}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Produk Terkait */}
      {related.length > 0 && (
        <section className="bg-[#F7E8C8] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-[#3B1B0D]">
              Produk Terkait
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
