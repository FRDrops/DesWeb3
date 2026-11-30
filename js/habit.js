/* ============================================================
   GMS - habit.js
   Tracker kebiasaan di remaja-putra.html. Checklist, target air,
   progres, kalender minggu ini, dan hari berturut-turut dihitung
   dari isian pengguna yang disimpan di localStorage perangkat ini
   (kunci "gms-habit").
   ============================================================ */
(function () {
  'use strict';

  var root = document.getElementById('habit-tracker');
  if (!root) return;

  var G = window.GMS;
  var KEY = 'gms-habit';
  var CHECKS = ['cuci', 'olahraga', 'mandi', 'tidur'];
  var TOTAL = CHECKS.length + 1;

  var data = G.store.get(KEY, null) || { target: 8, days: {} };
  var todayIso = G.isoDate(new Date());

  var el = {
    checks: root.querySelectorAll('[data-habit]'),
    air: document.getElementById('air-out'),
    airMinus: root.querySelector('[data-air-step="-1"]'),
    airPlus: root.querySelector('[data-air-step="1"]'),
    airTarget: document.getElementById('air-target-label'),
    targetForm: document.getElementById('target-form'),
    targetIn: document.getElementById('target-air'),
    targetDetails: document.getElementById('target-details'),
    bar: document.getElementById('habit-progress'),
    count: document.getElementById('habit-count'),
    streak: document.getElementById('habit-streak'),
    week: document.getElementById('habit-minggu'),
    status: document.getElementById('habit-status')
  };

  function day(iso) {
    if (!data.days[iso]) data.days[iso] = { air: 0 };
    return data.days[iso];
  }

  function selesai(d) {
    if (!d) return 0;
    var n = CHECKS.filter(function (k) { return d[k]; }).length;
    return n + (d.air >= data.target ? 1 : 0);
  }

  function hitungStreak() {
    var d = new Date();
    if (selesai(data.days[todayIso]) < TOTAL) d.setDate(d.getDate() - 1);
    var n = 0;
    while (selesai(data.days[G.isoDate(d)]) === TOTAL) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  function save(msg) {
    var ok = G.store.set(KEY, data);
    el.status.textContent = ok ? (msg || 'Tersimpan di perangkat ini.') : 'Penyimpanan perangkat tidak tersedia, data tidak disimpan.';
    paint();
  }

  function paint() {
    var t = data.days[todayIso] || { air: 0 };
    el.checks.forEach(function (c) { c.checked = !!t[c.getAttribute('data-habit')]; });
    el.air.textContent = t.air + '/' + data.target;
    el.airMinus.disabled = t.air <= 0;
    el.airPlus.disabled = t.air >= 15;
    el.airTarget.textContent = 'Target ' + data.target + ' gelas';
    el.targetIn.value = data.target;

    var n = selesai(t);
    el.bar.style.width = Math.round((n / TOTAL) * 100) + '%';
    el.bar.parentElement.setAttribute('aria-valuenow', n);
    el.count.textContent = n + ' dari ' + TOTAL + ' kebiasaan selesai hari ini';
    el.streak.textContent = hitungStreak();

    el.week.innerHTML = G.weekDays(new Date()).map(function (d) {
      var iso = G.isoDate(d);
      var s = selesai(data.days[iso]);
      var cls = s === TOTAL ? 'is-done' : (s > 0 ? 'is-partial' : '');
      if (iso === todayIso) cls += ' is-today';
      var ket = s === TOTAL ? 'semua kebiasaan selesai' : (s > 0 ? s + ' kebiasaan selesai' : 'belum ada catatan');
      return '<li class="' + cls + '" aria-label="' + G.formatDate(d, { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + ket + '">' +
        '<span aria-hidden="true">' + G.formatDate(d, { weekday: 'short' }) + '</span><b aria-hidden="true">' + d.getDate() + '</b>' +
        '<span class="dot" aria-hidden="true"></span></li>';
    }).join('');
  }

  el.checks.forEach(function (c) {
    c.addEventListener('change', function () {
      day(todayIso)[c.getAttribute('data-habit')] = c.checked;
      save();
    });
  });

  [el.airMinus, el.airPlus].forEach(function (b) {
    b.addEventListener('click', function () {
      var d = day(todayIso);
      d.air = Math.max(0, Math.min(15, d.air + parseInt(b.getAttribute('data-air-step'), 10)));
      save();
    });
  });

  el.targetForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = parseInt(el.targetIn.value, 10);
    if (!(v >= 4 && v <= 12)) {
      el.status.textContent = 'Target air diisi antara 4 dan 12 gelas.';
      return;
    }
    data.target = v;
    el.targetDetails.open = false;
    save('Target air diubah menjadi ' + v + ' gelas.');
  });

  ['energi', 'kulit'].forEach(function (k) {
    var g = G.chipGroup(root.querySelector('[data-log="' + k + '"]'), function (v) {
      day(todayIso)[k] = v;
      save();
    });
    g.set((data.days[todayIso] || {})[k] || '');
  });

  document.getElementById('hapus-habit').addEventListener('click', function () {
    if (!window.confirm('Hapus semua catatan kebiasaan dari perangkat ini?')) return;
    G.store.remove(KEY);
    data = { target: 8, days: {} };
    root.querySelectorAll('[data-log] [data-value]').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    paint();
    el.status.textContent = 'Semua catatan kebiasaan dihapus dari perangkat ini.';
  });

  if (!G.store.ok) el.status.textContent = 'Penyimpanan perangkat tidak tersedia, data tidak akan tersimpan.';
  paint();
})();
