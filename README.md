[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dhosmatullah/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dhosmatullah/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# NusaData — Portal Statistik Nasional

Situs statistik nasional Indonesia yang statis dan bekerja penuh secara luring dari berkasnya sendiri: tanpa build step, tanpa pustaka eksternal, tanpa satu pun permintaan jaringan.

## Isi situs

- **Dashboard** (`#/`): delapan kartu indikator utama dari rilis BPS 2024–2025 — penduduk 284,4 juta (2025), PDB 2024 Rp22.139 triliun, pertumbuhan ekonomi 5,03%, inflasi 2,86% yoy (Okt 2025), kemiskinan 8,47% (Mar 2025), pengangguran/TPT 4,76% (Feb 2025), IPM 75,02 (2024), dan Rasio Gini 0,375 (Mar 2025) — plus grafik tren pertumbuhan PDB dan jumlah penduduk.
- **Ekonomi** (`#/ekonomi`): grafik batang pertumbuhan ekonomi 2015–2024 (termasuk kontraksi −2,07% pada 2020), grafik garis inflasi, dan fakta PDB per kapita serta perdagangan luar negeri.
- **Kependudukan** (`#/kependudukan`): grafik garis penduduk 2015–2025, lima provinsi terpadat, dan fakta demografi.
- **Sosial** (`#/sosial`): tren kemiskinan 2019–2025, fakta ketenagakerjaan, dan penjelasan cara membaca Gini, IPM, dan TPT.
- **Provinsi** (`#/provinsi`): tabel 38 provinsi (nama, ibu kota, perkiraan penduduk 2024) dengan kotak pencarian yang menyaring baris secara langsung.

Grafik digambar sebagai SVG sebaris dari seri data di `app/data.js`; setiap angka mencantumkan sumber (BPS) dan tahunnya. Bahasa antarmuka: Bahasa Indonesia. Tata letak responsif untuk desktop dan HP.

## Cara menjalankan

```sh
node serve.ts            # melayani app/ di http://localhost:8080
```

atau buka langsung `app/index.html` di peramban. Untuk menyerahkan entry (menulis `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Struktur

- `main.ts`, `serve.ts`, `vendor/makefun-frontend.ts` — dari starter kit, tidak diubah.
- `app/index.html` — kerangka halaman dan navigasi.
- `app/main.js` — perutean hash dan penyaring pencarian provinsi.
- `app/views.js` — HTML tiap halaman dan pembuat grafik SVG.
- `app/data.js` — seluruh data: indikator, seri tren, dan 38 provinsi.
- `app/style.css` — tema situs.
- `screenshots/` — foto situs yang sedang berjalan; `shots.json` mencatat view-nya.
