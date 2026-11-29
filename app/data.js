// Data NusaData: angka-angka statistik nasional Indonesia yang lazim diterbitkan Badan Pusat Statistik (BPS)
// pada 2024-2025, ditulis sebagai data statis agar situs bekerja penuh tanpa jaringan. Setiap seri menyebut
// sumber dan tahunnya di halaman yang menampilkannya.

export const indicators = [
  { id: 'penduduk', label: 'Jumlah Penduduk', value: '284,4', unit: 'juta jiwa', period: 'Pertengahan 2025', note: 'Proyeksi penduduk hasil Sensus Penduduk 2020.', trend: 'naik' },
  { id: 'pdb', label: 'PDB Harga Berlaku', value: 'Rp22.139', unit: 'triliun', period: 'Tahun 2024', note: 'Produk Domestik Bruto atas dasar harga berlaku.', trend: 'naik' },
  { id: 'tumbuh', label: 'Pertumbuhan Ekonomi', value: '5,03', unit: '% (yoy)', period: 'Tahun 2024', note: 'Pertumbuhan PDB atas dasar harga konstan 2010.', trend: 'stabil' },
  { id: 'inflasi', label: 'Inflasi', value: '2,86', unit: '% (yoy)', period: 'Oktober 2025', note: 'Inflasi Indeks Harga Konsumen tahun ke tahun.', trend: 'turun' },
  { id: 'miskin', label: 'Kemiskinan', value: '8,47', unit: '%', period: 'Maret 2025', note: 'Persentase penduduk miskin terhadap total penduduk.', trend: 'turun' },
  { id: 'nganggur', label: 'Pengangguran (TPT)', value: '4,76', unit: '%', period: 'Februari 2025', note: 'Tingkat Pengangguran Terbuka dari Sakernas.', trend: 'turun' },
  { id: 'ipm', label: 'Indeks Pembangunan Manusia', value: '75,02', unit: 'poin', period: 'Tahun 2024', note: 'Kategori tinggi; gabungan kesehatan, pendidikan, dan pengeluaran.', trend: 'naik' },
  { id: 'gini', label: 'Rasio Gini', value: '0,375', unit: '', period: 'Maret 2025', note: 'Ketimpangan pengeluaran; 0 = merata sempurna, 1 = timpang sempurna.', trend: 'turun' },
];

export const growthSeries = {
  label: 'Pertumbuhan ekonomi (% yoy)',
  source: 'Sumber: BPS, PDB harga konstan 2010',
  points: [
    { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
    { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
};

export const populationSeries = {
  label: 'Jumlah penduduk (juta jiwa)',
  source: 'Sumber: BPS, proyeksi penduduk pertengahan tahun',
  points: [
    { year: 2015, value: 255.5 }, { year: 2016, value: 258.7 }, { year: 2017, value: 261.9 },
    { year: 2018, value: 265.0 }, { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
    { year: 2021, value: 272.7 }, { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 }, { year: 2025, value: 284.4 },
  ],
};

export const povertySeries = {
  label: 'Penduduk miskin (% dari total penduduk)',
  source: 'Sumber: BPS, Susenas Maret',
  points: [
    { year: 2019, value: 9.41 }, { year: 2020, value: 10.19 }, { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 }, { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
    { year: 2025, value: 8.47 },
  ],
};

export const inflationSeries = {
  label: 'Inflasi IHK (% yoy, akhir tahun)',
  source: 'Sumber: BPS, Indeks Harga Konsumen',
  points: [
    { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
  ],
};

// 38 provinsi: nama, ibu kota, dan perkiraan jumlah penduduk pertengahan 2024 (juta jiwa, dibulatkan dua desimal).
export const provinces = [
  { name: 'Aceh', capital: 'Banda Aceh', population: 5.55 },
  { name: 'Sumatera Utara', capital: 'Medan', population: 15.59 },
  { name: 'Sumatera Barat', capital: 'Padang', population: 5.84 },
  { name: 'Riau', capital: 'Pekanbaru', population: 6.73 },
  { name: 'Jambi', capital: 'Jambi', population: 3.72 },
  { name: 'Sumatera Selatan', capital: 'Palembang', population: 8.84 },
  { name: 'Bengkulu', capital: 'Bengkulu', population: 2.11 },
  { name: 'Lampung', capital: 'Bandar Lampung', population: 9.42 },
  { name: 'Kepulauan Bangka Belitung', capital: 'Pangkal Pinang', population: 1.53 },
  { name: 'Kepulauan Riau', capital: 'Tanjung Pinang', population: 2.18 },
  { name: 'DKI Jakarta', capital: 'Jakarta', population: 10.56 },
  { name: 'Jawa Barat', capital: 'Bandung', population: 49.94 },
  { name: 'Jawa Tengah', capital: 'Semarang', population: 37.89 },
  { name: 'DI Yogyakarta', capital: 'Yogyakarta', population: 3.76 },
  { name: 'Jawa Timur', capital: 'Surabaya', population: 41.81 },
  { name: 'Banten', capital: 'Serang', population: 12.43 },
  { name: 'Bali', capital: 'Denpasar', population: 4.43 },
  { name: 'Nusa Tenggara Barat', capital: 'Mataram', population: 5.65 },
  { name: 'Nusa Tenggara Timur', capital: 'Kupang', population: 5.66 },
  { name: 'Kalimantan Barat', capital: 'Pontianak', population: 5.87 },
  { name: 'Kalimantan Tengah', capital: 'Palangka Raya', population: 2.81 },
  { name: 'Kalimantan Selatan', capital: 'Banjarbaru', population: 4.27 },
  { name: 'Kalimantan Timur', capital: 'Samarinda', population: 3.96 },
  { name: 'Kalimantan Utara', capital: 'Tanjung Selor', population: 0.74 },
  { name: 'Sulawesi Utara', capital: 'Manado', population: 2.7 },
  { name: 'Sulawesi Tengah', capital: 'Palu', population: 3.12 },
  { name: 'Sulawesi Selatan', capital: 'Makassar', population: 9.46 },
  { name: 'Sulawesi Tenggara', capital: 'Kendari', population: 2.79 },
  { name: 'Gorontalo', capital: 'Gorontalo', population: 1.23 },
  { name: 'Sulawesi Barat', capital: 'Mamuju', population: 1.53 },
  { name: 'Maluku', capital: 'Ambon', population: 1.95 },
  { name: 'Maluku Utara', capital: 'Sofifi', population: 1.36 },
  { name: 'Papua Barat', capital: 'Manokwari', population: 0.57 },
  { name: 'Papua Barat Daya', capital: 'Sorong', population: 0.6 },
  { name: 'Papua', capital: 'Jayapura', population: 1.09 },
  { name: 'Papua Tengah', capital: 'Nabire', population: 1.36 },
  { name: 'Papua Pegunungan', capital: 'Wamena', population: 1.47 },
  { name: 'Papua Selatan', capital: 'Merauke', population: 0.53 },
];

export const economyFacts = [
  { label: 'PDB per kapita 2024', value: 'Rp78,6 juta', note: 'Sekitar US$4.960 per tahun.' },
  { label: 'Ekspor 2024', value: 'US$264,7 miliar', note: 'Didominasi batu bara, CPO, dan besi-baja.' },
  { label: 'Impor 2024', value: 'US$233,7 miliar', note: 'Terbesar dari Tiongkok, Singapura, dan Jepang.' },
  { label: 'Neraca perdagangan 2024', value: 'Surplus US$31,0 miliar', note: 'Surplus tahunan kelima berturut-turut.' },
];

export const socialFacts = [
  { label: 'Penduduk miskin (Mar 2025)', value: '23,85 juta jiwa', note: 'Turun dari 24,06 juta pada September 2024.' },
  { label: 'Angkatan kerja (Feb 2025)', value: '153,05 juta orang', note: 'Yang bekerja 145,77 juta orang.' },
  { label: 'Pengangguran (Feb 2025)', value: '7,28 juta orang', note: 'TPT 4,76%, turun dari 4,82% pada Februari 2024.' },
  { label: 'Upah buruh rata-rata (Feb 2025)', value: 'Rp3,09 juta/bulan', note: 'Upah buruh/karyawan/pegawai dari Sakernas.' },
];

export const populationFacts = [
  { label: 'Laju pertumbuhan penduduk', value: '±0,9% per tahun', note: 'Melambat dibanding dekade sebelumnya.' },
  { label: 'Kepadatan penduduk', value: '±149 jiwa/km²', note: 'Sekitar 56% penduduk tinggal di Pulau Jawa.' },
  { label: 'Usia median', value: '±30,4 tahun', note: 'Indonesia berada pada masa bonus demografi.' },
  { label: 'Penduduk usia produktif (15-64)', value: '±69%', note: 'Rasio ketergantungan sekitar 45 per 100 usia produktif.' },
];
