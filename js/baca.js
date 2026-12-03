
(function () {
  'use strict';

  var G = window.GMS;
  var A = window.GMS_ARTIKEL;
  var wrap = document.getElementById('artikel-isi');
  var none = document.getElementById('artikel-tidak-ada');
  var gagal = document.getElementById('artikel-gagal');
  var more = document.getElementById('baca-juga-wrap');
  var slug = new URLSearchParams(location.search).get('slug');

  if (!A || !A.ok) {
    wrap.hidden = true;
    more.hidden = true;
    gagal.hidden = false;
    return;
  }

  var art = ARTIKEL.filter(function (x) { return x.slug === slug; })[0];
  if (!art) {
    wrap.hidden = true;
    none.hidden = false;
    document.title = 'Artikel tidak ditemukan | Plasterine';
    return;
  }

  var k = A.kategori(art);
  var tgl = G.formatDate(G.parseDate(art.tanggal));
  var sumberUrl = 'sumber.html?slug=' + encodeURIComponent(art.slug);
  var sumberBadge =
    '<a class="badge badge--blue badge--link" href="' + sumberUrl + '">' +
    '<span class="ms" aria-hidden="true">article</span>' +
    '<span>Sumber informasi</span>' +
    '<span class="ms" aria-hidden="true">arrow_forward</span>' +
    '</a>';

  document.title = art.judul + ' | Plasterine';
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', art.ringkasan);

  var foto = art.gambar
    ? '<figure class="article-cover"><img src="' + G.esc(art.gambar) + '" alt="' + G.esc(art.altGambar || art.judul) + '" decoding="async"></figure>'
    : '';

  wrap.innerHTML =
    '<header class="stack">' +
    '<div class="row"><span class="badge badge--' + k.tone + '">' + G.esc(k.label) + '</span>' +
    '<span class="muted small">' + art.menit + ' mnt baca &middot; <time datetime="' + art.tanggal + '">' + tgl + '</time></span></div>' +
    '<h1>' + G.esc(art.judul) + '</h1>' +
    '<p class="lead">' + G.esc(art.ringkasan) + '</p>' +
    '<div>' + sumberBadge + '</div>' +
    '</header>' +
    foto +
    '<div class="prose">' + art.isi + '</div>' +
    '<aside class="card card--blue" aria-label="Ringkasan">' +
    '<h2 class="card-title"><span class="ms" aria-hidden="true">lightbulb</span>Intinya</h2>' +
    '<p>' + G.esc(art.intinya) + '</p>' +
    '</aside>' +
    '<p class="muted small">Informasi ini untuk edukasi umum dan bukan pengganti pemeriksaan tenaga kesehatan. ' +
    'Baca penjelasan lebih lengkap, penulis dokter, dan rujukan medis di <a href="' + sumberUrl + '">halaman sumber informasi</a>.</p>';
})();