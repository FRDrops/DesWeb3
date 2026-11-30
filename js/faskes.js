/* ============================================================
   GMS - faskes.js
   Daftar faskes (js/faskes-data.js) dengan filter, pencarian,
   jarak dari lokasi pengguna (opsional, tidak disimpan), radius,
   status buka menurut jadwal, detail, dan peta Google Maps yang
   dimuat hanya bila pengguna memintanya.
   ============================================================ */
(function () {
  'use strict';

  var G = window.GMS;
  var list = document.getElementById('facility-list');
  var countEl = document.getElementById('facility-count');
  var errorBox = document.getElementById('facility-error');

  if (typeof FASKES === 'undefined' || !Array.isArray(FASKES)) {
    list.hidden = true;
    errorBox.hidden = false;
    return;
  }

  var JENIS = { pkpr: 'Puskesmas', rs: 'Rumah sakit' };
  var LAYANAN = { pkpr: 'PKPR', konseling: 'Konseling', gizi: 'Gizi', reproduksi: 'Kesehatan reproduksi', jiwa: 'Kesehatan jiwa', ugd: 'UGD' };
  var HARI = ['', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  var chips = document.querySelectorAll('#filter-chips .chip');
  var search = document.getElementById('search-input');
  var radius = document.getElementById('radius-select');
  var locBtn = document.getElementById('btn-detect-loc');
  var locStatus = document.getElementById('loc-status');
  var empty = document.getElementById('facility-empty');
  var mapBox = document.getElementById('map-box');
  var mapBtn = document.getElementById('map-load');
  var mapLink = document.getElementById('map-open');
  var nearbyLink = document.getElementById('nearby-link');

  var state = { filter: 'all', kata: '', radius: 'all', pos: null, mapQuery: 'puskesmas Jakarta Selatan' };

  function cocokFilter(f, key) {
    if (key === 'all') return true;
    if (key === 'konseling') return f.layanan.indexOf('konseling') > -1;
    return f.jenis === key;
  }

  chips.forEach(function (c) {
    var key = c.getAttribute('data-filter');
    var n = FASKES.filter(function (f) { return cocokFilter(f, key); }).length;
    c.querySelector('.count').textContent = '(' + n + ')';
  });

  function jarakKm(a, b) {
    var R = 6371;
    var rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad;
    var dLng = (b.lng - a.lng) * rad;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }

  function menit(hhmm) {
    var p = hhmm.split(':');
    return +p[0] * 60 + +p[1];
  }

  function statusBuka(f) {
    var now = new Date();
    var hari = now.getDay() === 0 ? 7 : now.getDay();
    var m = now.getHours() * 60 + now.getMinutes();
    var buka = f.jadwal.some(function (j) {
      return j.hari.indexOf(hari) > -1 && m >= menit(j.buka) && m < menit(j.tutup);
    });
    return buka;
  }

  function teksJadwal(f) {
    return f.jadwal.map(function (j) {
      var hari = j.hari.length === 7 ? 'Setiap hari' :
        (j.hari.length > 1 ? HARI[j.hari[0]] + '-' + HARI[j.hari[j.hari.length - 1]] : HARI[j.hari[0]]);
      var jam = j.buka === '00:00' && j.tutup === '24:00' ? '24 jam' : j.buka.replace(':', '.') + '-' + j.tutup.replace(':', '.');
      return hari + ' ' + jam;
    }).join('; ');
  }

  function kartu(f) {
    var buka = statusBuka(f);
    var tujuan = encodeURIComponent(f.nama + ', ' + f.area);
    var jarak = state.pos ? '<span class="f-card__dist">&plusmn; ' + f.jarak.toFixed(1).replace('.', ',') + ' km<br><span class="muted small">garis lurus</span></span>' : '';
    return '<article class="card f-card" data-id="' + f.id + '">' +
      '<div class="f-card__top"><div class="stack-sm">' +
        '<div class="row">' +
          '<span class="badge badge--blue">' + JENIS[f.jenis] + '</span>' +
          (f.terverifikasi ? '' : '<span class="badge badge--amber"><span class="ms" aria-hidden="true">pending</span>Data contoh, belum terverifikasi</span>') +
        '</div>' +
        '<h3>' + G.esc(f.nama) + '</h3>' +
        '<p class="muted small">' + G.esc(f.area) + '</p>' +
      '</div>' + jarak + '</div>' +
      '<dl>' +
        '<dt>Jadwal</dt><dd>' + teksJadwal(f) + ' <span class="badge ' + (buka ? 'badge--green' : '') + '">' + (buka ? 'Buka sekarang' : 'Tutup sekarang') + '</span><br><span class="small muted">menurut jadwal contoh</span></dd>' +
        '<dt>Layanan</dt><dd>' + f.layanan.map(function (l) { return LAYANAN[l]; }).join(', ') + ' <span class="small muted">(perlu konfirmasi)</span></dd>' +
      '</dl>' +
      '<div class="row">' +
        '<a class="btn btn-primary" href="https://www.google.com/maps/dir/?api=1&destination=' + tujuan + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="ms" aria-hidden="true">directions</span>Petunjuk arah<span class="visually-hidden"> ke ' + G.esc(f.nama) + ' di Google Maps (tab baru)</span></a>' +
        '<button type="button" class="btn btn-outline" data-map="' + G.esc(f.nama + ', ' + f.area) + '"><span class="ms" aria-hidden="true">map</span>Lihat di peta</button>' +
        '<button type="button" class="btn btn-outline" aria-expanded="false" aria-controls="detail-' + f.id + '" data-toggle><span class="ms" aria-hidden="true">info</span>Detail</button>' +
      '</div>' +
      '<div class="card card--soft" id="detail-' + f.id + '" hidden>' +
        '<h4>Sebelum berkunjung</h4><ul>' + f.syarat.map(function (s) { return '<li>' + G.esc(s) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
    '</article>';
  }

  function render() {
    var data = FASKES.map(function (f) {
      var copy = Object.assign({}, f);
      if (state.pos) copy.jarak = jarakKm(state.pos, f);
      return copy;
    }).filter(function (f) {
      var teks = (f.nama + ' ' + f.area + ' ' + f.layanan.map(function (l) { return LAYANAN[l]; }).join(' ')).toLowerCase();
      var dalamRadius = !state.pos || state.radius === 'all' || f.jarak <= parseFloat(state.radius);
      return cocokFilter(f, state.filter) && (!state.kata || teks.indexOf(state.kata) > -1) && dalamRadius;
    });
    if (state.pos) data.sort(function (a, b) { return a.jarak - b.jarak; });

    list.innerHTML = data.map(kartu).join('');
    empty.hidden = data.length > 0;
    countEl.textContent = data.length + ' dari ' + FASKES.length + ' faskes' + (state.pos ? ', diurutkan dari yang terdekat' : '');
  }

  function setMap(q) {
    state.mapQuery = q;
    var ll = state.pos ? '&ll=' + state.pos.lat + ',' + state.pos.lng : '';
    mapLink.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
    var frame = mapBox.querySelector('iframe');
    if (frame) frame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + ll + '&z=14&output=embed';
  }

  function loadMap() {
    mapBox.innerHTML = '<iframe title="Peta Google Maps: ' + G.esc(state.mapQuery) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
    setMap(state.mapQuery);
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      state.filter = c.getAttribute('data-filter');
      chips.forEach(function (b) { b.setAttribute('aria-pressed', String(b === c)); });
      render();
    });
  });

  search.addEventListener('input', function () {
    state.kata = search.value.toLowerCase().trim();
    render();
  });
  search.closest('form').addEventListener('submit', function (e) { e.preventDefault(); });

  radius.addEventListener('change', function () {
    state.radius = radius.value;
    render();
  });

  document.getElementById('facility-reset').addEventListener('click', function () {
    state.filter = 'all';
    state.kata = '';
    state.radius = 'all';
    search.value = '';
    radius.value = 'all';
    chips.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === 'all')); });
    render();
    search.focus();
  });

  list.addEventListener('click', function (e) {
    var tgl = e.target.closest('[data-toggle]');
    if (tgl) {
      var open = tgl.getAttribute('aria-expanded') === 'true';
      tgl.setAttribute('aria-expanded', String(!open));
      document.getElementById(tgl.getAttribute('aria-controls')).hidden = open;
      return;
    }
    var mapBtnCard = e.target.closest('[data-map]');
    if (mapBtnCard) {
      state.mapQuery = mapBtnCard.getAttribute('data-map');
      if (!mapBox.querySelector('iframe')) loadMap();
      else setMap(state.mapQuery);
      mapBox.scrollIntoView({ block: 'nearest' });
    }
  });

  mapBtn.addEventListener('click', loadMap);

  locBtn.addEventListener('click', function () {
    if (!('geolocation' in navigator)) {
      locStatus.className = 'notice notice--error';
      locStatus.innerHTML = '<span class="ms" aria-hidden="true">location_off</span><p>Browser ini tidak mendukung lokasi. Kamu tetap bisa mencari dengan kata kunci.</p>';
      return;
    }
    locBtn.disabled = true;
    locStatus.className = 'notice notice--info';
    locStatus.innerHTML = '<span class="spinner" aria-hidden="true"></span><p>Mencari lokasimu...</p>';
    navigator.geolocation.getCurrentPosition(function (p) {
      state.pos = { lat: p.coords.latitude, lng: p.coords.longitude };
      locBtn.disabled = false;
      radius.disabled = false;
      locStatus.className = 'notice notice--ok';
      locStatus.innerHTML = '<span class="ms" aria-hidden="true">my_location</span><p>Lokasi ditemukan. Jarak dihitung di perangkatmu dan tidak disimpan.</p>';
      nearbyLink.href = 'https://www.google.com/maps/search/puskesmas/@' + state.pos.lat + ',' + state.pos.lng + ',14z';
      state.mapQuery = 'puskesmas';
      if (mapBox.querySelector('iframe')) setMap('puskesmas');
      render();
    }, function (err) {
      locBtn.disabled = false;
      locStatus.className = 'notice notice--error';
      locStatus.innerHTML = '<span class="ms" aria-hidden="true">location_off</span><p>' +
        (err.code === 1 ? 'Izin lokasi ditolak.' : 'Lokasi tidak bisa didapat.') +
        ' Kamu tetap bisa mencari dengan nama atau wilayah.</p>';
    }, { timeout: 10000, maximumAge: 60000 });
  });

  render();
})();