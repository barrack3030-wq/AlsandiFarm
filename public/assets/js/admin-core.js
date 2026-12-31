/* Inti panel admin: DOM, API, sesi, modal, uploader. Semua teks dipasang sebagai text node (aman XSS). */
'use strict';
const ASF = { token: null, user: null, data: null, previews: {}, views: {}, cleanup: null };

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'value' || k === 'checked' || k === 'selected') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) if (c !== null && c !== undefined && c !== false) el.append(c.nodeType ? c : String(c));
  return el;
}
const $ = s => document.querySelector(s);
const fmtDate = s => s ? new Date(s).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : '–';
const rupiah = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const kb = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.round(n / 1024) + ' KB';
const src = path => ASF.previews[path] || '../' + path;

function toast(msg, kind) {
  const t = h('div', { class: 'toast ' + (kind || 'ok') }, msg);
  $('#toasts').append(t);
  setTimeout(() => t.remove(), kind === 'err' || kind === 'warn' ? 7000 : 3500);
}
async function api(action, payload) {
  let res;
  try {
    // Tanpa header khusus: tetap "simple request" sehingga Apps Script tidak perlu preflight CORS.
    res = await fetch(window.ASF_CONFIG.API_URL, { method: 'POST', body: JSON.stringify({
      action, payload: payload || {}, token: ASF.token, ts: Date.now(), nonce: crypto.randomUUID() }) });
    res = await res.json();
  } catch (e) { throw new Error('Tidak dapat menghubungi server. Periksa koneksi internet.'); }
  if (!res.ok) {
    if (res.error.code === 'UNAUTHORIZED') { clearSession(); ASF.views.login(res.error.message); }
    const err = new Error(res.error.message); err.code = res.error.code; throw err;
  }
  return res.data;
}
/** Jalankan aksi tulis dengan tombol loading + toast. */
async function act(button, fn, success) {
  if (button) { button.disabled = true; button.prepend(h('span', { class: 'spin' })); }
  try {
    const out = await fn();
    if (out && out.warning) toast(out.warning, 'warn'); else if (success) toast(success);
    return out || {};
  } catch (e) { toast(e.message, 'err'); return null; }
  finally { if (button) { button.disabled = false; const s = button.querySelector('.spin'); if (s) s.remove(); } }
}
function saveSession(token, remember) {
  ASF.token = token;
  try { clearStore(); (remember ? localStorage : sessionStorage).setItem('asf_token', token); } catch (e) {}
}
function clearStore() { localStorage.removeItem('asf_token'); sessionStorage.removeItem('asf_token'); }
function clearSession() { ASF.token = ASF.user = ASF.data = null; $('#modals').replaceChildren(); try { clearStore(); } catch (e) {} }

function modal(title, body, actions, opts) {
  const close = () => wrap.remove();
  const sheet = h('div', { class: 'sheet', role: 'dialog', 'aria-label': title },
    h('div', { class: 'row' }, h('h2', { class: 'grow' }, title), h('button', { class: 'btn sm', type: 'button', onclick: close }, 'Tutup')),
    body, h('div', { class: 'row end' }, actions || []));
  const wrap = h('div', { class: 'modal' }, sheet);
  $('#modals').append(wrap);
  return { close, el: wrap };
}
function confirmBox(message, onYes, label) {
  const yes = h('button', { class: 'btn danger', onclick: async () => { if (await onYes(yes) !== false) m.close(); } }, label || 'Ya, hapus');
  const m = modal('Konfirmasi', h('p', null, message), [yes]);
}
function field(label, el) { return h('label', null, label, el); }
function input(value, attrs) { return h('input', Object.assign({ value: value === undefined ? '' : value }, attrs)); }
function area(value, attrs) { return h('textarea', Object.assign({ value: value || '' }, attrs)); }
function select(options, value, attrs) {
  const el = h('select', attrs, options.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return h('option', { value: v }, t); }));
  if (value !== undefined) el.value = value;
  return el;
}

/** Panel unggah: drag & drop, pratinjau, kualitas, status per file. Satu file gagal tidak menghentikan lainnya. */
function uploader({ folder, multiple, nameFor, onUploaded, replacePath }) {
  const items = [], list = h('div');
  const q = h('input', { type: 'range', min: 50, max: 95, value: 80, 'aria-label': 'Kualitas kompresi' });
  const qLabel = h('span', { class: 'muted' }, 'Kualitas 80% (otomatis)');
  let auto = true;
  q.addEventListener('input', () => { auto = false; qLabel.textContent = 'Kualitas ' + q.value + '%'; });
  q.addEventListener('change', () => items.filter(i => i.state !== 'done').forEach(prepare));
  const pick = h('input', { type: 'file', accept: 'image/*', multiple, hidden: true, onchange: e => { add(e.target.files); e.target.value = ''; } });
  const zone = h('div', { class: 'dropzone', tabindex: 0, role: 'button',
    onclick: () => pick.click(), onkeydown: e => { if (e.key === 'Enter') pick.click(); },
    ondragover: e => { e.preventDefault(); zone.classList.add('over'); }, ondragleave: () => zone.classList.remove('over'),
    ondrop: e => { e.preventDefault(); zone.classList.remove('over'); add(e.dataTransfer.files); } },
    h('b', null, 'Seret foto ke sini'), h('div', { class: 'muted' }, 'atau klik untuk memilih file'));
  const go = h('button', { class: 'btn primary', type: 'button', onclick: upload }, 'Unggah');

  function add(files) {
    if (!multiple) items.splice(0).forEach(i => i.el.remove());
    for (const file of Array.from(files).slice(0, multiple ? 30 : 1)) {
      const it = { file, state: 'wait', img: h('img', { class: 'thumb', alt: '' }), info: h('div', { class: 'muted' }),
        bar: h('progress', { max: 100, value: 0 }) };
      it.el = h('div', { class: 'upitem' }, it.img, h('div', { class: 'grow' }, h('div', null, file.name), it.info, it.bar),
        h('button', { class: 'btn sm', type: 'button', onclick: () => { items.splice(items.indexOf(it), 1); it.el.remove(); } }, 'Hapus'));
      items.push(it); list.append(it.el); prepare(it);
    }
  }
  function prepare(it) {
    it.info.textContent = 'Mengompres…';
    const type = replacePath ? (replacePath.endsWith('.jpg') ? 'image/jpeg' : 'image/webp') : undefined;
    it.ready = Compressor.compress(it.file, { quality: q.value / 100, auto, type }).then(r => {
      it.result = r; it.state = 'ready'; it.img.src = URL.createObjectURL(r.blob);
      it.info.textContent = `Asli ${kb(r.original)} → ${kb(r.size)} · hemat ${r.saved}% · ${r.width}×${r.height} · ${r.blob.type.split('/')[1].toUpperCase()}`;
    }).catch(e => { it.state = 'bad'; it.info.textContent = 'Gagal: ' + e.message; });
  }
  async function upload() {
    go.disabled = true;
    const done = [];
    for (const it of items) {
      await it.ready;
      if (it.state === 'done' || it.state === 'bad') continue;
      try {
        it.bar.value = 25;
        const data = await Compressor.toBase64(it.result.blob);
        it.bar.value = 60;
        const base = it.file.name.replace(/\.[^.]+$/, '');
        const out = replacePath ? await api('image.replace', { path: replacePath, data })
          : await api('image.upload', { folder, data, name: (nameFor && nameFor()) || base });
        ASF.previews[out.path] = it.img.src;
        it.state = 'done'; it.bar.value = 100;
        it.info.textContent += out.duplicate ? ' · sudah ada, dipakai ulang' : ' · berhasil';
        done.push({ path: out.path, name: base });
      } catch (e) { it.bar.value = 0; it.state = 'failed'; it.info.textContent = 'Unggah gagal: ' + e.message; toast(it.file.name + ': ' + e.message, 'err'); }
    }
    go.disabled = false;
    if (done.length) { toast(done.length + ' foto terunggah'); if (onUploaded) await onUploaded(done); }
  }
  return h('div', { class: 'uploader' }, zone, pick, h('div', { class: 'row' }, q, qLabel, h('span', { class: 'grow' }), go), list);
}
