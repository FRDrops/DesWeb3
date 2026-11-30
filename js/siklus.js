/* ============================================================
   GMS - siklus.js
   Tracker haid di remaja-putri.html. Semua perkiraan dihitung
   dari tanggal mulai haid terakhir, panjang siklus, dan lama haid
   yang diisi pengguna. Data hanya disimpan di localStorage
   perangkat ini (kunci "gms-siklus" & "gms-siklus-log").
   ============================================================ */
(function () {
  'use strict';

  var root = document.getElementById('cycle-tracker');
  if (!root) return;

  var G = window.GMS;
  var KEY = 'gms-siklus';
  var LOG_KEY = 'gms-siklus-log';
  var DAY = 86400000;
  var LABEL = {
    flow: { ringan: 'Ringan', sedang: 'Sedang', deras: 'Deras', flek: 'Flek' },
    kram: { tidak: 'Tidak kram', ringan: 'Kram ringan', berat: 'Butuh istirahat' },
    mood: { senang: 'Senang', sensitif: 'Sensitif', lelah: 'Lelah', kembung: 'Kembung' }
  };

  var form = document.getElementById('siklus-form');
  var inStart = document.getElementById('haid-terakhir');
  var inSiklus = document.getElementById('panjang-siklus');
  var inLama = document.getElementById('lama-haid');
  var formMsg = document.getElementById('siklus-pesan');
  var pengaturan = document.getElementById('siklus-pengaturan');
  var kosong = document.getElementById('siklus-kosong');
  var hasil = document.getElementById('siklus-hasil');
  var minggu = document.getElementById('siklus-minggu');
  var logStatus = document.getElementById('log-status');
  var riwayat = document.getElementById('log-riwayat');
  var today = new Date();
  today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  var todayIso = G.isoDate(today);

  inStart.max = todayIso;

  function hitung(cfg) {
    var start = G.parseDate(cfg.start);
    var diff = Math.round((today - start) / DAY);
    var putaran = Math.floor(diff / cfg.siklus);
    var mulaiSiklus = new Date(start.getTime() + putaran * cfg.siklus * DAY);
    var hari = diff - putaran * cfg.siklus + 1;
    var berikut = new Date(mulaiSiklus.getTime() + cfg.siklus * DAY);
    var ov = cfg.siklus - 14;
    var fase;
    if (hari <= cfg.lama) fase = { nama: 'Masa haid', ket: 'Istirahat cukup, ganti pembalut teratur, dan kompres hangat bila kram.' };
    else if (hari < ov - 1) fase = { nama: 'Fase folikular', ket: 'Sebagian orang merasa energinya mulai naik di fase ini.' };
    else if (hari <= ov + 1) fase = { nama: 'Sekitar ovulasi (perkiraan)', ket: 'Sebagian orang merasakan keputihan lebih bening dan licin di sekitar waktu ini.' };
    else fase = { nama: 'Fase luteal', ket: 'Menjelang haid, sebagian orang mengalami gejala PMS seperti kembung atau lebih sensitif.' };
    return { hari: hari, putaran: putaran, mulaiSiklus: mulaiSiklus, berikut: berikut, sisa: Math.round((berikut - today) / DAY), fase: fase };
  }

  function isPeriod(d, cfg, h) {
    var starts = [h.mulaiSiklus, h.berikut];
    return starts.some(function (s) {
      var off = Math.round((d - s) / DAY);
      return off >= 0 && off < cfg.lama;
    });
  }

  function paintStatus() {
    var cfg = G.store.get(KEY, null);
    kosong.hidden = !!cfg;
    hasil.hidden = !cfg;
    pengaturan.open = !cfg;
    if (!cfg) {
      minggu.innerHTML = '';
      return;
    }
    inStart.value = cfg.start;
    inSiklus.value = cfg.siklus;
    inLama.value = cfg.lama;

    var h = hitung(cfg);
    document.getElementById('siklus-hari').textContent = h.hari;
    document.getElementById('siklus-fase').textContent = h.fase.nama;
    document.getElementById('siklus-ket').textContent = h.fase.ket;
    document.getElementById('siklus-prediksi').innerHTML = 'Perkiraan haid berikutnya: <strong>' +
      G.formatDate(h.berikut, { weekday: 'long', day: 'numeric', month: 'long' }) + '</strong> (' +
      (h.sisa === 0 ? 'hari ini' : h.sisa + ' hari lagi') + ').';
    var lama = document.getElementById('siklus-lama');
    lama.hidden = h.putaran === 0;
    lama.textContent = 'Perkiraan ini memakai siklus berulang sejak ' + G.formatDate(G.parseDate(cfg.start)) +
      '. Perbarui tanggal saat haid berikutnya dimulai agar lebih tepat.';

    minggu.innerHTML = G.weekDays(today).map(function (d) {
      var cls = [];
      if (isPeriod(d, cfg, h)) cls.push('is-period');
      if (G.isoDate(d) === todayIso) cls.push('is-today');
      var label = G.formatDate(d, { weekday: 'long', day: 'numeric', month: 'long' }) +
        (cls.indexOf('is-period') > -1 ? ', perkiraan haid' : '') + (G.isoDate(d) === todayIso ? ', hari ini' : '');
      return '<li class="' + cls.join(' ') + '" aria-label="' + label + '">' +
        '<span aria-hidden="true">' + G.formatDate(d, { weekday: 'short' }) + '</span>' +
        '<b aria-hidden="true">' + d.getDate() + '</b><span class="dot" aria-hidden="true"></span></li>';
    }).join('');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var siklus = parseInt(inSiklus.value, 10);
    var lama = parseInt(inLama.value, 10);
    var err = '';
    if (!inStart.value) err = 'Isi tanggal mulai haid terakhir.';
    else if (inStart.value > todayIso) err = 'Tanggal tidak boleh setelah hari ini.';
    else if (!(siklus >= 21 && siklus <= 45)) err = 'Panjang siklus diisi antara 21 dan 45 hari.';
    else if (!(lama >= 2 && lama <= 10)) err = 'Lama haid diisi antara 2 dan 10 hari.';
    formMsg.className = err ? 'notice notice--error' : 'status';
    if (err) {
      formMsg.innerHTML = '<span class="ms" aria-hidden="true">error</span><p>' + err + '</p>';
      return;
    }
    var ok = G.store.set(KEY, { start: inStart.value, siklus: siklus, lama: lama });
    formMsg.textContent = ok ? 'Tersimpan di perangkat ini.' : 'Penyimpanan perangkat tidak tersedia. Perkiraan tidak bisa disimpan.';
    if (ok) paintStatus();
  });

  /* ---------- Catatan harian ---------- */
  var logs = G.store.get(LOG_KEY, {});
  var hariIni = logs[todayIso] || {};
  var groups = {};

  function paintRiwayat() {
    var tanggal = Object.keys(logs).sort().reverse().slice(0, 7);
    riwayat.innerHTML = tanggal.length ? tanggal.map(function (t) {
      var l = logs[t];
      var isi = ['flow', 'kram', 'mood'].filter(function (k) { return l[k]; })
        .map(function (k) { return LABEL[k][l[k]]; }).join(', ');
      return '<li><span>' + G.formatDate(G.parseDate(t), { weekday: 'short', day: 'numeric', month: 'short' }) + '</span><span class="muted">' + G.esc(isi) + '</span></li>';
    }).join('') : '<li class="muted">Belum ada catatan.</li>';
  }

  ['flow', 'kram', 'mood'].forEach(function (k) {
    groups[k] = G.chipGroup(root.querySelector('[data-log="' + k + '"]'), function (v) {
      if (v) hariIni[k] = v;
      else delete hariIni[k];
      if (Object.keys(hariIni).length) logs[todayIso] = hariIni;
      else delete logs[todayIso];
      var ok = G.store.set(LOG_KEY, logs);
      logStatus.textContent = ok ? 'Catatan hari ini tersimpan di perangkat ini.' : 'Penyimpanan perangkat tidak tersedia, catatan tidak disimpan.';
      paintRiwayat();
    });
    groups[k].set(hariIni[k] || '');
  });

  document.getElementById('hapus-siklus').addEventListener('click', function () {
    if (!window.confirm('Hapus semua data siklus dan catatan dari perangkat ini?')) return;
    G.store.remove(KEY);
    G.store.remove(LOG_KEY);
    logs = {};
    hariIni = {};
    Object.keys(groups).forEach(function (k) { groups[k].set(''); });
    form.reset();
    formMsg.className = 'status';
    formMsg.textContent = 'Semua data siklus dihapus dari perangkat ini.';
    paintStatus();
    paintRiwayat();
  });

  if (!G.store.ok) logStatus.textContent = 'Penyimpanan perangkat tidak tersedia, data tidak akan tersimpan.';
  paintStatus();
  paintRiwayat();
})();
