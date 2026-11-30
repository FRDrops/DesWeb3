/* ============================================================
   GMS - artikel-data.js
   SATU-SATUNYA sumber data artikel. Beranda, halaman artikel,
   halaman topik, dan baca.html membaca daftar ini.

   Menambah artikel : salin satu blok { ... }, ubah isinya.
   Menghapus artikel: hapus blok { ... } artikel itu.

   Field:
     slug      nama unik tanpa spasi (baca.html?slug=...)
     kategori  gizi | mental | putra | reproduksi | kulit | tidur
     jalur     halaman topik: "putri" | "putra" | "semua"
     unggulan  true = tampil sebagai sorotan di artikel.html (pakai satu saja)
     tanggal   format YYYY-MM-DD
     ikon      nama ikon Material Symbols untuk sampul
     isi       HTML isi artikel (<p>, <h2>, <ul><li>)
     tinjauan  null = belum ditinjau. Isi { nama, peran, tanggal }
               HANYA bila sudah ada peninjau nyata yang menyetujui.
   ============================================================ */
var ARTIKEL = [
  {
    slug: "mood-swing-hormon",
    judul: "Perubahan Hormon: Kenapa Suasana Hati Bisa Cepat Berubah?",
    ringkasan:
      "Memahami perubahan hormon di masa pubertas dan cara tenang menghadapinya tanpa menyalahkan diri sendiri.",
    kategori: "mental",
    jalur: ["putri", "putra", "semua"],
    menit: 5,
    tanggal: "2026-11-24",
    unggulan: true,
    ikon: "psychology",
    intinya:
      "Suasana hati yang naik-turun saat pubertas umum dialami, dan kamu tidak perlu menghadapinya sendirian.",
    isi: "<p>Di masa pubertas, kadar hormon dalam tubuh berubah. Perubahan ini, ditambah kurang tidur dan tekanan sekolah, bisa membuat suasana hati terasa cepat berganti.</p><h2>Yang bisa membantu</h2><ul><li>Tidur cukup dan teratur</li><li>Bergerak atau berolahraga ringan</li><li>Bercerita pada orang yang kamu percaya</li></ul><p>Kalau rasa sedih atau cemas bertahan lebih dari dua minggu dan mengganggu kegiatanmu, bicarakan dengan orang dewasa tepercaya, guru BK, atau tenaga kesehatan.</p>",
    tinjauan: null,
  },
  {
    slug: "pembalut-kebersihan-haid",
    judul: "Memilih Pembalut & Menjaga Kebersihan Area Intim Saat Haid",
    ringkasan:
      "Langkah sederhana mencegah iritasi dan kebiasaan mengganti pembalut saat beraktivitas di sekolah.",
    kategori: "reproduksi",
    jalur: ["putri", "semua"],
    menit: 5,
    tanggal: "2026-11-20",
    unggulan: false,
    ikon: "water_drop",
    intinya:
      "Ganti pembalut secara teratur, jaga area luar tetap bersih dan kering, dan bagian dalam tidak perlu dibersihkan dengan sabun.",
    isi: "<p>Pilih pembalut yang nyaman dan tidak membuat kulit iritasi. Bawa satu atau dua pembalut cadangan di tas sekolah.</p><h2>Kebiasaan yang disarankan</h2><ul><li>Ganti pembalut secara berkala, umumnya setiap 4-6 jam atau saat terasa penuh</li><li>Cuci tangan sebelum dan sesudah mengganti pembalut</li><li>Bersihkan area luar dengan air bersih dari depan ke belakang, lalu keringkan</li></ul><p>Bagian dalam vagina membersihkan dirinya sendiri, jadi tidak perlu dibilas atau disabun.</p>",
    tinjauan: null,
  },
  {
    slug: "suara-berubah-jakun",
    judul: "Kenapa Suara Berubah & Jakun Tumbuh Saat Pubertas?",
    ringkasan:
      "Laring membesar karena hormon pubertas. Ini proses normal, begini cara merawat suaramu.",
    kategori: "putra",
    jalur: ["putra", "semua"],
    menit: 4,
    tanggal: "2026-11-18",
    unggulan: false,
    ikon: "record_voice_over",
    intinya:
      "Suara pecah atau berubah itu normal dan biasanya stabil sendiri seiring waktu.",
    isi: "<p>Saat pubertas, hormon testosteron membuat laring (kotak suara) membesar dan pita suara memanjang. Karena itu suara menjadi lebih berat dan jakun terlihat.</p><h2>Wajar kalau</h2><ul><li>Suara kadang pecah atau naik-turun</li><li>Perubahannya berlangsung beberapa bulan</li></ul><p>Minum air yang cukup dan hindari berteriak berlebihan supaya suara tetap nyaman. Jakun tumbuh karena hormon, bukan karena kebiasaan tertentu.</p>",
    tinjauan: null,
  },
  {
    slug: "grounding-stres-ujian",
    judul: "Menenangkan Pikiran Sebelum Ujian dengan Teknik 5-4-3-2-1",
    ringkasan:
      "Latihan memusatkan perhatian pada indera yang bisa kamu coba di meja belajar dalam beberapa menit.",
    kategori: "mental",
    jalur: ["putri", "putra", "semua"],
    menit: 6,
    tanggal: "2026-11-16",
    unggulan: false,
    ikon: "self_improvement",
    intinya:
      "Saat pikiran terasa penuh, kembalikan perhatianmu ke hal-hal yang ada di sekitarmu sekarang.",
    isi: "<p>Teknik grounding membantu sebagian orang merasa lebih tenang dengan memusatkan perhatian pada indera.</p><h2>Langkah 5-4-3-2-1</h2><ul><li>Sebutkan 5 hal yang kamu lihat</li><li>4 hal yang bisa kamu sentuh</li><li>3 suara yang kamu dengar</li><li>2 aroma yang kamu cium</li><li>1 rasa yang kamu rasakan</li></ul><p>Tarik napas pelan di sela langkah. Jika cemas terasa sangat mengganggu, ceritakan pada orang dewasa tepercaya atau guru BK.</p>",
    tinjauan: null,
  },
  {
    slug: "cokelat-jerawat",
    judul: "Benarkah Makan Cokelat Bikin Jerawatan?",
    ringkasan:
      "Apa saja yang memengaruhi jerawat dan cara mencuci muka yang tepat dua kali sehari.",
    kategori: "kulit",
    jalur: ["putri", "putra", "semua"],
    menit: 3,
    tanggal: "2026-11-14",
    unggulan: false,
    ikon: "face",
    intinya:
      "Jerawat terutama dipengaruhi hormon dan minyak kulit, jadi cokelat bukan satu-satunya penyebab.",
    isi: "<p>Jerawat muncul karena kombinasi hormon pubertas, minyak berlebih, sel kulit mati, dan bakteri. Pada sebagian orang, pola makan tinggi gula ikut berperan, tetapi bukan penyebab tunggal.</p><h2>Perawatan dasar</h2><ul><li>Cuci muka dua kali sehari dengan pembersih yang lembut</li><li>Jangan memencet jerawat</li><li>Ganti sarung bantal secara rutin dan jaga rambut tidak menempel di wajah</li></ul><p>Kalau jerawat meradang, nyeri, atau meninggalkan bekas, periksakan ke tenaga kesehatan.</p>",
    tinjauan: null,
  },
  {
    slug: "isi-piringku",
    judul: "Isi Piringku: Makan Seimbang Biar Tetap Bertenaga di Sekolah",
    ringkasan:
      "Mengenal panduan Isi Piringku untuk menyusun makanan pokok, lauk, sayur, buah, dan minum yang cukup.",
    kategori: "gizi",
    jalur: ["putri", "putra", "semua"],
    menit: 4,
    tanggal: "2026-11-12",
    unggulan: false,
    ikon: "restaurant",
    intinya:
      "Isi piringmu dengan beragam makanan, dan jangan lupa minum air putih.",
    isi: "<p>Isi Piringku adalah panduan gizi seimbang dari Kementerian Kesehatan RI untuk membantu menyusun makan harian.</p><h2>Dalam satu piring</h2><ul><li>Makanan pokok sebagai sumber tenaga</li><li>Lauk hewani atau nabati sebagai sumber protein</li><li>Sayur dan buah dalam porsi yang cukup</li></ul><p>Biasakan sarapan dan bawa botol minum ke sekolah.</p>",
    tinjauan: null,
  },
  {
    slug: "tidur-remaja",
    judul: "Sudah Tidur Lama tapi Tetap Mengantuk? Kenali Pola Tidur Remaja",
    ringkasan:
      "Mengapa jam biologis remaja cenderung bergeser lebih malam dan kebiasaan yang membantu tidur lebih nyenyak.",
    kategori: "tidur",
    jalur: ["putri", "putra", "semua"],
    menit: 5,
    tanggal: "2026-11-10",
    unggulan: false,
    ikon: "bedtime",
    intinya:
      "Jadwal tidur yang tetap dan layar yang dijauhkan sebelum tidur membantu tidur lebih berkualitas.",
    isi: "<p>Pada masa remaja, jam biologis cenderung bergeser sehingga rasa kantuk datang lebih malam. Remaja umumnya membutuhkan sekitar 8-10 jam tidur.</p><h2>Kebiasaan yang membantu</h2><ul><li>Tidur dan bangun di jam yang sama</li><li>Jauhkan gawai sekitar satu jam sebelum tidur</li><li>Buat kamar gelap, tenang, dan nyaman</li></ul><p>Jika sering sangat mengantuk di siang hari walau sudah tidur cukup, ceritakan pada tenaga kesehatan.</p>",
    tinjauan: null,
  },
  {
    slug: "kram-pms-sekolah",
    judul: "Menghadapi Kram Perut & PMS Saat di Sekolah",
    ringkasan:
      "Posisi yang melegakan, latihan napas, dan kapan sebaiknya ke UKS atau tenaga kesehatan.",
    kategori: "reproduksi",
    jalur: ["putri"],
    menit: 4,
    tanggal: "2026-11-08",
    unggulan: false,
    ikon: "healing",
    intinya: "Kram ringan umum terjadi, tetapi nyeri hebat perlu diperiksa.",
    isi: "<p>Kram perut saat haid dan gejala PMS cukup sering dialami.</p><h2>Yang bisa dicoba</h2><ul><li>Kompres hangat di perut bagian bawah</li><li>Minum air dan istirahat sejenak</li><li>Tarik napas pelan dan peregangan ringan</li></ul><p>Segera periksa bila nyeri sangat hebat, membuat pingsan, atau tidak membaik.</p>",
    tinjauan: null,
  },
  {
    slug: "keputihan-normal",
    judul: "Mengenal Keputihan: Mana yang Normal dan Perlu Diperiksa?",
    ringkasan:
      "Kenali warna, tekstur, dan tanda kapan saatnya bercerita kepada tenaga kesehatan atau orang tua.",
    kategori: "reproduksi",
    jalur: ["putri"],
    menit: 6,
    tanggal: "2026-11-06",
    unggulan: false,
    ikon: "female",
    intinya:
      "Keputihan bening atau putih tanpa bau menyengat umumnya normal. Gatal hebat atau bau tidak sedap perlu diperiksa.",
    isi: "<p>Keputihan adalah cairan alami yang membantu menjaga kebersihan area kewanitaan, dan jumlahnya bisa berubah sepanjang siklus.</p><h2>Perlu diperiksa bila</h2><ul><li>Gatal atau perih yang mengganggu</li><li>Bau tidak sedap atau warna kehijauan/kekuningan</li><li>Disertai nyeri atau demam</li></ul><p>Tidak apa-apa bercerita pada orang tua atau tenaga kesehatan.</p>",
    tinjauan: null,
  },
  {
    slug: "bau-badan-olahraga",
    judul: "Mengurangi Bau Badan & Jerawat Saat Mulai Aktif Berolahraga",
    ringkasan:
      "Kebiasaan sederhana setelah berolahraga: mandi, cuci muka, dan menjaga pakaian tetap bersih.",
    kategori: "kulit",
    jalur: ["putra"],
    menit: 5,
    tanggal: "2026-11-04",
    unggulan: false,
    ikon: "shower",
    intinya:
      "Mandi, ganti pakaian, dan cuci muka setelah berolahraga membantu mengurangi bau badan dan jerawat.",
    isi: "<p>Keringat sendiri hampir tidak berbau. Baunya muncul ketika keringat bercampur bakteri di kulit.</p><h2>Kebiasaan sederhana</h2><ul><li>Mandi dan ganti pakaian setelah berolahraga</li><li>Cuci muka dengan pembersih lembut</li><li>Gunakan deodoran dan pakaian yang bersih</li></ul>",
    tinjauan: null,
  },
  {
    slug: "latihan-beban-rumah",
    judul: "Latihan Beban Sederhana di Rumah: Amankah untuk Remaja?",
    ringkasan:
      "Latihan dengan berat badan sendiri dan beban ringan, serta hal yang perlu diperhatikan saat tubuh masih tumbuh.",
    kategori: "tidur",
    jalur: ["putra"],
    menit: 6,
    tanggal: "2026-11-02",
    unggulan: false,
    ikon: "exercise",
    intinya:
      "Latihan ringan dengan teknik benar umumnya aman. Hindari beban maksimal tanpa pengawasan.",
    isi: "<p>Push-up, plank, dan latihan beban ringan umumnya baik bila dilakukan dengan teknik yang benar dan bertahap.</p><h2>Ingat</h2><ul><li>Lakukan pemanasan dan pendinginan</li><li>Jangan mengangkat beban terlalu berat tanpa pengawasan</li><li>Beri tubuh waktu istirahat</li></ul><p>Suplemen atau zat untuk membesarkan otot tidak dianjurkan untuk remaja tanpa saran tenaga kesehatan.</p>",
    tinjauan: null,
  },
];
