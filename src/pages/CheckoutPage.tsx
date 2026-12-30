import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Info, MessageCircle, ShoppingBag } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCart } from '../components/CartContext';
import { MediaFrame } from '../components/MediaFrame';
import { useWhatsApp } from '../components/WhatsAppContext';
import { WaveDivider } from '../components/WaveDivider';
import { isWhatsAppConfigured } from '../config/site';
import { formatRupiah, usePageSeo } from '../lib/utils';

interface CheckoutFormValues {
  fullName: string;
  whatsapp: string;
  address: string;
  notes: string;
}

type CheckoutErrors = Partial<Record<keyof CheckoutFormValues, string>>;

export function CheckoutPage() {
  usePageSeo({
    title: 'Checkout WhatsApp — AL SANDI FARM',
    description:
      'Lengkapi data pengiriman dan lanjutkan konfirmasi pesanan produk AL SANDI FARM melalui WhatsApp.',
  });

  const {
    items,
    totalQuantity,
    pricedSubtotal,
    hasUnpricedItems,
    unpricedCount,
    hasDemoPrices,
  } = useCart();
  const { openWhatsApp } = useWhatsApp();

  const [values, setValues] = useState<CheckoutFormValues>({
    fullName: '',
    whatsapp: '',
    address: '',
    notes: '',
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});

  const validate = (data: CheckoutFormValues): CheckoutErrors => {
    const next: CheckoutErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = 'Nama lengkap wajib diisi.';
    }
    if (data.whatsapp.replace(/\D/g, '').length < 9) {
      next.whatsapp = 'Masukkan nomor WhatsApp yang valid.';
    }
    if (data.address.trim().length < 6) {
      next.address = 'Alamat pengiriman wajib diisi dengan jelas.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const orderLines = items.map(({ product, quantity, lineTotal }) => {
      if (lineTotal !== null) {
        const demoTag = product.isDemoPrice ? ' (harga contoh)' : '';
        return `${product.name} x ${quantity} (${formatRupiah(lineTotal)}${demoTag})`;
      }
      return `${product.name} x ${quantity} (konfirmasi harga)`;
    });

    const subtotalText =
      pricedSubtotal > 0
        ? hasUnpricedItems
          ? `${formatRupiah(pricedSubtotal)} + ${unpricedCount} item menunggu konfirmasi harga`
          : formatRupiah(pricedSubtotal)
        : 'Menunggu konfirmasi harga resmi';

    const message = [
      'AL SANDI FARM ORDER',
      '',
      'Customer:',
      values.fullName.trim(),
      '',
      'WhatsApp:',
      values.whatsapp.trim(),
      '',
      'Delivery Address:',
      values.address.trim(),
      '',
      'ORDER DETAILS:',
      ...orderLines,
      '',
      'Subtotal:',
      subtotalText,
      '',
      'Additional Notes:',
      values.notes.trim() || '-',
      '',
      'Please confirm product availability and delivery arrangements.',
    ].join('\n');

    openWhatsApp(message, 'Pesanan Checkout WhatsApp');
  };

  const updateField = (field: keyof CheckoutFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      <section className="bg-forest-cta text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: 'Beranda', to: '/' },
              { label: 'Keranjang', to: '/keranjang' },
              { label: 'Checkout' },
            ]}
          />
          <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight">
            Checkout Pesanan via WhatsApp
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#EAE5DA]/85 sm:text-base">
            Pesanan tidak diproses melalui gateway pembayaran otomatis. Pesan terstruktur akan
            dibuka di WhatsApp untuk konfirmasi ketersediaan dan pengiriman oleh AL SANDI FARM.
          </p>
        </div>
        <WaveDivider variant="heroToAlabaster" />
      </section>

      <section className="bg-[#FAF8F5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div className="border border-[#1B3B2B]/12 bg-[#F3EFE7] px-6 py-20 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAE5DA] text-[#1B3B2B]">
                <ShoppingBag className="h-7 w-7 stroke-[1.6]" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#1B3B2B]">
                Belum ada produk di keranjang
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5B635E]">
                Tambahkan produk terlebih dahulu sebelum mengisi formulir checkout.
              </p>
              <Link
                to="/produk"
                className="mt-7 inline-flex min-h-[46px] items-center gap-2 bg-[#C59B27] px-7 py-2.5 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Jelajahi Katalog</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Customer details form */}
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-semibold text-[#1B3B2B]">
                  Data Penerima
                </h2>
                <p className="mt-1.5 text-sm text-[#5B635E]">
                  Isi informasi berikut untuk melengkapi format pesanan WhatsApp Anda.
                </p>

                <div className="mt-5 flex items-start gap-3 border border-[#1B3B2B]/15 bg-[#F3EFE7] px-4 py-3.5 text-xs leading-relaxed text-[#1B3B2B]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6A12]" />
                  <span>
                    Pesanan <strong>belum tercatat atau diterima</strong> sebelum Anda benar-benar
                    mengirim pesan WhatsApp kepada kami dan memperoleh konfirmasi akhir dari
                    AL SANDI FARM.
                    {!isWhatsAppConfigured() &&
                      ' Saat ini nomor WhatsApp masih berupa placeholder di src/config/site.ts, sehingga pratinjau pesan pesanan akan ditampilkan.'}
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]"
                    >
                      Nama Lengkap <span className="text-[#8C6A12]">*</span>
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Masukkan nama lengkap Anda"
                      aria-invalid={Boolean(errors.fullName)}
                      className="min-h-[46px] w-full border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-whatsapp"
                      className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]"
                    >
                      Nomor WhatsApp <span className="text-[#8C6A12]">*</span>
                    </label>
                    <input
                      id="checkout-whatsapp"
                      type="tel"
                      value={values.whatsapp}
                      onChange={(e) => updateField('whatsapp', e.target.value)}
                      placeholder="Contoh: 0812xxxxxxxx"
                      aria-invalid={Boolean(errors.whatsapp)}
                      className="min-h-[46px] w-full border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
                    />
                    {errors.whatsapp && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.whatsapp}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]"
                    >
                      Alamat Pengiriman <span className="text-[#8C6A12]">*</span>
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={3}
                      value={values.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      placeholder="Tulis desa/kelurahan, kecamatan, dan patokan lokasi pengiriman"
                      aria-invalid={Boolean(errors.address)}
                      className="w-full resize-y border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm leading-relaxed text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-notes"
                      className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]"
                    >
                      Catatan Tambahan{' '}
                      <span className="font-normal text-[#5B635E]">(opsional)</span>
                    </label>
                    <textarea
                      id="checkout-notes"
                      rows={3}
                      value={values.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Misalnya: waktu pengambilan/pengiriman yang diinginkan"
                      className="w-full resize-y border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm leading-relaxed text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-[#C59B27] px-7 py-3 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D] cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Konfirmasi Pesanan via WhatsApp</span>
                    </button>
                    <Link
                      to="/keranjang"
                      className="inline-flex min-h-[50px] items-center justify-center gap-1.5 border border-[#1B3B2B]/25 px-5 py-3 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Ubah Keranjang</span>
                    </Link>
                  </div>
                </form>
              </div>

              {/* Order summary */}
              <div className="lg:col-span-5">
                <div className="sticky top-24 border border-[#1B3B2B]/15 bg-[#F3EFE7] p-6 sm:p-7">
                  <h2 className="font-display text-lg font-semibold text-[#1B3B2B]">
                    Ringkasan Pesanan
                  </h2>

                  <ul className="mt-5 divide-y divide-[#1B3B2B]/12">
                    {items.map(({ product, quantity, lineTotal }) => (
                      <li key={product.slug} className="flex items-center gap-3.5 py-3.5 first:pt-0">
                        <div className="relative h-14 w-14 shrink-0 border border-[#1B3B2B]/12 bg-[#EAE5DA]">
                          <MediaFrame
                            src={product.image}
                            alt={product.imageAlt}
                            illustrationKey={product.illustrationKey}
                            imagePosition={product.imagePosition}
                            className="h-full w-full overflow-hidden"
                          />
                          <span
                            aria-label={`Jumlah ${quantity}`}
                            className="absolute -right-2 -top-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-[#1B3B2B] px-1 text-[11px] font-semibold tabular-nums text-[#C59B27] ring-2 ring-[#F3EFE7]"
                          >
                            {quantity}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-[#1B3B2B]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#5B635E] tabular-nums">
                            {quantity} ×{' '}
                            {product.price !== null
                              ? `${formatRupiah(product.price)}${
                                  product.isDemoPrice ? ' (contoh)' : ''
                                }`
                              : 'Konfirmasi harga'}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-bold tabular-nums text-[#1B3B2B]">
                          {lineTotal !== null ? formatRupiah(lineTotal) : 'Konfirmasi'}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-5 space-y-2.5 border-t border-[#1B3B2B]/15 pt-5 text-sm">
                    <div className="flex items-center justify-between text-[#5B635E]">
                      <dt>Total Kuantitas</dt>
                      <dd className="font-semibold tabular-nums text-[#1B3B2B]">
                        {totalQuantity} item
                      </dd>
                    </div>
                    <div className="flex items-center justify-between text-[#5B635E]">
                      <dt>Subtotal Produk Berharga</dt>
                      <dd className="font-semibold tabular-nums text-[#1B3B2B]">
                        {pricedSubtotal > 0 ? formatRupiah(pricedSubtotal) : '-'}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#1B3B2B]/12 pt-3">
                      <dt className="font-bold text-[#1B3B2B]">Estimasi Total</dt>
                      <dd className="font-display text-xl font-semibold tabular-nums text-[#1B3B2B]">
                        {pricedSubtotal > 0 ? formatRupiah(pricedSubtotal) : 'Konfirmasi'}
                      </dd>
                    </div>
                  </dl>

                  {(hasDemoPrices || hasUnpricedItems) && (
                    <p className="mt-4 text-xs leading-relaxed text-[#5B635E]">
                      {hasDemoPrices &&
                        'Harga berlabel "contoh" adalah simulasi sementara dan bukan harga resmi. '}
                      {hasUnpricedItems &&
                        `${unpricedCount} produk menunggu konfirmasi harga serta ongkos kirim dari tim kami.`}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
