'use strict';
const STATUS = { draft: 'Draft', published: 'Published', out_of_stock: 'Stok habis' };
const AKSI = { login: 'Masuk', logout: 'Keluar', login_gagal: 'Gagal masuk', ganti_sandi: 'Ganti password', reset_sandi: 'Reset password', unggah: 'Unggah foto', ubah_konfigurasi: 'Ubah konfigurasi',
  'product.save': 'Simpan produk', 'product.delete': 'Hapus produk', 'product.duplicate': 'Duplikat produk', 'article.save': 'Simpan artikel', 'article.delete': 'Hapus artikel',
  'gallery.save': 'Simpan foto galeri', 'gallery.addMany': 'Tambah foto galeri', 'gallery.delete': 'Hapus foto galeri', 'gallery.reorder': 'Ubah urutan galeri',
  'album.save': 'Ubah album', 'categories.save': 'Ubah kategori', 'content.save': 'Simpan konten website', 'orders.toggle': 'Ubah tombol pesan' };
const aksi = a => AKSI[a] || a;
const pill = s => h('span', { class: 'pill ' + s }, STATUS[s]);
const thumb = p => p ? h('img', { class: 'thumb', src: src(p), alt: '', loading: 'lazy' }) : h('span', { class: 'thumb' });
const empty = text => h('div', { class: 'empty' }, text);
function brand() {
  const name = h('span', null, 'AL SANDI FARM');
  const img = h('img', { src: '../assets/logo/logo.png', alt: 'Logo AL SANDI FARM' });
  img.addEventListener('error', () => img.remove());
  return h('div', { class: 'brand' }, img, name);
}

/* ---------- Login & sandi ---------- */
ASF.views.login = function (message) {
  const u = input('', { autocomplete: 'username', required: true, name: 'username' });
  const p = input('', { type: 'password', autocomplete: 'current-password', required: true, name: 'password' });
  const show = h('button', { type: 'button', class: 'btn sm', onclick: () => {
    p.type = p.type === 'password' ? 'text' : 'password'; show.textContent = p.type === 'password' ? 'Tampilkan sandi' : 'Sembunyikan sandi'; } }, 'Tampilkan sandi');
  const remember = h('input', { type: 'checkbox' });
  const err = h('p', { class: 'error', role: 'alert' }, message || '');
  const btn = h('button', { class: 'btn primary grow', type: 'submit' }, 'Masuk');
  const form = h('form', { onsubmit: async e => {
    e.preventDefault(); err.textContent = ''; btn.disabled = true; btn.replaceChildren(h('span', { class: 'spin' }), 'Memeriksa…');
    try {
      const r = await api('login', { username: u.value, password: p.value, remember: remember.checked });
      saveSession(r.token, remember.checked); ASF.user = r.user;
      await start();
    } catch (x) { err.textContent = x.message; btn.disabled = false; btn.textContent = 'Masuk'; }
  } },
    brand(), field('Username', u), field('Password', p), show,
    h('label', { class: 'check' }, remember, 'Ingat saya (7 hari)'), err, h('div', { class: 'row' }, btn),
    h('p', null, h('button', { type: 'button', class: 'btn sm', onclick: () => modal('Lupa password',
      h('p', null, 'Demi keamanan, reset password hanya dilakukan oleh developer. Hubungi developer Anda; Anda akan menerima password sementara dan diminta menggantinya saat masuk.')) }, 'Lupa password?')));
  $('#app').replaceChildren(h('div', { class: 'login' }, form));
};
function passwordForm(done) {
  const c = input('', { type: 'password', autocomplete: 'current-password', name: 'current' });
  const n = input('', { type: 'password', autocomplete: 'new-password', name: 'next' });
  const r = input('', { type: 'password', autocomplete: 'new-password', name: 'repeat' });
  const btn = h('button', { class: 'btn primary', type: 'submit' }, 'Simpan password');
  return h('form', { onsubmit: e => {
    e.preventDefault();
    if (n.value !== r.value) return toast('Ulangan password tidak sama.', 'err');
    act(btn, () => api('password.change', { current: c.value, next: n.value })).then(ok => { if (ok) done(); });
  } }, field('Password saat ini', c), field('Password baru (min. 10, huruf dan angka)', n), field('Ulangi password baru', r), btn);
}

/* ---------- Kerangka ---------- */
const MENU = [['dashboard', 'Dashboard'], ['produk', 'Produk'], ['pesanan', 'Pesanan'], ['artikel', 'Artikel'], ['galeri', 'Galeri'], ['konten', 'Konten Website'], ['seo', 'SEO'], ['akun', 'Pengaturan Akun']];
async function start() {
  if (!ASF.token) return ASF.views.login();
  $('#app').replaceChildren(h('div', { class: 'main' }, h('div', { class: 'skel' }), h('div', { class: 'skel' }), h('div', { class: 'skel' })));
  try {
    ASF.user = ASF.user || await api('me');
    if (ASF.user.mustChangePassword) {
      $('#app').replaceChildren(h('div', { class: 'login' }, h('div', { class: 'card' }, h('h2', null, 'Ganti password awal'),
        passwordForm(() => { clearSession(); ASF.views.login('Password diganti. Silakan masuk dengan password baru.'); }))));
      return;
    }
    ASF.data = await api('bootstrap');
  } catch (e) {
    if (ASF.token) $('#app').replaceChildren(h('div', { class: 'main' }, h('div', { class: 'card error' }, e.message), h('button', { class: 'btn', onclick: start }, 'Coba lagi'),
      ' ', h('button', { class: 'btn', onclick: logout }, 'Keluar')));
    return;
  }
  shell();
}
async function reload() { try { ASF.data = await api('bootstrap'); shell(); } catch (e) { toast(e.message, 'err'); } }
async function logout() { try { await api('logout'); } catch (e) {} clearSession(); ASF.views.login(); }
function notices() {
  const d = ASF.data, out = [];
  if (d.sync.pending) out.push('Ada perubahan yang belum tayang di website.');
  if (d.maintenance) out.push('Mode perawatan aktif.');
  if (!d.content.published.contact.whatsapp) out.push('Nomor WhatsApp belum diisi (Konten Website → Kontak).');
  const habis = d.products.items.filter(p => p.status === 'out_of_stock').length;
  if (habis) out.push(habis + ' produk stok habis.');
  const draft = d.products.items.concat(d.articles.items).filter(x => x.status === 'draft').length;
  if (draft) out.push(draft + ' konten masih draft.');
  return out;
}
function shell() {
  if (!ASF.data) return;
  const menu = ASF.user.role === 'developer' ? MENU.concat([['developer', 'Developer']]) : MENU;
  const route = (menu.find(m => '#' + m[0] === location.hash) || menu[0]);
  const side = h('nav', { class: 'side' }, brand(), menu.map(m => h('a', { href: '#' + m[0], class: m === route ? 'on' : '' }, m[1])),
    h('button', { onclick: logout }, 'Logout'));
  const n = notices();
  const bell = h('button', { class: 'btn sm bell', onclick: () => {
    const open = $('.drop'); if (open) return open.remove();
    document.body.append(h('div', { class: 'drop' }, h('h2', null, 'Notifikasi'), n.length ? n.map(t => h('p', null, t)) : h('p', { class: 'muted' }, 'Tidak ada notifikasi.')));
  } }, 'Notifikasi', n.length ? h('span', { class: 'badge-n' }, n.length) : null);
  const main = h('main', { class: 'main' }, h('h1', null, route[1]));
  const old = $('.drop'); if (old) old.remove();
  $('#app').replaceChildren(h('div', { class: 'shell' }, side, h('div', null,
    h('header', { class: 'head' }, h('div', { class: 'row' }, h('button', { id: 'burger', class: 'btn sm', onclick: () => side.classList.toggle('open') }, 'Menu'),
      h('span', { class: 'muted' }, 'CMS / ' + route[1])), h('div', { class: 'row' }, bell, h('span', { class: 'pill' }, ASF.user.username))),
    main)));
  ASF.views[route[0]](main);
}
window.addEventListener('hashchange', () => { $('#modals').replaceChildren(); shell(); });

/* ---------- Dashboard ---------- */
ASF.views.dashboard = main => {
  const d = ASF.data, P = d.products.items, A = d.articles.items, G = d.gallery.items;
  const stamps = P.concat(A, G).map(x => x.updatedAt).concat(d.content.updatedAt).filter(Boolean).sort();
  const stat = (n, l) => h('div', { class: 'card stat' }, h('b', null, n), h('span', null, l));
  const box = (title, rows, none) => h('div', { class: 'card' }, h('h2', null, title), rows.length ? rows : empty(none));
  const line = (a, b) => h('div', { class: 'row' }, h('span', { class: 'grow' }, a), h('span', { class: 'muted' }, b));
  const latest = list => list.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);
  const sync = h('button', { class: 'btn', onclick: () => act(sync, () => api('publish'), 'Website tersinkron').then(reload) }, 'Sinkronkan');
  main.append(
    h('div', { class: 'grid' }, stat(P.length, 'Total produk'), stat(P.filter(p => p.status === 'published').length, 'Produk aktif'),
      stat(P.filter(p => p.status === 'out_of_stock').length, 'Produk habis'), stat(A.length, 'Total artikel'), stat(G.length, 'Total galeri')),
    h('p', { class: 'muted' }, 'Konten terakhir diperbarui: ' + fmtDate(stamps.pop())),
    h('div', { class: 'card' }, h('div', { class: 'row' }, h('div', { class: 'grow' },
      h('h2', null, 'Status sinkronisasi'), h('div', null, d.sync.pending ? 'Ada perubahan yang belum tayang' : 'Website tersinkron'),
      h('div', { class: 'muted' }, 'API: terhubung · Publikasi terakhir: ' + fmtDate(d.sync.lastPublish))), sync)),
    h('div', { class: 'grid two' },
      box('Aktivitas terbaru', d.activity.slice(0, 8).map(a => line(aksi(a.action) + (a.detail ? ': ' + a.detail.split('/').pop() : ''), fmtDate(a.at))), 'Belum ada aktivitas.'),
      box('Riwayat unggahan', d.activity.filter(a => a.action === 'unggah').slice(0, 6).map(a => line(a.detail.split('/').pop(), fmtDate(a.at))), 'Belum ada unggahan.'),
      box('Produk terbaru', latest(P).map(p => line(p.name, STATUS[p.status])), 'Belum ada produk.'),
      box('Artikel terbaru', latest(A).map(a => line(a.title, STATUS[a.status])), 'Belum ada artikel.')));
};

/* ---------- Tabel bersama produk & artikel ---------- */
function listView(main, { items, categories, statuses, name, columns, onNew, extra }) {
  const q = input('', { placeholder: 'Cari ' + name + '…', type: 'search', class: 'grow' });
  const cat = select([['', 'Semua kategori'], ...categories.map(c => [c, c])]);
  const st = select([['', 'Semua status'], ...statuses.map(s => [s, STATUS[s]])]);
  const host = h('div'); let page = 1;
  const draw = () => {
    const found = items.filter(x => (x.name || x.title).toLowerCase().includes(q.value.toLowerCase()) && (!cat.value || x.category === cat.value) && (!st.value || x.status === st.value));
    const pages = Math.max(1, Math.ceil(found.length / 10)); page = Math.min(page, pages);
    host.replaceChildren(found.length ? h('div', { class: 'tablewrap' }, h('table', null,
      h('thead', null, h('tr', null, columns.map(c => h('th', null, c[0])))),
      h('tbody', null, found.slice((page - 1) * 10, page * 10).map(x => h('tr', null, columns.map(c => h('td', null, c[1](x)))))))) : empty('Belum ada data.'),
      pages > 1 ? h('div', { class: 'row end' }, h('button', { class: 'btn sm', disabled: page === 1, onclick: () => { page--; draw(); } }, '‹'),
        `${page} / ${pages}`, h('button', { class: 'btn sm', disabled: page === pages, onclick: () => { page++; draw(); } }, '›')) : '');
  };
  [q, cat, st].forEach(e => e.addEventListener('input', () => { page = 1; draw(); }));
  main.append(h('div', { class: 'card' }, h('div', { class: 'row' }, q, h('div', null, cat), h('div', null, st), extra,
    h('button', { class: 'btn primary', onclick: onNew }, 'Tambah ' + name)), host));
  draw();
}
function categoryManager(type) {
  const cats = ASF.data.settings.categories[type];
  const add = input('', { placeholder: 'Kategori baru' });
  const save = (btn, payload) => act(btn, () => api('categories.save', Object.assign({ type }, payload)), 'Kategori disimpan').then(ok => { if (ok) { m.close(); reload(); } });
  const addBtn = h('button', { class: 'btn primary', onclick: () => add.value.trim() && save(addBtn, { list: cats.concat(add.value.trim()) }) }, 'Tambah');
  const m = modal('Kelola kategori', h('div', null, cats.map(c => {
    const i = input(c);
    const ren = h('button', { class: 'btn sm', onclick: () => i.value.trim() && i.value !== c && save(ren, { list: cats.map(x => x === c ? i.value.trim() : x), renameFrom: c, renameTo: i.value.trim() }) }, 'Ubah nama');
    const del = h('button', { class: 'btn sm danger', onclick: () => save(del, { list: cats.filter(x => x !== c) }) }, 'Hapus');
    return h('div', { class: 'row' }, h('div', { class: 'grow' }, i), ren, del);
  }), h('div', { class: 'row' }, h('div', { class: 'grow' }, add), addBtn)));
}
/** Pemilih gambar untuk form: pratinjau + panel unggah + hapus pilihan. */
function imageField(label, folder, value, multiple, nameFor) {
  let list = [].concat(value || []).filter(Boolean);
  const picked = h('div', { class: 'picked' });
  const draw = () => picked.replaceChildren(...list.map(p => h('span', null, thumb(p), h('button', { type: 'button', class: 'btn sm', onclick: () => { list = list.filter(x => x !== p); draw(); } }, 'Lepas'))));
  draw();
  const el = h('div', null, h('b', null, label), picked, uploader({ folder, multiple, nameFor, onUploaded: done => {
    list = multiple ? list.concat(done.map(d => d.path).filter(p => !list.includes(p))) : [done[0].path]; draw(); } }));
  return { el, get: () => multiple ? list : (list[0] || '') };
}
function seoFields(seo) {
  seo = seo || {};
  const f = { title: input(seo.title, { maxlength: 70 }), description: area(seo.description, { maxlength: 170 }), keyword: input(seo.keyword, { list: 'kw' }),
    canonical: input(seo.canonical, { placeholder: 'Kosongkan untuk otomatis' }), ogTitle: input(seo.ogTitle), ogDescription: area(seo.ogDescription),
    robots: select([['index', 'Tampilkan di mesin pencari'], ['noindex', 'Sembunyikan (noindex)']], seo.robots || 'index') };
  const og = imageField('Gambar Open Graph (opsional)', 'banners', seo.ogImage);
  const keywords = ['Peternakan ayam Toili', 'Peternakan ayam Banggai', 'Supplier ayam Banggai', 'Jual ayam potong Toili', 'Supplier telur ayam Sulawesi Tengah', 'Distributor daging ayam segar', 'Peternakan ayam Sulawesi Tengah'];
  const el = h('details', null, h('summary', null, 'Pengaturan SEO'), h('datalist', { id: 'kw' }, keywords.map(k => h('option', { value: k }))),
    field('Meta title (maks. 70)', f.title), field('Meta description (maks. 170)', f.description), field('Focus keyword', f.keyword),
    field('Canonical URL', f.canonical), field('Open Graph title', f.ogTitle), field('Open Graph description', f.ogDescription), og.el, field('Robots', f.robots));
  return { el, set: v => Object.entries(v).forEach(([k, x]) => { f[k].value = x; }), get: () => Object.assign(Object.fromEntries(Object.entries(f).map(([k, e]) => [k, e.value])), { ogImage: og.get() }) };
}
function saveButton(action, payload, m) {
  const b = h('button', { class: 'btn primary', onclick: () => act(b, () => api(action, payload()), 'Tersimpan').then(ok => { if (ok) { m().close(); reload(); } }) }, 'Simpan');
  return b;
}
const removeBtn = (action, x, what) => h('button', { class: 'btn sm danger', onclick: () => confirmBox(`Hapus ${what} "${x.name || x.title || 'foto ini'}"?`,
  async b => { const ok = await act(b, () => api(action, { id: x.id }), 'Dihapus'); if (ok) reload(); return !!ok; }) }, 'Hapus');

/* ---------- Produk ---------- */
function productForm(p) {
  p = p || { status: 'draft', unit: 'ekor', price: '', stock: '', gallery: [] };
  const f = { name: input(p.name, { maxlength: 120, name: 'name' }), slug: input(p.slug, { placeholder: 'Otomatis dari nama' }),
    category: select(ASF.data.settings.categories.products, p.category), shortDescription: area(p.shortDescription, { maxlength: 240 }),
    description: area(p.description), price: input(p.price, { type: 'number', min: 0, name: 'price' }), unit: input(p.unit), stock: input(p.stock, { type: 'number', min: 0, name: 'stock' }),
    status: select(Object.entries(STATUS), p.status, { name: 'status' }), altText: input(p.altText) };
  const featured = h('input', { type: 'checkbox', checked: !!p.featured });
  const image = imageField('Foto utama', 'products', p.image, false, () => f.name.value);
  const gallery = imageField('Galeri foto produk', 'products', p.gallery, true, () => f.name.value);
  const seo = seoFields(p.seo);
  const payload = () => Object.assign({ id: p.id, updatedAt: p.updatedAt, featured: featured.checked, image: image.get(), gallery: gallery.get(), seo: seo.get() },
    Object.fromEntries(Object.entries(f).map(([k, e]) => [k, e.value])));
  const m = modal(p.id ? 'Edit produk' : 'Tambah produk', h('div', null,
    field('Nama produk', f.name), field('Slug URL', f.slug), field('Kategori', f.category),
    h('div', { class: 'row' }, h('div', { class: 'grow' }, field('Harga (Rp)', f.price)), h('div', { class: 'grow' }, field('Satuan', f.unit)), h('div', { class: 'grow' }, field('Stok', f.stock))),
    field('Deskripsi singkat', f.shortDescription), field('Deskripsi lengkap', f.description), image.el, gallery.el, field('Alt text foto', f.altText),
    field('Status', f.status), h('label', { class: 'check' }, featured, 'Produk unggulan'), seo.el,
    p.id ? h('p', { class: 'muted' }, `ID ${p.id} · dibuat ${fmtDate(p.createdAt)} · diperbarui ${fmtDate(p.updatedAt)}`) : null),
    [saveButton('product.save', payload, () => m)]);
}
ASF.views.produk = main => listView(main, {
  items: ASF.data.products.items, categories: ASF.data.settings.categories.products, statuses: Object.keys(STATUS), name: 'produk', onNew: () => productForm(),
  extra: h('button', { class: 'btn', onclick: () => categoryManager('products') }, 'Kategori'),
  columns: [['Foto', p => thumb(p.image)], ['Nama', p => [p.name, p.featured ? ' ★' : '', h('div', { class: 'muted' }, p.category)]],
    ['Harga', p => rupiah(p.price) + ' / ' + p.unit], ['Stok', p => p.stock], ['Status', p => pill(p.status)],
    ['Aksi', p => h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => productForm(p) }, 'Edit'),
      h('button', { class: 'btn sm', onclick: e => act(e.target, () => api('product.duplicate', { id: p.id }), 'Diduplikasi sebagai draft').then(ok => ok && reload()) }, 'Duplikat'),
      removeBtn('product.delete', p, 'produk'))]]
});

/* ---------- Artikel ---------- */
function publishButton(payload, done, cls) {
  const b = h('button', { type: 'button', class: cls || 'btn primary', onclick: () => act(b, () => api('article.save', Object.assign(payload(), { status: 'published' })),
    'Artikel diterbitkan. Tunggu beberapa menit sampai tampil di website.').then(ok => { if (ok) { done(); reload(); } }) }, 'Publish');
  return b;
}
function cleanHtml(html) { // lapisan kedua; sanitasi utama ada di server
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const ok = ['P', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'H2', 'H3', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'A', 'DIV'];
  doc.body.querySelectorAll('script,style,iframe,object').forEach(e => e.remove());
  Array.from(doc.body.querySelectorAll('*')).forEach(e => {
    if (!ok.includes(e.tagName)) return e.replaceWith(...e.childNodes);
    for (const a of Array.from(e.attributes)) if (!(e.tagName === 'A' && a.name === 'href' && /^(https?:|mailto:|tel:|\/|#)/i.test(a.value))) e.removeAttribute(a.name);
  });
  return Array.from(doc.body.childNodes);
}
function articleForm(a) {
  a = a || { status: 'draft', tags: [], publishDate: new Date().toLocaleDateString('en-CA') };
  const f = { title: input(a.title, { maxlength: 160, name: 'title' }), slug: input(a.slug, { placeholder: 'Otomatis dari judul' }),
    category: select(ASF.data.settings.categories.articles, a.category), status: select([['draft', 'Draft'], ['published', 'Published']], a.status, { name: 'status' }),
    publishDate: input(a.publishDate, { type: 'date' }), altText: input(a.altText) };
  const tags = input((a.tags || []).join(', '));
  const editor = h('div', { class: 'editor', contenteditable: 'true', role: 'textbox', 'aria-label': 'Isi artikel' });
  editor.append(...cleanHtml(a.content || ''));
  editor.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
  const cmd = (label, c, v) => h('button', { type: 'button', class: 'btn sm', onmousedown: e => e.preventDefault(), onclick: () => { editor.focus(); document.execCommand(c, false, typeof v === 'function' ? v() : v); } }, label);
  const bar = h('div', { class: 'row' }, cmd('Tebal', 'bold'), cmd('Miring', 'italic'), cmd('Judul', 'formatBlock', 'h2'), cmd('Sub judul', 'formatBlock', 'h3'),
    cmd('Paragraf', 'formatBlock', 'p'), cmd('• Daftar', 'insertUnorderedList'), cmd('1. Daftar', 'insertOrderedList'), cmd('Kutipan', 'formatBlock', 'blockquote'),
    h('button', { type: 'button', class: 'btn sm', onmousedown: e => e.preventDefault(), onclick: () => { const u = prompt('Alamat tautan (https://…)'); if (u && /^https?:\/\//i.test(u)) document.execCommand('createLink', false, u); } }, 'Tautan'));
  const image = imageField('Gambar utama', 'articles', a.image, false, () => f.title.value);
  const seo = seoFields(a.seo);
  const payload = () => Object.assign({ id: a.id, updatedAt: a.updatedAt, content: editor.innerHTML, image: image.get(), seo: seo.get(),
    tags: tags.value.split(',').map(s => s.trim()).filter(Boolean) }, Object.fromEntries(Object.entries(f).map(([k, e]) => [k, e.value])));
  const preview = h('button', { class: 'btn', onclick: () => modal('Pratinjau: ' + f.title.value, h('div', null,
    image.get() ? h('img', { src: src(image.get()), alt: f.altText.value, style: 'max-width:100%' }) : null, h('div', null, cleanHtml(editor.innerHTML)))) }, 'Pratinjau');
  const ai = a.id ? null : aiBox(ASF.data.settings.categories.articles, r => {
    const cut = (s, n) => { s = s || ''; return s.length <= n ? s : s.slice(0, n + 1).replace(/\s+\S*$/, '').slice(0, n); };
    f.title.value = cut(r.JUDUL, 160);
    f.slug.value = (r.SLUG || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const cat = ASF.data.settings.categories.articles.find(c => c.toLowerCase() === (r.KATEGORI || '').toLowerCase());
    if (cat) f.category.value = cat; else toast('Kategori dari AI tidak ada di daftar. Pilih manual.', 'warn');
    tags.value = r.TAG || '';
    f.altText.value = r.ALT_GAMBAR || '';
    editor.replaceChildren(...cleanHtml(r.html));
    seo.set({ title: cut(r.META_TITLE || r.JUDUL, 70), description: cut(r.META_DESCRIPTION, 170), keyword: r.KATA_KUNCI || '' });
    toast('Form terisi. Periksa isinya, tambahkan gambar, lalu Simpan.');
  });
  const m = modal(a.id ? 'Edit artikel' : 'Tulis artikel', h('div', null, ai, field('Judul', f.title), field('Slug URL', f.slug), field('Kategori', f.category),
    field('Tag (pisahkan dengan koma)', tags), h('b', null, 'Isi artikel'), bar, editor, image.el, field('Alt text gambar', f.altText),
    field('Tanggal publikasi', f.publishDate), field('Status', f.status), seo.el), [preview, saveButton('article.save', payload, () => m), publishButton(payload, () => m.close())]);
}
ASF.views.artikel = main => listView(main, {
  items: ASF.data.articles.items, categories: ASF.data.settings.categories.articles, statuses: ['draft', 'published'], name: 'artikel', onNew: () => articleForm(),
  extra: h('button', { class: 'btn', onclick: () => categoryManager('articles') }, 'Kategori'),
  columns: [['Gambar', a => thumb(a.image)], ['Judul', a => [a.title, h('div', { class: 'muted' }, a.category)]], ['Tanggal', a => a.publishDate], ['Status', a => pill(a.status)],
    ['Aksi', a => h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => articleForm(a) }, 'Edit'),
      a.status === 'draft' ? publishButton(() => Object.fromEntries(['id', 'updatedAt', 'title', 'slug', 'category', 'tags', 'content', 'image', 'altText', 'publishDate', 'seo'].map(k => [k, a[k]])), () => {}, 'btn sm primary') : null,
      removeBtn('article.delete', a, 'artikel'))]]
});

/* ---------- Galeri & pustaka gambar ---------- */
function galleryForm(g) {
  const albums = ASF.data.gallery.albums;
  const f = { title: input(g.title), description: area(g.description), category: select(ASF.data.settings.categories.gallery, g.category),
    albumId: select([['', 'Tanpa album'], ...albums.map(a => [a.id, a.title])], g.albumId || ''), altText: input(g.altText),
    status: select([['published', 'Published'], ['draft', 'Draft']], g.status) };
  const featured = h('input', { type: 'checkbox', checked: !!g.featured });
  const image = imageField('Foto (unggah untuk mengganti)', 'gallery', g.image);
  const m = modal('Edit foto', h('div', null, image.el, field('Judul', f.title), field('Deskripsi', f.description), field('Kategori', f.category), field('Album', f.albumId),
    field('Alt text', f.altText), field('Status', f.status), h('label', { class: 'check' }, featured, 'Galeri unggulan')),
    [saveButton('gallery.save', () => Object.assign({ id: g.id, updatedAt: g.updatedAt, image: image.get(), featured: featured.checked },
      Object.fromEntries(Object.entries(f).map(([k, e]) => [k, e.value]))), () => m)]);
}
function albumManager() {
  const run = (btn, payload) => act(btn, () => api('album.save', payload), 'Album disimpan').then(ok => { if (ok) { m.close(); reload(); } });
  const add = input('', { placeholder: 'Nama album baru' });
  const addBtn = h('button', { class: 'btn primary', onclick: () => run(addBtn, { title: add.value }) }, 'Tambah');
  const m = modal('Kelola album', h('div', null, ASF.data.gallery.albums.map(a => {
    const i = input(a.title);
    return h('div', { class: 'row' }, h('div', { class: 'grow' }, i), h('button', { class: 'btn sm', onclick: e => run(e.target, { id: a.id, title: i.value }) }, 'Simpan'),
      h('button', { class: 'btn sm danger', onclick: e => run(e.target, { id: a.id, remove: true }) }, 'Hapus'));
  }), h('div', { class: 'row' }, h('div', { class: 'grow' }, add), addBtn)));
}
async function mediaLibrary(host) {
  host.replaceChildren(h('div', { class: 'skel' }));
  let images;
  try { images = await api('image.list'); } catch (e) { return host.replaceChildren(h('div', { class: 'card error' }, e.message)); }
  const run = (b, action, payload, msg) => act(b, () => api(action, payload), msg).then(ok => { if (ok) mediaLibrary(host); return !!ok; });
  host.replaceChildren(images.length ? h('div', { class: 'gal' }, images.map(i => h('figure', null, h('img', { src: src(i.path), alt: '', loading: 'lazy' }),
    h('div', { class: 'muted' }, `${i.path.replace('images/', '')} · ${kb(i.size)}`),
    h('div', { class: 'row' },
      h('button', { class: 'btn sm', onclick: e => { const n = prompt('Nama file baru (tanpa ekstensi)'); if (n) run(e.target, 'image.rename', { path: i.path, newName: n }, 'Nama diganti').then(reload); } }, 'Rename'),
      h('button', { class: 'btn sm', onclick: () => modal('Ganti gambar', uploader({ folder: i.folder, replacePath: i.path, onUploaded: () => mediaLibrary(host) })) }, 'Replace'),
      h('button', { class: 'btn sm', onclick: () => navigator.clipboard.writeText(ASF.data.siteUrl + '/' + i.path).then(() => toast('URL disalin')) }, 'Salin URL'),
      h('button', { class: 'btn sm danger', onclick: () => confirmBox('Hapus file ' + i.path + '?', b => run(b, 'image.delete', { path: i.path }, 'Dihapus')) }, 'Hapus'))))) : empty('Belum ada gambar.'));
}
ASF.views.galeri = main => {
  const d = ASF.data.gallery, host = h('div'), tabs = h('div', { class: 'tabs' });
  const cats = ASF.data.settings.categories.gallery;
  function photos() {
    const cat = select(cats, cats[0]);
    const up = uploader({ folder: 'gallery', multiple: true, onUploaded: async done => {
      const ok = await act(null, () => api('gallery.addMany', { items: done.map(x => ({ image: x.path, title: x.name.replace(/[-_]+/g, ' '), category: cat.value })) }), 'Foto masuk galeri');
      if (ok) reload(); } });
    const filter = select([['', 'Semua kategori'], ...cats.map(c => [c, c])]);
    const grid = h('div', { class: 'gal' }); let dragging = null;
    const draw = () => grid.replaceChildren(...d.items.filter(g => !filter.value || g.category === filter.value).map(g => {
      const fig = h('figure', { draggable: filter.value ? 'false' : 'true', 'data-id': g.id },
        h('img', { src: src(g.image), alt: g.altText || g.title, draggable: 'false', onclick: () => modal(g.title || 'Foto', h('img', { src: src(g.image), alt: '', style: 'max-width:100%' })) }),
        h('div', null, g.title || 'Tanpa judul', g.featured ? ' ★' : ''), h('div', { class: 'muted' }, g.category), pill(g.status),
        h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => galleryForm(g) }, 'Edit'), removeBtn('gallery.delete', g, 'foto')));
      fig.addEventListener('dragstart', e => { dragging = fig; e.dataTransfer.setData('text/plain', g.id); });
      fig.addEventListener('dragover', e => e.preventDefault());
      fig.addEventListener('drop', e => {
        e.preventDefault(); if (!dragging || dragging === fig) return;
        const ids = d.items.map(x => x.id), from = ids.indexOf(dragging.dataset.id), to = ids.indexOf(g.id);
        d.items.splice(to, 0, d.items.splice(from, 1)[0]); draw();
        act(null, () => api('gallery.reorder', { ids: d.items.map(x => x.id) }), 'Urutan disimpan');
      });
      return fig;
    }));
    filter.addEventListener('change', draw); draw();
    host.replaceChildren(h('div', { class: 'card' }, h('h2', null, 'Unggah banyak foto'), field('Kategori untuk unggahan ini', cat), up),
      h('div', { class: 'row' }, h('div', null, filter), h('button', { class: 'btn', onclick: albumManager }, 'Album'), h('button', { class: 'btn', onclick: () => categoryManager('gallery') }, 'Kategori'),
        h('span', { class: 'muted' }, 'Seret foto untuk mengubah urutan.')), d.items.length ? grid : empty('Galeri masih kosong.'));
  }
  const tab = (label, fn) => h('button', { class: 'btn', onclick: e => { tabs.querySelectorAll('button').forEach(b => b.classList.remove('on')); e.target.classList.add('on'); fn(); } }, label);
  tabs.append(tab('Foto galeri', photos), tab('Semua gambar', () => mediaLibrary(host)));
  tabs.firstChild.classList.add('on');
  main.append(tabs, host); photos();
};

/* ---------- Konten website ---------- */
const CONTENT = {
  homepage: ['Homepage', { heroTitle: 'Judul utama', heroSubtitle: 'Subjudul', heroImage: 'Gambar utama', ctaText: 'Teks tombol', ctaLink: 'Tautan tombol (https://… atau #produk)', highlightTitle: 'Judul sorotan', highlightText: 'Isi sorotan' }],
  about: ['Tentang', { profile: 'Profil perusahaan', history: 'Sejarah', vision: 'Visi', mission: 'Misi', leader: 'Pimpinan', photo: 'Foto perusahaan' }],
  farm: ['Peternakan', { profile: 'Profil peternakan', facilities: 'Fasilitas', process: 'Proses produksi', quality: 'Standar kualitas', documentation: 'Dokumentasi' }],
  contact: ['Kontak', { whatsapp: 'Nomor WhatsApp (08… atau 62…)', email: 'Email', address: 'Alamat', mapsUrl: 'URL Google Maps', facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', hours: 'Jam operasional' }],
  footer: ['Footer', { description: 'Deskripsi usaha', contact: 'Kontak', navigation: 'Navigasi (pisahkan koma)', copyright: 'Copyright' }]
};
function contentSave(btn, draft, publish) {
  return act(btn, () => api('content.save', { draft, updatedAt: ASF.data.content.updatedAt, publish }), publish ? 'Dipublikasikan' : 'Draf disimpan').then(ok => { if (ok) reload(); });
}
ASF.views.konten = main => {
  const draft = JSON.parse(JSON.stringify(ASF.data.content.draft));
  const host = h('div', { class: 'card' }), tabs = h('div', { class: 'tabs' }), getters = {};
  const panes = {};
  for (const [key, [label, fields]] of Object.entries(CONTENT)) {
    const pane = h('div'); getters[key] = {};
    for (const [k, text] of Object.entries(fields)) {
      if (k === 'heroImage' || k === 'photo') {
        const img = imageField(text, 'banners', draft[key][k]); pane.append(img.el); getters[key][k] = img.get;
      } else {
        const long = /profile|history|vision|mission|facilities|process|quality|documentation|description|highlightText|address|heroSubtitle|hours/.test(k);
        const el = long ? area(draft[key][k]) : input(draft[key][k], { name: k }); pane.append(field(text, el)); getters[key][k] = () => el.value;
      }
    }
    panes[key] = pane;
    tabs.append(h('button', { class: 'btn', onclick: e => { tabs.querySelectorAll('button').forEach(b => b.classList.remove('on')); e.target.classList.add('on'); host.replaceChildren(pane); } }, label));
  }
  tabs.firstChild.classList.add('on'); host.append(panes.homepage);
  const collect = () => { for (const s in getters) for (const k in getters[s]) draft[s][k] = getters[s][k](); return draft; };
  const preview = () => { try { localStorage.setItem('asf_preview', JSON.stringify(collect())); } catch (e) { return toast('Browser memblokir penyimpanan pratinjau.', 'err'); } window.open('../index.html?preview=1', '_blank', 'noopener'); };
  main.append(tabs, host, h('div', { class: 'row end' }, h('button', { class: 'btn', onclick: preview }, 'Pratinjau'),
    h('button', { class: 'btn', onclick: e => contentSave(e.target, collect(), false) }, 'Simpan draf'),
    h('button', { class: 'btn primary', onclick: e => contentSave(e.target, collect(), true) }, 'Publikasikan')));
};

/* ---------- SEO, Pesanan, Akun ---------- */
ASF.views.seo = main => {
  const draft = JSON.parse(JSON.stringify(ASF.data.content.published));
  const seo = seoFields(draft.seo); seo.el.open = true;
  const save = h('button', { class: 'btn primary', onclick: () => {
    const full = JSON.parse(JSON.stringify(ASF.data.content.draft)); full.seo = seo.get();
    draft.seo = seo.get();
    // Publikasikan hanya SEO bila masih ada draf konten lain yang belum siap tayang.
    const sama = JSON.stringify(Object.assign({}, ASF.data.content.draft, { seo: 0 })) === JSON.stringify(Object.assign({}, ASF.data.content.published, { seo: 0 }));
    if (!sama) return confirmBox('Ada draf konten website yang belum tayang. Menyimpan SEO akan ikut menayangkannya. Lanjutkan?', async b => { await contentSave(b, full, true); }, 'Lanjutkan');
    contentSave(save, draft, true);
  } }, 'Simpan SEO beranda');
  const row = (x, label, open) => h('div', { class: 'row' }, h('span', { class: 'grow' }, label, h('div', { class: 'muted' }, x.seo && x.seo.description ? 'SEO terisi' : 'Meta description belum diisi')), h('button', { class: 'btn sm', onclick: () => open(x) }, 'Edit'));
  main.append(h('div', { class: 'card' }, h('h2', null, 'Beranda'), seo.el, save),
    h('div', { class: 'card' }, h('h2', null, 'Produk & artikel'), ASF.data.products.items.map(p => row(p, p.name, productForm)), ASF.data.articles.items.map(a => row(a, a.title, articleForm)),
      ASF.data.products.items.length + ASF.data.articles.items.length ? null : empty('Belum ada halaman.')));
};
ASF.views.pesanan = main => {
  const on = ASF.data.settings.ordersEnabled;
  const msg = area(ASF.data.content.draft.contact.orderMessage, { name: 'orderMessage' });
  const toggle = h('button', { class: 'btn', onclick: () => act(toggle, () => api('orders.toggle', { enabled: !on }), 'Disimpan').then(ok => ok && reload()) }, on ? 'Matikan tombol pesan' : 'Aktifkan tombol pesan');
  const save = h('button', { class: 'btn primary', onclick: () => {
    const c = ASF.data.content, draft = JSON.parse(JSON.stringify(c.draft)), pub = JSON.parse(JSON.stringify(c.published));
    const same = JSON.stringify(c.draft) === JSON.stringify(c.published);
    draft.contact.orderMessage = pub.contact.orderMessage = msg.value;
    contentSave(save, same ? pub : draft, same);
  } }, 'Simpan pesan');
  main.append(h('div', { class: 'card' }, h('h2', null, 'Pemesanan via WhatsApp: ' + (on ? 'aktif' : 'nonaktif')),
    h('p', null, 'Pesanan dikirim pelanggan langsung ke WhatsApp AL SANDI FARM. CMS tidak menyimpan data pelanggan, sehingga tidak ada riwayat atau total pesanan di sini.'), toggle),
    h('div', { class: 'card' }, field('Format pesan ({produk}, {jumlah}, {satuan})', msg), save,
      h('p', { class: 'muted' }, 'Jika ada draf konten lain, pesan disimpan sebagai draf dan tayang saat Anda menekan Publikasikan di Konten Website.')));
};
ASF.views.akun = main => main.append(h('div', { class: 'card' }, h('p', null, 'Masuk sebagai ', h('b', null, ASF.user.username)), passwordForm(() => { clearSession(); ASF.views.login('Password diganti. Silakan masuk kembali.'); })));

/* ---------- Developer (hak akses diperiksa di server) ---------- */
ASF.views.developer = async main => {
  const host = h('div', null, h('div', { class: 'skel' })); main.append(host);
  let s;
  try { s = await api('dev.status'); } catch (e) { return host.replaceChildren(h('div', { class: 'card error' }, e.message)); }
  const redraw = () => shell();
  const f = { owner: input(s.config.owner), publicRepo: input(s.config.publicRepo), privateRepo: input(s.config.privateRepo), branch: input(s.config.branch), siteUrl: input(s.config.siteUrl) };
  const token = input('', { type: 'password', autocomplete: 'off', placeholder: s.tokenConfigured ? 'Tersimpan. Isi hanya untuk mengganti.' : 'Belum diisi' });
  const maint = h('input', { type: 'checkbox', checked: s.config.maintenance });
  const save = h('button', { class: 'btn primary', onclick: () => act(save, () => api('dev.config', Object.assign(Object.fromEntries(Object.entries(f).filter(([, e]) => e.value).map(([k, e]) => [k, e.value])), { maintenance: maint.checked, token: token.value || undefined })), 'Konfigurasi disimpan').then(ok => ok && redraw()) }, 'Simpan konfigurasi');
  const backup = h('button', { class: 'btn primary', onclick: () => act(backup, () => api('dev.backup'), 'Backup dibuat').then(ok => ok && redraw()) }, 'Backup sekarang');
  const user = input('', { placeholder: 'username klien' });
  const reset = h('button', { class: 'btn', onclick: () => act(reset, () => api('dev.resetPassword', { username: user.value })).then(r => r && modal('Password sementara', h('div', null, h('p', null, 'Ditampilkan sekali saja. Kirim lewat jalur pribadi.'), h('p', null, h('code', null, r.temporaryPassword))))) }, 'Reset password klien');
  const repo = (l, r) => h('div', null, `${l}: ${r.ok ? 'terhubung' + (r.private ? ' (privat)' : ' (publik)') : 'GAGAL – ' + r.error}`);
  const rows = (list, fmt) => list.length ? list.slice(0, 15).map(x => h('div', { class: 'muted' }, fmt(x))) : empty('Kosong.');
  host.replaceChildren(
    h('div', { class: 'card' }, h('h2', null, 'Status sistem'), h('div', null, `CMS ${s.version} · Apps Script: aktif · Token: ${s.tokenConfigured ? 'tersimpan' : 'belum ada'}`),
      repo('Repo publik', s.repos.public), repo('Repo privat', s.repos.private), h('div', { class: 'muted' }, `Sinkron: ${fmtDate(s.lastSync)} · Publikasi: ${fmtDate(s.lastPublish)} · Backup: ${fmtDate(s.lastBackup)}`),
      s.repos.private.ok && !s.repos.private.private ? h('p', { class: 'error' }, 'PERINGATAN: repo data harus privat. Draf Anda dapat dibaca publik.') : null),
    h('div', { class: 'card' }, h('h2', null, 'Konfigurasi'), field('GitHub owner', f.owner), field('Repo publik (website)', f.publicRepo), field('Repo privat (data)', f.privateRepo), field('Branch', f.branch), field('URL website', f.siteUrl), field('Token GitHub', token), h('label', { class: 'check' }, maint, 'Mode perawatan (klien tidak bisa mengubah data)'), save),
    h('div', { class: 'card' }, h('h2', null, 'Backup & restore'), backup, s.backups.map(n => h('div', { class: 'row' }, h('span', { class: 'grow muted' }, n),
      h('button', { class: 'btn sm', onclick: () => confirmBox('Pulihkan semua konten dari ' + n + '? Keadaan sekarang dibackup dulu.', async b => { const ok = await act(b, () => api('dev.restore', { name: n }), 'Dipulihkan'); if (ok) reload(); return !!ok; }, 'Pulihkan') }, 'Restore')))),
    h('div', { class: 'card' }, h('h2', null, 'Akun klien'), h('div', { class: 'row' }, h('div', { class: 'grow' }, user), reset)),
    h('div', { class: 'card' }, h('h2', null, 'Error log'), rows(s.errors, x => `${fmtDate(x.at)} · ${x.where} · ${x.message}`)),
    h('div', { class: 'card' }, h('h2', null, 'Log aktivitas & login'), rows(s.activity, x => `${fmtDate(x.at)} · ${x.user} · ${x.action} ${x.detail}`)));
};

try { ASF.token = sessionStorage.getItem('asf_token') || localStorage.getItem('asf_token'); } catch (e) {}
start();
