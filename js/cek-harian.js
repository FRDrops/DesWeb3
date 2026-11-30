/* ============================================================
   GMS - cek-harian.js
   Komponen "Cek Harian" (tidur, air, suasana hati) untuk
   <div data-cek-harian data-kasa="img/kasa-netral.png"></div>.
   Isian hari ini disimpan di localStorage perangkat ini
   (kunci "gms-cek-harian") dan bisa dihapus pengguna.
   ============================================================ */
(function () {
  'use strict';

  var G = window.GMS;
  var KEY = 'gms-cek-harian';
  var MOODS = [
    { v: 'semangat', label: 'Semangat', icon: 'sentiment_very_satisfied' },
    { v: 'tenang', label: 'Tenang', icon: 'spa' },
    { v: 'biasa', label: 'Biasa', icon: 'sentiment_neutral' },
    { v: 'lelah', label: 'Lelah', icon: 'battery_2_bar' },
    { v: 'cemas', label: 'Cemas', icon: 'sentiment_stressed' }
  ];

  function load() {
    var today = G.isoDate(new Date());
    var s = G.store.get(KEY, null);
    if (s && s.date === today) return s;
    return { date: today, sleep: 8, water: 0, mood: '' };
  }

  function saran(s) {
    var tidurKurang = s.sleep < 8;
    var airKurang = s.water < 6;
    if (!s.mood) return 'Pilih suasana hatimu dulu, lalu Kasa memberi saran sesuai isianmu.';
    if (s.mood === 'cemas') {
      return 'Terima kasih sudah jujur dengan perasaanmu. Coba <a href="baca.html?slug=grounding-stres-ujian">teknik tenang 5-4-3-2-1</a>, ' +
        'atau tuliskan yang kamu rasakan di <a href="konsultasi.html">Tanya Anonim</a> untuk dibawa ke orang yang kamu percaya. ' +
        'Jika kamu merasa tidak aman, hubungi <a href="tel:112">112</a>.';
    }
    if (s.mood === 'lelah') {
      return tidurKurang
        ? 'Kamu tidur ' + s.sleep + ' jam dan merasa lelah. Wajar kalau tubuhmu minta istirahat; coba tidur lebih awal malam ini.'
        : 'Tidurmu sudah ' + s.sleep + ' jam tapi masih lelah. Coba istirahat sejenak, makan teratur, dan minum air. Jika lelah terus berlanjut, ceritakan ke tenaga kesehatan.';
    }
    if (tidurKurang) return 'Suasana hatimu ' + s.mood + '. Tidurmu ' + s.sleep + ' jam; remaja umumnya butuh 8-10 jam, jadi coba tidur lebih awal malam ini.';
    if (airKurang) return 'Tidurmu sudah cukup. Baru ' + s.water + ' gelas air hari ini; bawa botol minum supaya lebih mudah menambah.';
    return 'Tidur dan minummu hari ini sudah baik. Pertahankan, ya!';
  }

  function render(root) {
    var id = 'cek-' + Math.random().toString(36).slice(2, 7);
    var kasa = root.getAttribute('data-kasa') || 'img/kasa-netral.png';
    root.innerHTML =
      '<div class="stack">' +
        '<div class="field">' +
          '<label for="' + id + '-sleep">Tidur semalam: <output id="' + id + '-sleep-out" class="text-blue"></output></label>' +
          '<input id="' + id + '-sleep" class="range" type="range" min="3" max="12" step="0.5" aria-describedby="' + id + '-sleep-hint">' +
          '<p class="hint" id="' + id + '-sleep-hint">Remaja umumnya butuh sekitar 8-10 jam tidur.</p>' +
        '</div>' +
        '<div class="row-between">' +
          '<span class="label" id="' + id + '-water-lbl"><strong>Air putih hari ini</strong> <span class="muted small">(gelas)</span></span>' +
          '<div class="stepper" role="group" aria-labelledby="' + id + '-water-lbl">' +
            '<button type="button" data-step="-1" aria-label="Kurangi satu gelas"><span class="ms" aria-hidden="true">remove</span></button>' +
            '<output aria-live="polite" data-water></output>' +
            '<button type="button" data-step="1" aria-label="Tambah satu gelas"><span class="ms" aria-hidden="true">add</span></button>' +
          '</div>' +
        '</div>' +
        '<fieldset><legend>Suasana hatimu hari ini</legend>' +
          '<div class="chips" data-moods>' +
            MOODS.map(function (m) {
              return '<button type="button" class="chip" data-value="' + m.v + '" aria-pressed="false">' +
                '<span class="ms" aria-hidden="true">' + m.icon + '</span>' + m.label + '</button>';
            }).join('') +
          '</div>' +
        '</fieldset>' +
        '<div class="kasa-say">' +
          '<img src="' + kasa + '" alt="" width="56" height="56" loading="lazy" decoding="async">' +
          '<p aria-live="polite" data-saran></p>' +
        '</div>' +
        '<div class="row-between">' +
          '<p class="status" role="status" data-status></p>' +
          '<button type="button" class="btn btn-outline" data-reset><span class="ms" aria-hidden="true">delete</span>Hapus isian hari ini</button>' +
        '</div>' +
      '</div>';

    var s = load();
    var sleep = root.querySelector('#' + id + '-sleep');
    var sleepOut = root.querySelector('#' + id + '-sleep-out');
    var waterOut = root.querySelector('[data-water]');
    var saranEl = root.querySelector('[data-saran]');
    var statusEl = root.querySelector('[data-status]');
    var minus = root.querySelector('[data-step="-1"]');
    var plus = root.querySelector('[data-step="1"]');

    function paint() {
      sleep.value = s.sleep;
      sleepOut.textContent = s.sleep + ' jam';
      waterOut.textContent = s.water;
      minus.disabled = s.water <= 0;
      plus.disabled = s.water >= 15;
      moods.set(s.mood);
      saranEl.innerHTML = '<strong>Kasa:</strong> ' + saran(s);
    }

    function save() {
      var ok = G.store.set(KEY, s);
      statusEl.textContent = ok ? 'Tersimpan di perangkat ini.' : 'Penyimpanan perangkat tidak tersedia, isian tidak disimpan.';
      paint();
    }

    var moods = G.chipGroup(root.querySelector('[data-moods]'), function (v) {
      s.mood = v;
      save();
    });

    sleep.addEventListener('input', function () {
      s.sleep = parseFloat(sleep.value);
      save();
    });

    [minus, plus].forEach(function (b) {
      b.addEventListener('click', function () {
        s.water = Math.max(0, Math.min(15, s.water + parseInt(b.getAttribute('data-step'), 10)));
        save();
      });
    });

    root.querySelector('[data-reset]').addEventListener('click', function () {
      G.store.remove(KEY);
      s = { date: G.isoDate(new Date()), sleep: 8, water: 0, mood: '' };
      paint();
      statusEl.textContent = 'Isian hari ini dihapus dari perangkat ini.';
    });

    paint();
    if (!G.store.ok) statusEl.textContent = 'Penyimpanan perangkat tidak tersedia, isian tidak disimpan.';
  }

  document.querySelectorAll('[data-cek-harian]').forEach(render);
})();
