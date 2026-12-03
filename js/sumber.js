(function () {
  'use strict';

  var G = window.GMS;
  var A = window.GMS_ARTIKEL;
  var S = window.SUMBER_ARTIKEL;
  var wrap = document.getElementById('sumber-isi');
  var daftar = document.getElementById('sumber-daftar');
  var none = document.getElementById('sumber-tidak-ada');
  var gagal = document.getElementById('sumber-gagal');
  var more = document.getElementById('baca-juga-wrap');
  var back = document.getElementById('sumber-kembali');
  var slug = new URLSearchParams(location.search).get('slug');

  if (!A || !A.ok || !S) {
    wrap.hidden = true;
    more.hidden = true;
    gagal.hidden = false;
    return;
  }

  /* Jika dibuka tanpa ?slug=, tampilkan daftar seluruh sumber informasi artikel. */
  if (!slug) {
    wrap.hidden = true;
    daftar.hidden = false;
    document.title = 'Daftar Sumber Informasi | Plasterine';

    var cards = ARTIKEL.map(function (item) {
      var srcItem = S[item.slug];
      if (!srcItem) return '';
      var kat = A.kategori(item);
      var tglItem = G.formatDate(G.parseDate(srcItem.dibuat));
      return (
        '<a href="sumber.html?slug=' + encodeURIComponent(item.slug) + '" class="card stack-sm source-list-card">' +
        '<div class="row">' +
        '<span class="badge badge--' + kat.tone + '">' + G.esc(kat.label) + '</span>' +
        '<span class="muted small">' + srcItem.menit + ' mnt baca</span>' +
        '</div>' +
        '<h2>' + G.esc(item.judul) + '</h2>' +
        '<p class="muted small">Penulis: <strong>' + G.esc(srcItem.dokter) + '</strong> &middot; Dibuat ' + tglItem + '</p>' +
        '</a>'
      );
    }).join('');

    daftar.innerHTML =
      '<header class="page-intro">' +
      '<h1>Sumber Informasi Artikel</h1>' +
      '<p class="lead">Penjelasan medis yang lebih lengkap, profil dokter penulis, tanggal pembuatan, dan rujukan untuk setiap artikel di Plasterine.</p>' +
      '</header>' +
      '<div class="stack">' + cards + '</div>';
    return;
  }

  var art = ARTIKEL.filter(function (x) { return x.slug === slug; })[0];
  var src = art ? S[art.slug] : null;
  if (!art || !src) {
    wrap.hidden = true;
    none.hidden = false;
    document.title = 'Sumber informasi tidak ditemukan | Plasterine';
    return;
  }

  if (back) {
    back.href = 'baca.html?slug=' + encodeURIComponent(art.slug);
    back.innerHTML = '<span class="ms" aria-hidden="true">arrow_back</span>Kembali ke artikel ringkas';
  }

  var k = A.kategori(art);
  var tgl = G.formatDate(G.parseDate(src.dibuat));

  document.title = 'Sumber Informasi: ' + art.judul + ' | Plasterine';
  var desc = document.querySelector('meta[name="description"]');
  if (desc) {
    desc.setAttribute('content', 'Penjelasan lengkap oleh ' + src.dokter + ' (' + tgl + '): ' + art.ringkasan);
  }

  var rujukanItems = (src.rujukan || []).map(function (r) {
    return '<li>' + G.esc(r) + '</li>';
  }).join('');

  wrap.innerHTML =
    '<header class="stack">' +
    '<div class="row">' +
    '<span class="badge badge--' + k.tone + '">' + G.esc(k.label) + '</span>' +
    '<span class="badge badge--green"><span class="ms" aria-hidden="true">task_alt</span>Sumber informasi lengkap</span>' +
    '<span class="muted small">' + src.menit + ' mnt baca</span>' +
    '</div>' +
    '<h1>' + G.esc(art.judul) + '</h1>' +
    '<p class="lead">' + G.esc(art.ringkasan) + '</p>' +
    '<div class="card card--soft source-meta" aria-label="Informasi penulis dan tanggal pembuatan">' +
    '<div class="source-meta__item">' +
    '<span class="ms text-blue" aria-hidden="true">local_hospital</span>' +
    '<div>' +
    '<span class="source-meta__label">Penulis</span>' +
    '<strong>' + G.esc(src.dokter) + '</strong>' +
    '<span class="muted small">' + G.esc(src.spesialisasi) + '</span>' +
    '</div>' +
    '</div>' +
    '<div class="source-meta__item">' +
    '<span class="ms text-blue" aria-hidden="true">calendar_month</span>' +
    '<div>' +
    '<span class="source-meta__label">Dibuat</span>' +
    '<strong><time datetime="' + G.esc(src.dibuat) + '">' + tgl + '</time></strong>' +
    '<span class="muted small">Artikel penjelasan lengkap</span>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</header>' +
    '<div class="prose">' + src.isi + '</div>' +
    '<aside class="card card--blue stack-sm" aria-label="Rujukan medis">' +
    '<h2 class="card-title"><span class="ms" aria-hidden="true">menu_book</span>Rujukan Medis</h2>' +
    '<ul class="source-refs">' + rujukanItems + '</ul>' +
    '</aside>' +
    '<div class="row">' +
    '<a class="btn btn-outline" href="baca.html?slug=' + encodeURIComponent(art.slug) + '"><span class="ms" aria-hidden="true">arrow_back</span>Baca versi ringkas</a>' +
    '<a class="btn btn-primary" href="faskes.html"><span class="ms" aria-hidden="true">local_hospital</span>Cari faskes ramah remaja</a>' +
    '</div>' +
    '<p class="muted small">Materi di halaman sumber informasi ini disusun untuk edukasi kesehatan remaja secara umum dan tidak menggantikan pemeriksaan langsung oleh dokter.</p>';
})();
