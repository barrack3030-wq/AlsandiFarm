/* Kompresi gambar di browser. Foto asli tidak pernah dikirim; EXIF/GPS ikut terbuang. */
window.Compressor = (function () {
  'use strict';
  const MAX_DIM = 1600, TARGET = 300 * 1024, LIMIT = 2 * 1024 * 1024, MAX_INPUT = 25 * 1024 * 1024;
  const toBlob = (c, type, q) => new Promise(res => c.toBlob(res, type, q));

  async function decode(file) {
    try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); }
    catch (e) { throw new Error('Format foto tidak bisa dibaca browser ini. Gunakan JPG, PNG, atau WebP.'); }
  }
  function draw(bmp, maxDim) {
    const s = Math.min(1, maxDim / bmp.width, maxDim / bmp.height);
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * s));
    c.height = Math.max(1, Math.round(bmp.height * s));
    const x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(bmp, 0, 0, c.width, c.height);
    return c;
  }
  async function encode(canvas, q, forceType) {
    if (forceType !== 'image/jpeg') {
      const w = await toBlob(canvas, 'image/webp', q);
      if (w && w.type === 'image/webp') return w;
    }
    const flat = document.createElement('canvas'); // JPEG tidak mendukung transparansi
    flat.width = canvas.width; flat.height = canvas.height;
    const x = flat.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, flat.width, flat.height); x.drawImage(canvas, 0, 0);
    return toBlob(flat, 'image/jpeg', q);
  }
  /** opts: quality (0.4-0.95), auto (turunkan sampai 0.70 bila > 300 KB), type */
  async function compress(file, opts) {
    opts = opts || {};
    if (!/^image\//.test(file.type)) throw new Error('File bukan gambar.');
    if (file.size > MAX_INPUT) throw new Error('File lebih dari 25 MB.');
    const bmp = await decode(file);
    try {
      let dim = MAX_DIM, q = opts.quality || 0.8, canvas = draw(bmp, dim), blob = await encode(canvas, q, opts.type);
      while (opts.auto !== false && blob.size > TARGET && q > 0.701) { q -= 0.05; blob = await encode(canvas, q, opts.type); }
      while (blob.size > LIMIT && dim > 640) { dim = Math.round(dim * 0.8); canvas = draw(bmp, dim); blob = await encode(canvas, q, opts.type); }
      if (!blob || blob.size > LIMIT) throw new Error('Gambar masih terlalu besar setelah kompresi.');
      return { blob, width: canvas.width, height: canvas.height, quality: q, original: file.size, size: blob.size,
        saved: Math.round((1 - blob.size / file.size) * 100) };
    } finally { if (bmp.close) bmp.close(); }
  }
  const toBase64 = blob => new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result.split(',')[1]);
    r.onerror = () => rej(new Error('Gagal membaca gambar.'));
    r.readAsDataURL(blob);
  });
  return { compress, toBase64 };
})();
