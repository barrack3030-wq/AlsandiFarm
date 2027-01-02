/* Artikel dari AI: salin prompt, tempel hasilnya, form terisi otomatis. */
'use strict';

const AI_FIELDS = ['JUDUL', 'SLUG', 'KATEGORI', 'TAG', 'META_TITLE', 'META_DESCRIPTION', 'KATA_KUNCI', 'ALT_GAMBAR'];

function aiPrompt(topic, categories) {
  return `Kamu penulis artikel SEO untuk AL SANDI FARM, peternakan di Toili, Kabupaten Banggai, Sulawesi Tengah.
Produk: Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC dan Bibit Ayam KUB, Pakan Ternak.

TOPIK ARTIKEL: ${topic || '[TULIS TOPIK DI SINI]'}

Aturan:
- Bahasa Indonesia yang jelas dan mudah dipahami, 600-900 kata.
- Jangan mengarang harga, stok, angka statistik, testimoni, atau sertifikasi.
- Judul menjadi H1, jadi isi artikel mulai dari subjudul "## " (H2), lalu "### " (H3) bila perlu.
- META_TITLE maksimal 60 karakter, META_DESCRIPTION 120-155 karakter.
- KATEGORI pilih tepat satu dari: ${categories.join(', ')}.

Berikan HANYA hasil di dalam SATU blok kode (code block), persis dengan format ini:

JUDUL: ...
SLUG: huruf-kecil-dengan-tanda-hubung
KATEGORI: ...
TAG: tag satu, tag dua, tag tiga
META_TITLE: ...
META_DESCRIPTION: ...
KATA_KUNCI: ...
ALT_GAMBAR: ...
===ISI===
Paragraf pembuka.

## Subjudul
Paragraf. Kata penting boleh **ditebalkan**.

### Subjudul kecil
- poin satu
- poin dua
===SELESAI===`;
}

/** Ubah teks hasil AI menjadi isian form. Melempar Error bila formatnya tidak dikenali. */
function aiParse(text) {
  const raw = String(text).replace(/\r/g, '').replace(/^\s*```.*$/gm, '');
  const [head, ...rest] = raw.split(/^[ \t*]*={2,}\s*ISI\s*={2,}[ \t*]*$/mi);
  if (!rest.length) throw new Error('Baris ===ISI=== tidak ditemukan. Salin seluruh hasil AI lewat tombol salin di blok kodenya.');
  const out = {};
  for (const line of head.split('\n')) {
    const m = /^[\s*#>-]*([A-Za-z_0-9 ]+?)[\s*]*:[\s*]*(.*?)[\s*]*$/.exec(line);
    if (!m) continue;
    const key = m[1].trim().toUpperCase().replace(/ +/g, '_');
    if (AI_FIELDS.includes(key)) out[key] = m[2];
  }
  if (!out.JUDUL) throw new Error('Baris JUDUL: tidak ditemukan.');
  out.html = aiHtml(rest.join('\n').split(/^[ \t*]*={2,}\s*SELESAI\s*={2,}/mi)[0]);
  if (!out.html) throw new Error('Isi artikel masih kosong.');
  return out;
}

function aiHtml(md) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const inline = s => esc(s)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  let html = '', para = [], list = '';
  const closePara = () => { if (para.length) html += `<p>${inline(para.join(' '))}</p>`; para = []; };
  const closeList = () => { if (list) html += `</${list}>`; list = ''; };
  for (const line of md.split('\n').map(l => l.trim())) {
    const head = /^(#{1,6})\s+(.*)$/.exec(line);
    const item = /^(?:([-*•])|\d+[.)])\s+(.*)$/.exec(line);
    if (head) {
      closePara(); closeList();
      const tag = head[1].length <= 2 ? 'h2' : 'h3';
      html += `<${tag}>${inline(head[2].replace(/\*\*/g, ''))}</${tag}>`;
    } else if (item) {
      closePara();
      const tag = item[1] ? 'ul' : 'ol';
      if (list !== tag) { closeList(); html += `<${tag}>`; list = tag; }
      html += `<li>${inline(item[2])}</li>`;
    } else if (!line || /^-{3,}$/.test(line)) {
      closePara(); closeList();
    } else {
      closeList(); para.push(line);
    }
  }
  closePara(); closeList();
  return html;
}

/** Kotak di atas form artikel. `apply` menerima hasil aiParse. */
function aiBox(categories, apply) {
  const topic = input('', { placeholder: 'Contoh: cara merawat DOC ayam KUB' });
  const paste = area('', { rows: 6, placeholder: 'Tempel seluruh hasil AI di sini…' });
  const copy = h('button', { type: 'button', class: 'btn sm', onclick: async () => {
    const prompt = aiPrompt(topic.value.trim(), categories);
    try { await navigator.clipboard.writeText(prompt); toast('Prompt disalin. Tempel di AI.'); }
    catch (e) { paste.value = prompt; paste.select(); toast('Salin manual teks di kotak bawah.', 'warn'); }
  } }, '1. Salin prompt');
  const fill = h('button', { type: 'button', class: 'btn sm primary', onclick: () => {
    try { apply(aiParse(paste.value)); } catch (e) { toast(e.message, 'err'); }
  } }, '2. Isi form otomatis');
  return h('details', { open: true }, h('summary', null, 'Buat dengan AI'),
    field('Topik artikel', topic), h('div', { class: 'row' }, copy), field('Hasil dari AI', paste), h('div', { class: 'row' }, fill));
}
