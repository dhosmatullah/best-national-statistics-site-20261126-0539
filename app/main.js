// NusaData: portal statistik nasional Indonesia pada rute hash. Datanya ada di data.js dan tampilannya di
// views.js, jadi situs bekerja penuh dari berkasnya sendiri tanpa jaringan.
//
//   #/              dashboard indikator utama
//   #/ekonomi       PDB, pertumbuhan, inflasi, perdagangan
//   #/kependudukan  penduduk dan sebarannya
//   #/sosial        kemiskinan, pekerjaan, IPM, Gini
//   #/provinsi      penjelajah 38 provinsi yang bisa dicari
//
// window.__shotReady bernilai false selama halaman dirender dan true setelah tampil, agar skrip foto tahu
// kapan harus memotret.

import { growthSeries, inflationSeries, populationSeries, povertySeries, provinces } from './data.js';
import { dashboard, economyPage, missingPage, populationPage, provincesPage, socialPage } from './views.js';

const app = document.getElementById('app');
const series = { growth: growthSeries, population: populationSeries, poverty: povertySeries, inflation: inflationSeries };

const routes = {
  '/': { title: 'NusaData — Portal Statistik Nasional Indonesia', render: () => dashboard(series) },
  '/ekonomi': { title: 'Ekonomi | NusaData', render: () => economyPage(series) },
  '/kependudukan': { title: 'Kependudukan | NusaData', render: () => populationPage(series) },
  '/sosial': { title: 'Sosial | NusaData', render: () => socialPage(series) },
  '/provinsi': { title: '38 Provinsi | NusaData', render: () => provincesPage() },
};

// Penyaring tabel provinsi: sembunyikan baris yang namanya tidak cocok dan perbarui hitungan yang tampil.
function wireProvinceSearch() {
  const input = document.getElementById('province-search');
  const count = document.getElementById('province-count');
  if (!input || !count) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('#province-table tbody tr').forEach((row) => {
      const hit = row.dataset.name.includes(q);
      row.hidden = !hit;
      if (hit) shown++;
    });
    count.textContent = q
      ? `Menampilkan ${shown} dari ${provinces.length} provinsi untuk “${input.value.trim()}”`
      : `Menampilkan ${provinces.length} provinsi`;
  });
}

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '') || '/';
  const route = routes[path];
  document.title = route ? route.title : 'Tidak ditemukan | NusaData';
  app.innerHTML = route ? route.render() : missingPage();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
  });
  if (path === '/provinsi') wireProvinceSearch();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
