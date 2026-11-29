/* ============================================================
   GMS - layout.js
   Menyisipkan HEADER & BOTTOM NAV yang sama ke semua halaman.
   Pakai di halaman:
     <body data-page="beranda|artikel|konsultasi|faskes">
       <div id="app-header"></div>
       <main id="main"> ... </main>
       <div id="app-nav"></div>
   Mau ubah menu / logo / nomor bantuan? Cukup edit file ini.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Pengaturan (edit di sini) ---------- */
  var LOGO_SRC = 'img/gms-logo.png'; // simpan logo di folder img/
  var LOGO_FALLBACK =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCdzuN8Y0SKaiXNz1Fave3VunLajtJnlI7V-X6fleLuvFLL6A-uXbPaVQYLrXpDQ7KisHOavM1L8Rq9L4849w-_BHy3fNowdGWiaWjPmpBLrs4S6IBteL60bP1bCZN3yL4o9xeeWHajDsdZvEMZNP6DnsO4m43hyjWiBXKJdOMFpRoehuncN5yDI60RSf2w1vHvLG2KfkR-9pYaqc15WtCTUDYeA5Drm3pCLjERgf0ktamz-8LeQxuS';
  var HOTLINE = 'tel:119,8';            // koma = jeda, lalu tekan ext 8 (verifikasi nomor sebelum rilis)
  var QUICK_EXIT_URL = 'https://www.google.com';

  var NAV = [
    { key: 'beranda',    label: 'Beranda',    icon: 'home',           href: 'index.html' },
    { key: 'artikel',    label: 'Artikel',    icon: 'menu_book',      href: 'artikel.html' },
    { key: 'konsultasi', label: 'Konsultasi', icon: 'chat',           href: 'konsultasi.html' },
    { key: 'faskes',     label: 'Faskes',     icon: 'local_hospital', href: 'faskes.html' }
  ];

  var page = document.body.getAttribute('data-page') || 'beranda';

  /* ---------- Template ---------- */
  function headerHTML() {
    return '' +
    '<a class="skip-link" href="#main">Lewati ke konten utama</a>' +
    '<header class="fixed top-0 w-full z-50 pt-safe bg-surface/90 backdrop-blur-xl border-b border-surface-container">' +
      '<div class="h-16 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto flex items-center justify-between gap-space-sm">' +
        '<a href="index.html" class="flex items-center gap-space-sm min-w-0" aria-label="Garda Muda Sehat - ke Beranda">' +
          '<img alt="" class="h-8 w-auto object-contain shrink-0" src="' + LOGO_SRC + '" onerror="this.onerror=null;this.src=\'' + LOGO_FALLBACK + '\'">' +
          '<span class="font-headline text-lg text-primary tracking-tight leading-tight font-bold truncate">Garda Muda Sehat</span>' +
        '</a>' +
        '<div class="flex items-center gap-2 shrink-0">' +
          '<a href="' + HOTLINE + '" title="Butuh Bantuan Cepat" ' +
             'class="gms-touch h-11 px-3 rounded-full bg-error-container text-on-error-container inline-flex items-center gap-1.5 text-xs font-bold hover:opacity-90 transition-all">' +
            '<span aria-hidden="true" class="material-symbols-outlined text-[18px] text-error" style="font-variation-settings:\'FILL\' 1;">emergency</span>' +
            '<span>Bantuan</span>' +
          '</a>' +
          '<a href="index.html#section-topik" aria-label="Ganti topik" title="Ganti topik" ' +
             'class="gms-touch w-11 h-11 rounded-full bg-surface-container-high text-on-surface-variant inline-flex items-center justify-center hover:bg-surface-container-highest transition-all">' +
            '<span aria-hidden="true" class="material-symbols-outlined text-[20px]">swap_horiz</span>' +
          '</a>' +
          '<a href="' + QUICK_EXIT_URL + '" id="quick-exit" aria-label="Keluar cepat dari website" title="Keluar cepat (tekan Esc dua kali)" ' +
             'class="gms-touch w-11 h-11 rounded-full bg-primary text-on-primary inline-flex items-center justify-center hover:opacity-90 transition-opacity">' +
            '<span aria-hidden="true" class="material-symbols-outlined text-[20px]">close</span>' +
          '</a>' +
        '</div>' +
      '</div>' +
    '</header>';
  }

  function navHTML() {
    var items = NAV.map(function (n) {
      var on = n.key === page;
      return '<a href="' + n.href + '"' + (on ? ' aria-current="page"' : '') +
        ' class="flex flex-col items-center justify-center py-1 gap-1 min-h-[48px] min-w-[64px] transition-colors ' +
        (on ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary') + '">' +
        '<span aria-hidden="true" class="material-symbols-outlined text-[24px]"' +
        (on ? ' style="font-variation-settings:\'FILL\' 1;"' : '') + '>' + n.icon + '</span>' +
        '<span class="text-xs leading-tight font-medium">' + n.label + '</span></a>';
    }).join('');
    return '<nav aria-label="Navigasi utama" class="fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-md border-t border-surface-container shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe">' +
      '<div class="max-w-5xl mx-auto px-4 py-2 flex items-center justify-around">' + items + '</div></nav>';
  }

  /* ---------- Pasang ---------- */
  function mount() {
    var h = document.getElementById('app-header');
    var n = document.getElementById('app-nav');
    if (h) h.outerHTML = headerHTML();
    if (n) n.outerHTML = navHTML();

    /* Quick Exit: ganti riwayat (replace) supaya tombol Back tidak kembali ke sini */
    function keluar(e) { if (e) e.preventDefault(); window.location.replace(QUICK_EXIT_URL); }
    var q = document.getElementById('quick-exit');
    if (q) q.addEventListener('click', keluar);
    var lastEsc = 0;
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var now = Date.now();
      if (now - lastEsc < 600) keluar();
      lastEsc = now;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
