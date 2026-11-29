/* ============================================================
   GMS - artikel-data.js
   SATU-SATUNYA tempat data artikel. Semua halaman (beranda,
   artikel, halaman topik, baca) membaca daftar ini.

   MENAMBAH ARTIKEL : salin satu blok { ... } di bawah, ubah isinya.
   MENGHAPUS ARTIKEL: hapus blok { ... } artikel itu.
   Tidak perlu mengubah file HTML lain.

   Field:
     slug       nama unik tanpa spasi (dipakai di baca.html?slug=...)
     kategori   gizi | mental | putra | reproduksi | kulit | tidur
     jalur      tampil di halaman topik mana: "putri" | "putra" | "semua"
     unggulan   true = bisa dipakai sebagai sorotan
     tanggal    format YYYY-MM-DD
     gambar     ganti dengan "img/artikel/nama-file.webp" setelah gambar diunduh
     isi        HTML isi artikel (boleh <p>, <h2>, <ul><li>)
   Catatan: nama reviewer di bawah hanya ILUSTRASI untuk tugas desain.
   ============================================================ */
const ARTIKEL = [
  {
    slug: "mood-swing-hormon",
    judul: "Membedah Perubahan Hormon: Kenapa Mood Swing Sering Datang Tiba-Tiba?",
    ringkasan: "Memahami fluktuasi hormon di masa pubertas serta cara tenang menghadapinya tanpa rasa bersalah dan overthinking.",
    kategori: "mental",
    jalur: ["putri", "putra", "semua"],
    menit: 5,
    reviewer: "dr. Rina, Sp.KJ",
    peran: "Psikiater",
    tanggal: "2026-11-24",
    unggulan: true,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuANPz8WEzbXLgk5-udOKdapddSpsDFcG88XHzR44DKuYdxfFSrP6yrEOeJ5mI2HZhXnEfVA70dBuUqhvP7sgQzFPvVH3v2JNzO_NxyWSybahW-V1l6yTVbc6TFMUgX7hYC3W3rZTSDdeGp9509mWy7rFlUWE2cOwYO3qQPf4oMyTqgABzqnyCstm63Jx1tonS3krsY1xM5LEF0cYiolY8S3_MeXINrc9fiCWwJTYes",
    alt: "Ilustrasi mood swing dan hormon remaja",
    intinya: "Mood yang naik-turun saat pubertas itu wajar, dan kamu tidak perlu menghadapinya sendirian.",
    isi: "<p>Di masa pubertas, kadar hormon dalam tubuh berubah-ubah. Perubahan ini bisa membuat suasana hati terasa cepat berganti, dan hal itu umum dialami remaja.</p><h2>Yang bisa membantu</h2><ul><li>Tidur cukup dan teratur</li><li>Bergerak atau berolahraga ringan</li><li>Bercerita pada orang yang kamu percaya</li></ul><p>Kalau rasa sedih atau cemas bertahan lama dan mengganggu kegiatanmu, bicarakan dengan orang dewasa tepercaya, guru BK, atau tenaga kesehatan.</p>"
  },
  {
    slug: "pembalut-kebersihan-haid",
    judul: "Panduan Memilih Pembalut & Menjaga Kebersihan Organ Intim Saat Haid",
    ringkasan: "Langkah simpel mencegah iritasi, jamur, serta tips mengganti pembalut teratur saat beraktivitas aktif di sekolah.",
    kategori: "reproduksi",
    jalur: ["putri", "semua"],
    menit: 5,
    reviewer: "dr. Sarah, Sp.A",
    peran: "Dokter Anak",
    tanggal: "2026-11-20",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvj-rRtFbUzvMul6HOZkCf7nt3LVv8TXEvUlMdSG8gEliqXVG221VWJm9JmjHg5ft_PrQWxGeEIaYw5kxjqCJW_O9Cujr8ZE4DsrQL8DqUOmwg_TewnShPx7J2siF87yy9Cjmloz5gExrcmG3iYTfwnsmKmRNfbOIJmkq3T6tax8CzaKzyaIkZh9nU4Wib8XTp89fvGY0-91x40Z7FpHAQyO0nGegYiwkb99c6Sf4",
    alt: "Ilustrasi perawatan haid dan kebersihan reproduksi",
    intinya: "Ganti pembalut secara teratur, jaga area luar tetap bersih dan kering, dan tidak perlu membersihkan bagian dalam.",
    isi: "<p>Pilih pembalut yang nyaman dan tidak membuat kulit iritasi. Bawa satu atau dua pembalut cadangan di tas sekolah.</p><h2>Kebiasaan yang disarankan</h2><ul><li>Ganti pembalut secara berkala, umumnya setiap 4-6 jam atau saat sudah terasa penuh</li><li>Cuci tangan sebelum dan sesudah mengganti pembalut</li><li>Bersihkan area luar dengan air bersih, lalu keringkan</li></ul><p>Bagian dalam vagina membersihkan dirinya sendiri, jadi tidak perlu dibilas atau disabun.</p>"
  },
  {
    slug: "suara-berubah-jakun",
    judul: "Kenapa Suara Berubah & Tumbuh Jakun Saat Pubertas? Fakta Medis & Tips",
    ringkasan: "Fase normal pembesaran laring akibat lonjakan hormon testosteron dan cara merawat pita suara tanpa khawatir.",
    kategori: "putra",
    jalur: ["putra", "semua"],
    menit: 4,
    reviewer: "dr. Dimas, Sp.A",
    peran: "Dokter Anak",
    tanggal: "2026-11-18",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDe8Z5aJqyy4wTz1TIMK-bYXjyQdACEKphMUb-K0xdBVS7bu_FjXOOxZ0jQWHhALas3sewASK8cw3-8qtK7jsU2CTH1_wFVVo1qO3Qya9RC22j_vM5US92BFEqCOqaFjVALaMnt6i3I5bECcfbtir1GvR8pO0ZRJXFdalta4KnGK3mdp-tfTbmLXTirYl6chnkrSrv74NAODtvNIHCvpcNS7gvmo2PuD9gR2sOlKbQ",
    alt: "Ilustrasi perubahan suara dan pubertas pria",
    intinya: "Suara pecah atau berubah itu normal dan akan stabil sendiri seiring waktu.",
    isi: "<p>Saat pubertas, hormon testosteron membuat laring (kotak suara) membesar dan pita suara memanjang. Karena itu suara menjadi lebih berat dan jakun terlihat.</p><h2>Wajar kalau</h2><ul><li>Suara kadang pecah atau naik-turun</li><li>Perubahannya terjadi dalam beberapa bulan</li></ul><p>Minum air yang cukup dan hindari berteriak berlebihan supaya suara tetap nyaman. Jakun tumbuh karena hormon, bukan karena kebiasaan tertentu.</p>"
  },
  {
    slug: "grounding-stres-ujian",
    judul: "Mengatasi Overthinking & Stres Ujian dengan Teknik Grounding 5-4-3-2-1",
    ringkasan: "Latihan kesadaran indera praktis 3 menit yang bisa kamu lakukan langsung di meja belajar sebelum ujian dimulai.",
    kategori: "mental",
    jalur: ["putri", "putra", "semua"],
    menit: 6,
    reviewer: "Nanda, M.Psi",
    peran: "Psikolog",
    tanggal: "2026-11-16",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyMfX9fK7nexzqm3O646cEIv8K8VZyr23c6IEnEmqFNmhTS3RAfGFpJiGHXwhAJYaiGb-jmrsCxNl_8YtuhVah3vlgl6dKzGro2YTr0KQAL0X1S-anwXfW5ToiTYS2UcQAh69OFeZUkwX5ndpGVaLkS_IdBtZtbKDMtrm7JnXt-wW8yY__AH4KBA_wiTwQs7aZ4xb0w875W9UE1qSXpLDtX7A2B6C7GC9vdkiX7FI",
    alt: "Ilustrasi teknik relaksasi grounding stres ujian",
    intinya: "Saat pikiran terasa penuh, kembalikan perhatianmu ke hal-hal yang ada di sekitarmu sekarang.",
    isi: "<p>Teknik grounding membantu kamu tenang dengan memusatkan perhatian pada indera.</p><h2>Langkah 5-4-3-2-1</h2><ul><li>Sebutkan 5 hal yang kamu lihat</li><li>4 hal yang bisa kamu sentuh</li><li>3 suara yang kamu dengar</li><li>2 aroma yang kamu cium</li><li>1 rasa yang kamu rasakan</li></ul><p>Tarik napas pelan di sela langkah. Jika cemas terasa sangat mengganggu, ceritakan pada orang dewasa tepercaya.</p>"
  },
  {
    slug: "cokelat-jerawat",
    judul: "Makan Cokelat Bikin Jerawatan Parah? Ini Kata Dokter Spesialis Kulit",
    ringkasan: "Bongkar mitos antara cokelat, minyak berlebih di kulit, dan panduan cuci muka yang tepat dua kali sehari.",
    kategori: "kulit",
    jalur: ["putri", "putra", "semua"],
    menit: 3,
    reviewer: "dr. Alif, Sp.KK",
    peran: "Spesialis Kulit",
    tanggal: "2026-11-14",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7QoTGNpx8U3hy-N1lCgCfxtpflGLZOKJLmAXR6UIIamRdWqXxyl1RFSbOXVNSZAeYEfH2o-ZcB39dFBHyfvTpWXeX0LKkcnB_eQCPIwaJ84BAXpxbe2M6nF-FOQQ9Kh8PiWgb-NaQiTB15n10k-8g5MjHtEeXNvypHSrSbC-A3DeJh78mcWWnP3w7GkOAxHCqIHDwsneMHF93QuMj2gJdWlFHolE3JOLLiXkUSD4",
    alt: "Ilustrasi perawatan jerawat dan mitos makanan",
    intinya: "Jerawat terutama dipengaruhi hormon dan minyak kulit, jadi cokelat bukan satu-satunya penyebab.",
    isi: "<p>Jerawat muncul karena kombinasi hormon pubertas, minyak berlebih, sel kulit mati, dan bakteri.</p><h2>Perawatan dasar</h2><ul><li>Cuci muka dua kali sehari dengan pembersih yang lembut</li><li>Jangan memencet jerawat</li><li>Ganti sarung bantal dan jaga rambut tidak menempel di wajah</li></ul><p>Kalau jerawat meradang atau menimbulkan bekas, periksakan ke tenaga kesehatan.</p>"
  },
  {
    slug: "piring-makanku",
    judul: "Panduan Piring Makanku: Nutrisi Simpel Biar Nggak Lemas di Jam Sekolah",
    ringkasan: "Keseimbangan karbohidrat, protein, sayur, buah, dan cairan agar fokus belajar tetap terjaga.",
    kategori: "gizi",
    jalur: ["putri", "putra", "semua"],
    menit: 4,
    reviewer: "dr. Jovian, Sp.GK",
    peran: "Spesialis Gizi",
    tanggal: "2026-11-12",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuCYScACgKdvfCluaiS7DOxCE1nuxTKfCAlHpt4wFp6qK7pkBEzyB3ktCdGN75JRPVIlrwuF48nOTAERRxx8UMSbQyqEu-Fx729Sj48CJuxw1ErTaaEhEyUK-9_d7GEsCqxYkAZG1vqwyLNdH2biS0zcL_4-HQk5nNQdvXaA3JeLZnTv0037dcBthrV8iSzaNrHZUDsQhGPvDdf-EofG7SNo-Z05kFUr3D3FZv0g8",
    alt: "Ilustrasi piring makanku gizi remaja",
    intinya: "Isi piringmu dengan beragam makanan, dan jangan lupa minum air putih.",
    isi: "<p>Panduan Isi Piringku membantu kamu menyusun makan harian yang seimbang.</p><h2>Dalam satu piring</h2><ul><li>Makanan pokok sebagai sumber tenaga</li><li>Lauk (hewani atau nabati) sebagai sumber protein</li><li>Sayur dan buah dalam porsi yang cukup</li></ul><p>Biasakan sarapan dan bawa botol minum ke sekolah.</p>"
  },
  {
    slug: "tidur-remaja",
    judul: "Tidur 8 Jam tapi Tetap Mengantuk? Kenali Siklus Tidur Remaja",
    ringkasan: "Mengapa jam biologis remaja bergeser lebih malam dan trik tidur berkualitas tanpa gangguan layar gawai.",
    kategori: "tidur",
    jalur: ["putri", "putra", "semua"],
    menit: 5,
    reviewer: "dr. Tirta, Sp.KO",
    peran: "Dokter Olahraga",
    tanggal: "2026-11-10",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzzLPNbcGvkMkMawoyQYrS-k8ZwHgdlJwI5ZW8Z3sHHd2ro9zLrml-TsQQeto_V8gHsj4jbCRlHnBRObyKf-lWzuRnxXGasCK1ArL3oWOo0NgFZ5zHt9mbQTnqnnSLNBvLkYUr016inG6XN5Z0Eax-PsnDzaTO61xZuwV8timZJWPiMiwbI1Hbt0bAipLbiEn40n0kml-htJyHXUXO2p2NLP-WeoL5_3txBg81wPw",
    alt: "Ilustrasi siklus tidur dan pemulihan stamina remaja",
    intinya: "Jadwal tidur yang tetap dan layar yang dijauhkan sebelum tidur membuat tidur lebih berkualitas.",
    isi: "<p>Pada masa remaja, jam biologis cenderung bergeser sehingga mengantuk lebih malam. Remaja umumnya membutuhkan sekitar 8-10 jam tidur.</p><h2>Kebiasaan yang membantu</h2><ul><li>Tidur dan bangun di jam yang sama</li><li>Jauhkan gawai sekitar satu jam sebelum tidur</li><li>Buat kamar gelap, tenang, dan nyaman</li></ul>"
  },
  {
    slug: "kram-pms-sekolah",
    judul: "Mengatasi Kram Perut & PMS Tanpa Panik saat di Sekolah",
    ringkasan: "Posisi duduk yang melegakan, teknik pernapasan relaksasi, dan pertolongan pertama di UKS.",
    kategori: "reproduksi",
    jalur: ["putri"],
    menit: 4,
    reviewer: "Ners Dian, M.Kep",
    peran: "Perawat",
    tanggal: "2026-11-08",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPt-hsp_ipua5ZoxKQ8t4x-gCS5sPgvDqRZ0uIylZDsyY_FutXaaXk8XsCBQrQpLmnqgU4yqvVh-iXkug-tODFex3pKT0Do_2wZdS2d8hOPcOh7aFDMcQU6c3uMOt-iClX0YOhPj8sAw6UgAPq-gGm-TwF1ouLgkmV6LAsEkn-YKvw0jAS2kcweYwi0z9ShDlGzDUT8yp3vgFYvykps0UO_f-NmvdsCnuX1PnxD9Q",
    alt: "Ilustrasi mengatasi kram perut dan PMS di sekolah",
    intinya: "Kram ringan umum terjadi, tetapi nyeri hebat perlu diperiksa.",
    isi: "<p>Kram perut saat haid dan gejala PMS cukup sering dialami.</p><h2>Yang bisa dicoba</h2><ul><li>Kompres hangat di perut bagian bawah</li><li>Minum air hangat dan istirahat sejenak</li><li>Tarik napas pelan dan peregangan ringan</li></ul><p>Segera periksa bila nyeri sangat hebat, membuat pingsan, atau tidak membaik.</p>"
  },
  {
    slug: "keputihan-normal",
    judul: "Mengenal Keputihan: Mana yang Normal dan Perlu Diwaspadai?",
    ringkasan: "Kenali warna, tekstur, dan tanda-tanda kapan saatnya bercerita kepada dokter atau orang tua.",
    kategori: "reproduksi",
    jalur: ["putri"],
    menit: 6,
    reviewer: "dr. Maya, Sp.OG",
    peran: "Dokter Kandungan",
    tanggal: "2026-11-06",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVYRK1lfe-Djp2GET8T92roTtLfYv89BkYr-CYYa64o8etBBYvdv2FBxdUMEWuYmq0STKHZefhB2f7ja3Ayil6YTG_zT4YE8Rn5TpGwSoy2GCLpt09WkddMkCBvr-cpFDJvIyiTgE_nTwf2YbrqaMaQGpmeqoMBOl2Z5iPEb2mYpAyGQmXOMGQ_tc6XX7RihR6WqGfwPou7Jl0vgBhaUz4IR5EzmFl3gNogfRCV9g",
    alt: "Ilustrasi mengenal keputihan normal",
    intinya: "Keputihan bening atau putih tanpa bau menyengat umumnya normal. Gatal hebat atau bau tidak sedap perlu diperiksa.",
    isi: "<p>Keputihan adalah cairan alami yang membantu menjaga kebersihan area kewanitaan, dan jumlahnya bisa berubah sepanjang siklus.</p><h2>Perlu diperiksa bila</h2><ul><li>Gatal atau perih yang mengganggu</li><li>Bau tidak sedap atau warna kehijauan/kekuningan</li><li>Disertai nyeri atau demam</li></ul><p>Tidak apa-apa bercerita pada orang tua atau tenaga kesehatan.</p>"
  },
  {
    slug: "bau-badan-olahraga",
    judul: "Solusi Mengatasi Bau Badan & Jerawat Saat Mulai Aktif Berolahraga",
    ringkasan: "Tips memilih deodoran, waktu ideal cuci muka sehabis berolahraga, dan menjaga kebersihan seragam.",
    kategori: "kulit",
    jalur: ["putra"],
    menit: 5,
    reviewer: "dr. Alif, Sp.KK",
    peran: "Spesialis Kulit",
    tanggal: "2026-11-04",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyBGh1dO3LG8lGcYpqJBJwVUSFYzmJZNnKfC0xyrn1J4J197q1jCsvDofDnuA7ZbQv51WRJfe1mlZ5tuLCXkWkfSffrA7wwJ_2Nk1AkKyN7de1IuRk10dEBka86_S62rFfHhCvSX2OFZSpE0ygxrxZJma7hy7orq0QpjiqT9phHQ-sCsI2OdR1IH3g-4BMNAj7FE79dsabuqptb2whYm22S0LePc2p5Ow-41AwP1w",
    alt: "Ilustrasi menjaga kebersihan dan bau badan saat berolahraga",
    intinya: "Mandi, ganti pakaian, dan cuci muka setelah berolahraga membantu mengurangi bau badan dan jerawat.",
    isi: "<p>Keringat sendiri hampir tidak berbau. Baunya muncul ketika keringat bercampur bakteri di kulit.</p><h2>Kebiasaan sederhana</h2><ul><li>Mandi dan ganti pakaian setelah berolahraga</li><li>Cuci muka dengan pembersih lembut</li><li>Gunakan deodoran dan pakaian yang bersih</li></ul>"
  },
  {
    slug: "latihan-beban-rumah",
    judul: "Latihan Beban Sederhana di Rumah: Amankah untuk Pertumbuhan Tinggi Badan?",
    ringkasan: "Penjelasan tentang olahraga kalistenik, beban ringan, dan lempeng pertumbuhan tulang remaja.",
    kategori: "tidur",
    jalur: ["putra"],
    menit: 6,
    reviewer: "dr. Tirta, Sp.KO",
    peran: "Dokter Olahraga",
    tanggal: "2026-11-02",
    unggulan: false,
    gambar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAiXvaOPllGokN9YVTznEn4B6ahhR_wUR8vkgjPDfa1M1q4xN2xBiwxhZBNSTUkW-Y62nX1pHU1eHkDPPR83jNwawUifLqUwkd1bBiJtnhefm1sAhcXTK3ArAxrWuMz8O5kJ8j_yS_iWHzQ0oois5P33pT1isRigdpfBBpidXrSoI9oYSqmMgsESm7iqDfYFa7u6cl0ieF9zRiO21T7LXDKXZKjxyiBZpyH9uxq7Pc",
    alt: "Ilustrasi latihan beban sederhana di rumah",
    intinya: "Latihan ringan dengan teknik benar umumnya aman. Hindari beban maksimal tanpa pengawasan.",
    isi: "<p>Olahraga seperti push-up, plank, dan latihan beban ringan umumnya baik bila dilakukan dengan teknik yang benar dan bertahap.</p><h2>Ingat</h2><ul><li>Lakukan pemanasan dan pendinginan</li><li>Jangan mengangkat beban terlalu berat tanpa pengawasan</li><li>Beri tubuh waktu istirahat</li></ul><p>Suplemen atau zat sembarangan untuk membesarkan otot tidak dianjurkan untuk remaja.</p>"
  },
];
