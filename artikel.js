/* ============================================================
   GMS - artikel.js
   Menampilkan kartu artikel dari ARTIKEL (js/artikel-data.js).

   1) Kontainer "pilihan" (beranda & halaman topik):
        <div data-artikel-pilihan data-jalur="putri" data-limit="3" class="grid ..."></div>
        data-jalur  : putri | putra | semua  (kosong = semua artikel)
        data-limit  : jumlah kartu (default 3)
        data-kecuali: slug yang tidak ditampilkan (opsional)
   2) Kontainer "daftar" (halaman artikel): <div id="article-grid" data-artikel-daftar>
        + filter chip, pencarian, hitungan, dan empty state.
   ============================================================ */
(function () {
  'use strict';
  if (typeof ARTIKEL === 'undefined') return;

  var KATEGORI = {
    gizi:       { label: 'Gizi & Energi',      tone: 'tertiary' },
    mental:     { label: 'Kesehatan Mental',   tone: 'tertiary' },
    putra:      { label: 'Pubertas Putra',     tone: 'primary' },
    reproduksi: { label: 'Haid & Reproduksi',  tone: 'secondary' },
    kulit:      { label: 'Kulit & Kebersihan', tone: 'tertiary' },
    tidur:      { label: 'Olahraga & Tidur',   tone: 'primary' }
  };
  var TONE = {
    secondary: { bg: 'bg-secondary-fixed', text: 'text-secondary', avatar: 'bg-secondary-fixed-dim text-on-secondary-fixed' },
    primary:   { bg: 'bg-primary-fixed',   text: 'text-primary',   avatar: 'bg-primary-fixed-dim text-on-primary-fixed' },
    tertiary:  { bg: 'bg-tertiary-fixed',  text: 'text-tertiary',  avatar: 'bg-tertiary-fixed-dim text-on-tertiary-fixed' }
  };

  window.GMS_ARTIKEL = { KATEGORI: KATEGORI, TONE: TONE };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function inisial(nama) {
    return (String(nama).replace(/^(dr\.|ners)\s*/i, '').trim().charAt(0) || '?').toUpperCase();
  }
  function terbaru(list) {
    return list.slice().sort(function (a, b) { return a.tanggal < b.tanggal ? 1 : -1; });
  }

  /* ---------- Kartu (markup sama dengan page-artikel.html) ---------- */
  function kartu(a) {
    var k = KATEGORI[a.kategori] || { label: a.kategori, tone: 'tertiary' };
    var t = TONE[k.tone];
    return '' +
    '<a href="baca.html?slug=' + encodeURIComponent(a.slug) + '" class="article-card group block h-full rounded-2xl" data-category="' + esc(a.kategori) + '">' +
      '<article class="flex flex-col h-full rounded-2xl bg-surface-container-lowest overflow-hidden shadow-sm hover:shadow-md transition-all">' +
        '<div class="relative w-full h-44 ' + t.bg + ' overflow-hidden">' +
          '<img alt="' + esc(a.alt || a.judul) + '" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src="' + esc(a.gambar) + '">' +
          '<div class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm ' + t.text + ' text-xs font-bold">' + esc(k.label) + '</div>' +
          '<div class="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-inverse-surface/80 text-inverse-on-surface text-xs font-medium flex items-center gap-1">' +
            '<span aria-hidden="true" class="material-symbols-outlined text-[13px]">schedule</span><span>' + a.menit + ' mnt</span>' +
          '</div>' +
        '</div>' +
        '<div class="p-4 sm:p-5 flex flex-col justify-between flex-1 gap-3">' +
          '<div class="space-y-2">' +
            '<h3 class="font-headline text-lg sm:text-xl font-bold text-on-surface group-hover:text-primary transition-colors leading-snug line-clamp-2">' + esc(a.judul) + '</h3>' +
            '<p class="font-body text-sm text-on-surface-variant leading-relaxed line-clamp-2">' + esc(a.ringkasan) + '</p>' +
          '</div>' +
          '<div class="flex items-center gap-2 pt-2">' +
            '<div class="w-8 h-8 rounded-full ' + t.avatar + ' flex items-center justify-center text-xs font-bold shrink-0">' + esc(inisial(a.reviewer)) + '</div>' +
            '<div class="flex flex-col min-w-0">' +
              '<span class="text-xs font-medium text-on-surface truncate">' + esc(a.reviewer) + '</span>' +
              '<span class="text-xs text-on-surface-variant truncate flex items-center gap-0.5">' +
                '<span aria-hidden="true" class="material-symbols-outlined text-[13px] text-primary" style="font-variation-settings:\'FILL\' 1;">verified</span>' +
                '<span>' + esc(a.peran) + '</span>' +
              '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>' +
    '</a>';
  }

  /* ---------- 1) Kontainer pilihan ---------- */
  document.querySelectorAll('[data-artikel-pilihan]').forEach(function (box) {
    var jalur = box.getAttribute('data-jalur');
    var limit = parseInt(box.getAttribute('data-limit') || '3', 10);
    var kecuali = box.getAttribute('data-kecuali');
    var list = ARTIKEL.filter(function (a) {
      return (!jalur || a.jalur.indexOf(jalur) > -1) && a.slug !== kecuali;
    });
    box.innerHTML = terbaru(list).slice(0, limit).map(kartu).join('');
  });

  /* ---------- 2) Halaman daftar artikel ---------- */
  var grid = document.getElementById('article-grid');
  if (!grid) return;

  var kecualiGrid = grid.getAttribute('data-kecuali');
  grid.innerHTML = terbaru(ARTIKEL.filter(function (a) { return a.slug !== kecualiGrid; })).map(kartu).join('');

  var input = document.getElementById('article-search-input');
  var chips = document.querySelectorAll('.category-chip');
  var kosong = document.getElementById('no-articles-state');
  var hitung = document.getElementById('article-count');
  var resetBtn = document.getElementById('reset-filter-btn');
  var cards = grid.querySelectorAll('.article-card');
  var kategoriAktif = 'all';
  var kata = '';

  var teks = {};
  ARTIKEL.forEach(function (a) {
    teks[a.slug] = (a.judul + ' ' + a.ringkasan + ' ' + ((KATEGORI[a.kategori] || {}).label || '')).toLowerCase();
  });

  function terapkan() {
    var n = 0;
    cards.forEach(function (c) {
      var slug = decodeURIComponent(c.getAttribute('href').split('slug=')[1]);
      var cocokKat = kategoriAktif === 'all' || c.getAttribute('data-category') === kategoriAktif;
      var cocokKata = !kata || (teks[slug] || '').indexOf(kata) > -1;
      var tampil = cocokKat && cocokKata;
      c.classList.toggle('hidden', !tampil);
      if (tampil) n++;
    });
    if (hitung) hitung.textContent = 'Menampilkan ' + n + ' artikel';
    if (kosong) {
      kosong.classList.toggle('hidden', n !== 0);
      kosong.classList.toggle('flex', n === 0);
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (b) {
        b.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm', 'font-semibold');
        b.classList.add('bg-surface-container-low', 'text-on-surface-variant', 'font-medium');
        b.removeAttribute('aria-pressed');
      });
      chip.classList.remove('bg-surface-container-low', 'text-on-surface-variant', 'font-medium');
      chip.classList.add('bg-primary', 'text-on-primary', 'shadow-sm', 'font-semibold');
      chip.setAttribute('aria-pressed', 'true');
      kategoriAktif = chip.getAttribute('data-category');
      terapkan();
    });
  });
  if (input) input.addEventListener('input', function (e) { kata = e.target.value.toLowerCase().trim(); terapkan(); });
  if (resetBtn) resetBtn.addEventListener('click', function () {
    if (input) input.value = '';
    kata = '';
    var semua = document.querySelector('.category-chip[data-category="all"]');
    if (semua) semua.click(); else terapkan();
  });
  terapkan();
})();
