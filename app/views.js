// HTML untuk setiap halaman NusaData, dibangun dari data.js. Grafik digambar sebagai SVG sebaris dari seri data,
// tanpa pustaka apa pun. Setiap nilai teks lolos escape sebelum masuk halaman.

import { economyFacts, indicators, populationFacts, provinces, socialFacts } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Grafik batang SVG dari seri {year, value}; nilai negatif digambar ke bawah garis nol.
export function barChart(series, color) {
  const w = 640, h = 240, padL = 44, padB = 28, padT = 14;
  const values = series.points.map((p) => p.value);
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const step = innerW / series.points.length;
  const barW = Math.min(38, step * 0.62);
  const y = (v) => padT + ((max - v) / range) * innerH;
  const zeroY = y(0);
  const bars = series.points
    .map((p, i) => {
      const x = padL + i * step + (step - barW) / 2;
      const top = y(Math.max(p.value, 0));
      const height = Math.max(2, Math.abs(y(p.value) - zeroY));
      return `<rect x="${x.toFixed(1)}" y="${(p.value >= 0 ? top : zeroY).toFixed(1)}" width="${barW}" height="${height.toFixed(1)}" rx="3" fill="${color}"><title>${p.year}: ${p.value}</title></rect>`
        + `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" class="axis">${p.year}</text>`
        + `<text x="${(x + barW / 2).toFixed(1)}" y="${(p.value >= 0 ? top - 5 : zeroY + height + 13).toFixed(1)}" text-anchor="middle" class="val">${String(p.value).replace('.', ',')}</text>`;
    })
    .join('');
  return `<figure class="chart"><figcaption>${escape(series.label)}</figcaption>`
    + `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${escape(series.label)}">`
    + `<line x1="${padL}" y1="${zeroY}" x2="${w - 6}" y2="${zeroY}" class="zero"/>`
    + `<text x="4" y="${(zeroY - 6).toFixed(1)}" class="axis">0</text>${bars}</svg>`
    + `<p class="source">${escape(series.source)}</p></figure>`;
}

// Grafik garis SVG dari seri {year, value}.
export function lineChart(series, color) {
  const w = 640, h = 240, padL = 44, padB = 28, padT = 16;
  const values = series.points.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = (max - min) * 0.25 || 1;
  const lo = min - span, hi = max + span;
  const innerW = w - padL - 14;
  const innerH = h - padT - padB;
  const x = (i) => padL + (i / (series.points.length - 1)) * innerW;
  const y = (v) => padT + ((hi - v) / (hi - lo)) * innerH;
  const pts = series.points.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = series.points
    .map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" fill="${color}"><title>${p.year}: ${p.value}</title></circle>`
      + `<text x="${x(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" class="axis">${p.year}</text>`
      + `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 9).toFixed(1)}" text-anchor="middle" class="val">${String(p.value).replace('.', ',')}</text>`)
    .join('');
  return `<figure class="chart"><figcaption>${escape(series.label)}</figcaption>`
    + `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${escape(series.label)}">`
    + `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}</svg>`
    + `<p class="source">${escape(series.source)}</p></figure>`;
}

function indicatorCards() {
  return indicators
    .map((k) => `<article class="card">
  <h3>${escape(k.label)}</h3>
  <p class="big">${escape(k.value)}${k.unit ? ` <span class="unit">${escape(k.unit)}</span>` : ''}</p>
  <p class="period">${escape(k.period)} · tren ${escape(k.trend)}</p>
  <p class="note">${escape(k.note)}</p>
</article>`)
    .join('');
}

function factList(facts) {
  return facts
    .map((f) => `<div class="fact"><h3>${escape(f.label)}</h3><p class="fact-value">${escape(f.value)}</p><p>${escape(f.note)}</p></div>`)
    .join('');
}

export function dashboard(data) {
  return `<section class="hero">
  <h1>Statistik Indonesia, satu pintu</h1>
  <p>NusaData merangkum indikator utama bangsa dari rilis resmi Badan Pusat Statistik (BPS): ekonomi, kependudukan, dan kesejahteraan sosial — dengan sumber dan tahun di setiap angka.</p>
</section>
<h2 class="section-title">Indikator utama</h2>
<div class="cards">${indicatorCards()}</div>
<p class="source">Sumber: BPS (bps.go.id), rilis 2024–2025.</p>
<h2 class="section-title">Tren pilihan</h2>
<div class="charts">
${barChart(data.growth, '#b91c1c')}
${lineChart(data.population, '#0f766e')}
</div>
<h2 class="section-title">Jelajahi menurut tema</h2>
<div class="themes">
  <a class="theme" href="#/ekonomi"><h3>Ekonomi</h3><p>PDB, pertumbuhan, inflasi, dan perdagangan luar negeri.</p></a>
  <a class="theme" href="#/kependudukan"><h3>Kependudukan</h3><p>Jumlah, laju pertumbuhan, dan sebaran penduduk.</p></a>
  <a class="theme" href="#/sosial"><h3>Sosial</h3><p>Kemiskinan, ketenagakerjaan, IPM, dan ketimpangan.</p></a>
  <a class="theme" href="#/provinsi"><h3>38 Provinsi</h3><p>Cari provinsi, ibu kotanya, dan perkiraan penduduknya.</p></a>
</div>`;
}

export function economyPage(data) {
  return `<h1>Ekonomi</h1>
<p class="lede">Perekonomian Indonesia tumbuh 5,03% pada 2024 dengan PDB harga berlaku Rp22.139 triliun. Inflasi terjaga di kisaran sasaran 2,5±1%.</p>
<div class="charts">
${barChart(data.growth, '#b91c1c')}
${lineChart(data.inflation, '#b45309')}
</div>
<h2 class="section-title">Fakta ekonomi</h2>
<div class="facts">${factList(economyFacts)}</div>
<p class="source">Sumber: BPS, Berita Resmi Statistik PDB, IHK, dan Statistik Perdagangan Luar Negeri 2024–2025.</p>
<p><a href="#/">&larr; Kembali ke dashboard</a></p>`;
}

export function populationPage(data) {
  const top = [...provinces].sort((a, b) => b.population - a.population).slice(0, 5);
  const rows = top.map((p, i) => `<tr><td>${i + 1}</td><td>${escape(p.name)}</td><td>${escape(p.capital)}</td><td class="num">${fmt(p.population)}</td></tr>`).join('');
  return `<h1>Kependudukan</h1>
<p class="lede">Penduduk Indonesia mencapai sekitar 284,4 juta jiwa pada pertengahan 2025 — terbanyak keempat di dunia — dengan lebih dari separuhnya tinggal di Pulau Jawa.</p>
${lineChart(data.population, '#0f766e')}
<h2 class="section-title">Lima provinsi terpadat (perkiraan 2024)</h2>
<div class="tablewrap"><table>
<thead><tr><th>#</th><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk (juta)</th></tr></thead>
<tbody>${rows}</tbody></table></div>
<p class="linkrow"><a href="#/provinsi">Lihat seluruh 38 provinsi &rarr;</a></p>
<h2 class="section-title">Fakta kependudukan</h2>
<div class="facts">${factList(populationFacts)}</div>
<p class="source">Sumber: BPS, Proyeksi Penduduk Indonesia dan hasil Sensus Penduduk 2020.</p>
<p><a href="#/">&larr; Kembali ke dashboard</a></p>`;
}

export function socialPage(data) {
  return `<h1>Sosial &amp; Kesejahteraan</h1>
<p class="lede">Kemiskinan turun ke 8,47% pada Maret 2025 — terendah dalam sejarah pencatatan — sementara pengangguran terbuka berada di 4,76% dan IPM naik ke 75,02.</p>
${lineChart(data.poverty, '#7c3aed')}
<h2 class="section-title">Fakta sosial</h2>
<div class="facts">${factList(socialFacts)}</div>
<div class="explain">
  <h2>Cara membaca angka-angkanya</h2>
  <p><strong>Rasio Gini 0,375</strong> (Maret 2025) mengukur ketimpangan pengeluaran: makin dekat ke 0 makin merata. <strong>IPM 75,02</strong> (2024) menempatkan Indonesia pada kategori pembangunan manusia tinggi. <strong>TPT 4,76%</strong> berarti sekitar 5 dari 100 angkatan kerja belum bekerja.</p>
</div>
<p class="source">Sumber: BPS, Susenas Maret 2025, Sakernas Februari 2025, dan rilis IPM 2024.</p>
<p><a href="#/">&larr; Kembali ke dashboard</a></p>`;
}

export function provinceRow(p) {
  return `<tr data-name="${escape(p.name.toLowerCase())} ${escape(p.capital.toLowerCase())}"><td>${escape(p.name)}</td><td>${escape(p.capital)}</td><td class="num">${fmt(p.population)}</td></tr>`;
}

export function provincesPage() {
  const rows = provinces.map(provinceRow).join('');
  return `<h1>38 Provinsi Indonesia</h1>
<p class="lede">Nama provinsi, ibu kota, dan perkiraan jumlah penduduk pertengahan 2024 (juta jiwa). Ketik di kotak pencarian untuk menyaring daftar.</p>
<label class="search">Cari provinsi atau ibu kota
<input id="province-search" type="search" placeholder="mis. jawa, medan, papua…" autocomplete="off">
</label>
<p id="province-count" class="count">Menampilkan ${provinces.length} provinsi</p>
<div class="tablewrap"><table id="province-table">
<thead><tr><th>Provinsi</th><th>Ibu kota</th><th class="num">Penduduk (juta)</th></tr></thead>
<tbody>${rows}</tbody></table></div>
<p class="source">Sumber: BPS, perkiraan penduduk menurut provinsi 2024 (dibulatkan).</p>
<p><a href="#/">&larr; Kembali ke dashboard</a></p>`;
}

export function missingPage() {
  return `<h1>Halaman tidak ditemukan</h1>
<p>Alamat itu tidak ada di NusaData. <a href="#/">Kembali ke dashboard</a>.</p>`;
}
