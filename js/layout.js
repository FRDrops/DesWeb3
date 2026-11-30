/* ============================================================
   GMS - layout.js
   Satu sumber untuk header, navigasi, footer, Quick Exit, dan
   helper kecil bersama (window.GMS).

   Pakai di setiap halaman:
     <body data-page="beranda|artikel|konsultasi|faskes|info">
       <div id="app-header"></div>
       <main id="main" class="page"> ... </main>
       <div id="app-footer"></div>

   Navigasi dirender SEKALI di dalam header. CSS menampilkannya
   sebagai bottom nav (< 1024px) atau nav horizontal (>= 1024px).
   ============================================================ */
(function () {
  'use strict';

  var LOGO_SRC = 'img/gms-logo.png';
  var QUICK_EXIT_URL = 'https://www.google.com/search?q=cuaca+hari+ini';
  var ESC_WINDOW_MS = 800;

  var NAV = [
    { key: 'beranda', label: 'Beranda', icon: 'home', href: 'index.html' },
    { key: 'artikel', label: 'Artikel', icon: 'menu_book', href: 'artikel.html' },
    { key: 'konsultasi', label: 'Tanya Anonim', icon: 'edit_note', href: 'konsultasi.html' },
    { key: 'faskes', label: 'Faskes', icon: 'local_hospital', href: 'faskes.html' }
  ];

  var FOOTER_LINKS = [
    { label: 'Tentang GMS', href: 'tentang.html' },
    { label: 'Kontak & nomor darurat', href: 'kontak.html' },
    { label: 'Kebijakan Privasi', href: 'kebijakan-privasi.html' },
    { label: 'Syarat & Ketentuan', href: 'syarat-ketentuan.html' }
  ];

  var page = document.body.getAttribute('data-page') || '';

  /* ---------- Helper bersama ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var storeOk = (function () {
    try {
      localStorage.setItem('gms-test', '1');
      localStorage.removeItem('gms-test');
      return true;
    } catch (e) {
      return false;
    }
  })();

  var store = {
    ok: storeOk,
    get: function (key, fallback) {
      if (!storeOk) return fallback;
      try {
        var raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      if (!storeOk) return false;
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        return false;
      }
    },
    remove: function (key) {
      if (storeOk) localStorage.removeItem(key);
    }
  };

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function isoDate(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function parseDate(iso) {
    var p = String(iso).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function formatDate(d, opts) {
    return d.toLocaleDateString('id-ID', opts || { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function weekDays(ref) {
    var start = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    var days = [];
    for (var i = 0; i < 7; i++) {
      days.push(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
    }
    return days;
  }

  /* Menghubungkan grup chip toggle tunggal (aria-pressed). */
  function chipGroup(root, onChange) {
    var chips = root.querySelectorAll('[data-value]');
    function set(value) {
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', String(c.getAttribute('data-value') === value));
      });
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var value = c.getAttribute('data-value');
        var already = c.getAttribute('aria-pressed') === 'true';
        var next = already && root.hasAttribute('data-optional') ? '' : value;
        set(next);
        onChange(next);
      });
    });
    return { set: set };
  }

  window.GMS = {
    esc: esc,
    store: store,
    isoDate: isoDate,
    parseDate: parseDate,
    formatDate: formatDate,
    weekDays: weekDays,
    chipGroup: chipGroup
  };

  /* ---------- Template ---------- */
  function navHTML() {
    var items = NAV.map(function (n) {
      var on = n.key === page;
      return '<li><a href="' + n.href + '"' + (on ? ' aria-current="page"' : '') + '>' +
        '<span class="ms" aria-hidden="true">' + n.icon + '</span><span>' + n.label + '</span></a></li>';
    }).join('');
    return '<nav class="site-nav" aria-label="Navigasi utama"><ul>' + items + '</ul></nav>';
  }

  function headerHTML() {
    return '' +
      '<a class="skip-link" href="#main">Lewati ke konten utama</a>' +
      '<header class="site-header">' +
        '<div class="container site-header__inner">' +
          '<a href="index.html" class="brand" aria-label="Garda Muda Sehat, ke Beranda">' +
            '<img src="' + LOGO_SRC + '" alt="" width="36" height="36" fetchpriority="high">' +
            '<span class="brand__name">Garda Muda Sehat</span>' +
          '</a>' +
          navHTML() +
          '<div class="header-actions">' +
            '<a href="kontak.html#darurat" class="icon-btn icon-btn--danger" aria-label="Nomor darurat 112 dan 119">' +
              '<span class="ms ms-fill" aria-hidden="true">emergency</span><span class="lbl">Darurat</span>' +
            '</a>' +
            '<a href="index.html#topik" class="icon-btn" aria-label="Ganti topik">' +
              '<span class="ms" aria-hidden="true">swap_horiz</span><span class="lbl">Topik</span>' +
            '</a>' +
            '<a href="' + QUICK_EXIT_URL + '" id="quick-exit" class="icon-btn quick-exit" ' +
              'aria-label="Keluar cepat dari situs ini. Pintasan: tekan Esc dua kali" aria-keyshortcuts="Escape Escape">' +
              '<span class="ms" aria-hidden="true">logout</span>' +
              '<span class="lbl">Keluar cepat</span><kbd aria-hidden="true">(Esc 2x)</kbd>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</header>';
  }

  function footerHTML() {
    var links = FOOTER_LINKS.map(function (l) {
      return '<li><a href="' + l.href + '">' + l.label + '</a></li>';
    }).join('');
    var nav = NAV.map(function (n) {
      return '<li><a href="' + n.href + '">' + n.label + '</a></li>';
    }).join('');
    return '' +
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="site-footer__grid">' +
            '<div class="stack-sm">' +
              '<h2>Garda Muda Sehat</h2>' +
              '<p>Situs edukasi kesehatan untuk remaja 12-21 tahun. Informasi di sini bersifat umum dan bukan pengganti pemeriksaan tenaga kesehatan.</p>' +
              '<p>Keadaan darurat: hubungi <a href="tel:112"><strong>112</strong></a> atau <a href="tel:119"><strong>119</strong></a>.</p>' +
            '</div>' +
            '<div><h2>Jelajahi</h2><ul>' + nav + '</ul></div>' +
            '<div><h2>Informasi</h2><ul>' + links + '</ul></div>' +
          '</div>' +
          '<p class="site-footer__note small">Konten artikel belum ditinjau tenaga kesehatan. ' +
            'Tekan <kbd>Esc</kbd> dua kali kapan saja untuk keluar cepat.</p>' +
        '</div>' +
      '</footer>';
  }

  /* ---------- Quick Exit ---------- */
  function quickExit(e) {
    if (e) e.preventDefault();
    window.location.replace(QUICK_EXIT_URL);
  }

  function mount() {
    var h = document.getElementById('app-header');
    var f = document.getElementById('app-footer');
    if (h) h.outerHTML = headerHTML();
    if (f) f.outerHTML = footerHTML();
    document.body.classList.add('has-bottom-nav');

    var q = document.getElementById('quick-exit');
    if (q) q.addEventListener('click', quickExit);
  }

  var lastEsc = 0;
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var now = Date.now();
    if (now - lastEsc < ESC_WINDOW_MS) quickExit();
    lastEsc = now;
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();