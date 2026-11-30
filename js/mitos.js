/* ============================================================
   GMS - mitos.js
   Data & tampilan "Mitos atau Fakta?".
   Pakai: <div data-mitos data-jalur="putri" data-awal="2"></div>
   Tombol "Tampilkan ... lainnya" menghitung sisa mitos yang
   benar-benar ada untuk jalur tersebut.
   ============================================================ */
(function () {
  'use strict';

  var MITOS = [
    {
      jalur: ['putri', 'semua'],
      topik: 'Haid',
      mitos: 'Minum air es saat haid bisa membekukan darah haid atau memicu kista.',
      fakta: 'Air yang diminum masuk ke saluran cerna, bukan ke rahim, dan suhunya cepat menyesuaikan suhu tubuh. Air dingin tidak membekukan darah haid.'
    },
    {
      jalur: ['putri'],
      topik: 'Haid',
      mitos: 'Makan nanas atau mentimun saat haid bikin keputihan parah.',
      fakta: 'Belum ada bukti bahwa nanas atau mentimun memperburuk haid atau keputihan. Buah dan sayur tetap boleh dimakan seperti biasa.'
    },
    {
      jalur: ['putri'],
      topik: 'Kebersihan',
      mitos: 'Keramas saat haid berbahaya.',
      fakta: 'Mandi dan keramas saat haid aman dan membantu tubuh terasa lebih segar serta bersih.'
    },
    {
      jalur: ['putri'],
      topik: 'Olahraga',
      mitos: 'Saat haid sama sekali tidak boleh berolahraga.',
      fakta: 'Olahraga ringan seperti jalan kaki atau peregangan boleh dilakukan bila tubuh terasa nyaman. Istirahatlah bila nyeri berat.'
    },
    {
      jalur: ['putra', 'semua'],
      topik: 'Pubertas',
      mitos: 'Mimpi basah tanda penyakit dan bikin tubuh lemas berhari-hari.',
      fakta: 'Mimpi basah adalah bagian normal dari pubertas saat tubuh mulai memproduksi sperma. Ini bukan penyakit dan tidak membuat tubuh lemah.'
    },
    {
      jalur: ['putra'],
      topik: 'Pubertas',
      mitos: 'Jakun baru tumbuh kalau sering merokok atau berbicara dengan suara keras.',
      fakta: 'Jakun tumbuh karena laring membesar akibat hormon pubertas. Merokok justru merusak kesehatan dan tidak memengaruhi tumbuhnya jakun.'
    },
    {
      jalur: ['putra'],
      topik: 'Olahraga',
      mitos: 'Latihan beban pasti membuat remaja berhenti tumbuh tinggi.',
      fakta: 'Latihan dengan beban ringan dan teknik benar umumnya aman. Risiko cedera meningkat bila beban terlalu berat tanpa pengawasan.'
    },
    {
      jalur: ['putri', 'putra', 'semua'],
      topik: 'Kulit',
      mitos: 'Makin sering cuci muka, jerawat makin cepat hilang.',
      fakta: 'Mencuci muka terlalu sering bisa membuat kulit kering dan iritasi. Cukup dua kali sehari dengan pembersih lembut.'
    },
    {
      jalur: ['putri', 'putra', 'semua'],
      topik: 'Kulit',
      mitos: 'Makan cokelat pasti langsung bikin jerawatan besok harinya.',
      fakta: 'Jerawat terutama dipengaruhi hormon, minyak kulit, dan bakteri. Pola makan tinggi gula bisa ikut berperan pada sebagian orang, tetapi tidak instan.'
    },
    {
      jalur: ['semua', 'putra'],
      topik: 'Gaya hidup',
      mitos: 'Minum air es setelah berolahraga bikin paru-paru basah.',
      fakta: '"Paru-paru basah" umumnya merujuk pada infeksi paru (pneumonia) yang disebabkan kuman, bukan karena minum air dingin.'
    }
  ];

  var esc = window.GMS.esc;

  function kartu(m, i) {
    return '<article class="card myth">' +
      '<div class="row"><span class="badge badge--red">Mitos</span><span class="muted small">' + esc(m.topik) + '</span></div>' +
      '<h3 id="mitos-' + i + '">"' + esc(m.mitos) + '"</h3>' +
      '<p class="myth__fact"><strong>Faktanya:</strong> ' + esc(m.fakta) + '</p>' +
      '</article>';
  }

  document.querySelectorAll('[data-mitos]').forEach(function (root, r) {
    var jalur = root.getAttribute('data-jalur') || 'semua';
    var awal = parseInt(root.getAttribute('data-awal') || '2', 10);
    var list = MITOS.filter(function (m) { return m.jalur.indexOf(jalur) > -1; });
    var shown = Math.min(awal, list.length);

    root.innerHTML = '<div class="grid grid--2" data-list></div>' +
      '<div class="row row--center"><button type="button" class="btn btn-outline" data-more></button></div>';
    var box = root.querySelector('[data-list]');
    var more = root.querySelector('[data-more]');

    function paint() {
      box.innerHTML = list.slice(0, shown).map(function (m, i) { return kartu(m, r + '-' + i); }).join('');
      var sisa = list.length - shown;
      more.hidden = sisa <= 0;
      more.innerHTML = '<span class="ms" aria-hidden="true">expand_more</span>Tampilkan ' + sisa + ' mitos lainnya';
    }

    more.addEventListener('click', function () {
      var first = shown;
      shown = list.length;
      paint();
      var next = box.children[first];
      if (next) {
        next.setAttribute('tabindex', '-1');
        next.focus();
      }
    });

    paint();
  });
})();