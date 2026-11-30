/* ============================================================
   GMS - baca.js
   Menampilkan satu artikel berdasarkan ?slug= dari ARTIKEL.
   Dimuat setelah artikel-data.js dan artikel.js.
   ============================================================ */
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
    document.title = 'Artikel tidak ditemukan | Garda Muda Sehat';
    return;
  }

  var k = A.kategori(art);
  var tgl = G.formatDate(G.parseDate(art.tanggal));
  var t = art.tinjauan;
  var tinjauan = t
    ? '<span class="badge badge--green"><span class="ms" aria-hidden="true">task_alt</span>Ditinjau ' + G.esc(t.nama) + ' (' + G.esc(t.peran) + ')</span>'
    : '<span class="badge badge--amber"><span class="ms" aria-hidden="true">pending</span>Belum ditinjau tenaga kesehatan</span>';

  document.title = art.judul + ' | Garda Muda Sehat';
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', art.ringkasan);

  wrap.innerHTML =
    '<header class="stack">' +
      '<div class="row"><span class="badge badge--' + k.tone + '">' + G.esc(k.label) + '</span>' +
      '<span class="muted small">' + art.menit + ' mnt baca &middot; <time datetime="' + art.tanggal + '">' + tgl + '</time></span></div>' +
      '<h1>' + G.esc(art.judul) + '</h1>' +
      '<p class="lead">' + G.esc(art.ringkasan) + '</p>' +
      '<div>' + tinjauan + '</div>' +
    '</header>' +
    '<div class="prose">' + art.isi + '</div>' +
    '<aside class="card card--blue" aria-label="Ringkasan">' +
      '<h2 class="card-title"><span class="ms" aria-hidden="true">lightbulb</span>Intinya</h2>' +
      '<p>' + G.esc(art.intinya) + '</p>' +
    '</aside>' +
    '<p class="muted small">Informasi ini untuk edukasi umum dan bukan pengganti pemeriksaan tenaga kesehatan. ' +
      'Rujukan klinis untuk artikel ini belum dicantumkan dan akan ditambahkan setelah proses tinjauan.</p>';
})();