/* ============================================================
   GMS - faskes-data.js
   Data faskes untuk faskes.html.

   PENTING: seluruh data di bawah adalah DATA CONTOH dan BELUM
   TERVERIFIKASI. Nama mengacu pada wilayah nyata, tetapi jadwal,
   layanan PKPR, dan konseling belum dikonfirmasi ke faskes.
   Koordinat = perkiraan pusat wilayah, bukan alamat persis.
   Ganti dengan data resmi (mis. dari Dinas Kesehatan setempat)
   lalu ubah "terverifikasi" menjadi true per entri.

   Field:
     id, nama, jenis (pkpr | rs), area, lat, lng
     layanan  daftar layanan: "pkpr" | "konseling" | "gizi" | "reproduksi" | "jiwa" | "ugd"
     jadwal   [{ hari: [1..7] (1 = Senin), buka: "HH:MM", tutup: "HH:MM" }]
     syarat   daftar catatan kunjungan
   ============================================================ */
var FASKES = [
  {
    id: 'pkm-setiabudi',
    nama: 'Puskesmas Kecamatan Setiabudi',
    jenis: 'pkpr',
    area: 'Setiabudi, Jakarta Selatan',
    lat: -6.2146,
    lng: 106.8308,
    layanan: ['pkpr', 'konseling', 'gizi'],
    jadwal: [{ hari: [1, 2, 3, 4, 5], buka: '08:00', tutup: '15:00' }],
    syarat: ['Bawa kartu identitas (Kartu Pelajar/KIA/KTP) dan kartu BPJS bila ada', 'Tanyakan di loket pendaftaran apakah tersedia layanan PKPR'],
    terverifikasi: false
  },
  {
    id: 'pkm-tebet',
    nama: 'Puskesmas Kecamatan Tebet',
    jenis: 'pkpr',
    area: 'Tebet, Jakarta Selatan',
    lat: -6.2264,
    lng: 106.8538,
    layanan: ['pkpr', 'konseling', 'reproduksi'],
    jadwal: [{ hari: [1, 2, 3, 4, 5], buka: '08:00', tutup: '15:00' }, { hari: [6], buka: '08:00', tutup: '12:00' }],
    syarat: ['Bawa kartu identitas dan kartu BPJS bila ada', 'Konfirmasi jadwal layanan remaja sebelum datang'],
    terverifikasi: false
  },
  {
    id: 'pkm-mampang',
    nama: 'Puskesmas Kecamatan Mampang Prapatan',
    jenis: 'pkpr',
    area: 'Mampang Prapatan, Jakarta Selatan',
    lat: -6.2425,
    lng: 106.825,
    layanan: ['pkpr', 'gizi'],
    jadwal: [{ hari: [1, 2, 3, 4, 5], buka: '08:00', tutup: '15:00' }],
    syarat: ['Bawa kartu identitas dan kartu BPJS bila ada'],
    terverifikasi: false
  },
  {
    id: 'pkm-pasarminggu',
    nama: 'Puskesmas Kecamatan Pasar Minggu',
    jenis: 'pkpr',
    area: 'Pasar Minggu, Jakarta Selatan',
    lat: -6.2836,
    lng: 106.8433,
    layanan: ['pkpr', 'konseling', 'reproduksi'],
    jadwal: [{ hari: [1, 2, 3, 4, 5], buka: '08:00', tutup: '15:00' }],
    syarat: ['Bawa kartu identitas dan kartu BPJS bila ada'],
    terverifikasi: false
  },
  {
    id: 'rsud-pasarminggu',
    nama: 'RSUD Pasar Minggu',
    jenis: 'rs',
    area: 'Pasar Minggu, Jakarta Selatan',
    lat: -6.2943,
    lng: 106.8237,
    layanan: ['jiwa', 'ugd'],
    jadwal: [{ hari: [1, 2, 3, 4, 5, 6, 7], buka: '00:00', tutup: '24:00' }],
    syarat: ['Untuk BPJS, umumnya perlu surat rujukan dari puskesmas', 'Jadwal di atas adalah UGD; jadwal poli perlu dikonfirmasi'],
    terverifikasi: false
  },
  {
    id: 'rsud-tebet',
    nama: 'RSUD Tebet',
    jenis: 'rs',
    area: 'Tebet, Jakarta Selatan',
    lat: -6.23,
    lng: 106.8573,
    layanan: ['ugd', 'reproduksi'],
    jadwal: [{ hari: [1, 2, 3, 4, 5, 6, 7], buka: '00:00', tutup: '24:00' }],
    syarat: ['Untuk BPJS, umumnya perlu surat rujukan dari puskesmas', 'Jadwal di atas adalah UGD; jadwal poli perlu dikonfirmasi'],
    terverifikasi: false
  }
];
