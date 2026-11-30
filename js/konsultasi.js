/* ============================================================
   GMS - konsultasi.js
   Tanya Anonim versi tanpa server: pertanyaan disimpan sebagai
   catatan di localStorage perangkat ini (kunci "gms-tanya") dan
   TIDAK dikirim ke siapa pun. Pengguna bisa menyalin catatan untuk
   dibawa ke guru BK, puskesmas, atau orang dewasa tepercaya.
   ============================================================ */
(function () {
  'use strict';

  var G = window.GMS;
  var KEY = 'gms-tanya';
  var MAX = 500;

  /* ---------- Tab (WAI-ARIA tabs) ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function pilihTab(tab, fokus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (fokus) tab.focus();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pilihTab(t); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) {
        e.preventDefault();
        pilihTab(n, true);
      }
    });
  });

  /* ---------- Form ---------- */
  var form = document.getElementById('consultation-form');
  var teks = document.getElementById('question-input');
  var counter = document.getElementById('char-counter');
  var samaran = document.getElementById('nickname');
  var consent = document.getElementById('consent-check');
  var pesan = document.getElementById('form-message');
  var sukses = document.getElementById('submit-success-card');
  var daftar = document.getElementById('draft-list');
  var jumlah = document.getElementById('draft-count');
  var pilihan = { kategori: '', usia: '' };

  var kategori = G.chipGroup(document.getElementById('category-chips'), function (v) {
    pilihan.kategori = v;
    if (v) document.getElementById('category-error').hidden = true;
  });
  var usia = G.chipGroup(document.getElementById('age-chips'), function (v) { pilihan.usia = v; });

  function hitung() {
    var n = teks.value.length;
    counter.textContent = n + ' / ' + MAX + ' karakter';
    counter.classList.toggle('text-pink', n >= MAX - 20);
  }
  teks.addEventListener('input', hitung);

  function tampilPesan(html, tipe) {
    pesan.className = 'notice notice--' + tipe;
    pesan.innerHTML = '<span class="ms" aria-hidden="true">' + (tipe === 'error' ? 'error' : 'check_circle') + '</span><p>' + html + '</p>';
    pesan.hidden = false;
  }

  function teksCatatan(d) {
    return 'Topik: ' + d.kategori + (d.usia ? '\nUsia: ' + d.usia : '') + (d.samaran ? '\nNama samaran: ' + d.samaran : '') + '\n\n' + d.teks;
  }

  function salin(d, statusEl) {
    var done = function (ok) {
      statusEl.textContent = ok ? 'Teks tersalin. Tempelkan saat menghubungi layanan atau orang yang kamu percaya.' : 'Tidak bisa menyalin otomatis. Pilih teks catatan lalu salin manual.';
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(teksCatatan(d)).then(function () { done(true); }, function () { done(false); });
    } else {
      done(false);
    }
  }

  function render() {
    var list = G.store.get(KEY, []);
    jumlah.textContent = list.length;
    if (!list.length) {
      daftar.innerHTML = '<p class="muted">Belum ada catatan pertanyaan di perangkat ini.</p>';
      return;
    }
    daftar.innerHTML = list.map(function (d) {
      return '<article class="card stack-sm" data-id="' + d.id + '">' +
        '<div class="row-between"><span class="badge badge--blue">' + G.esc(d.kategori) + '</span>' +
        '<span class="muted small">' + G.formatDate(new Date(d.waktu), { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + '</span></div>' +
        '<p class="pre-wrap">' + G.esc(d.teks) + '</p>' +
        '<div class="row"><button type="button" class="btn btn-outline" data-act="salin"><span class="ms" aria-hidden="true">content_copy</span>Salin teks</button>' +
        '<button type="button" class="btn btn-outline" data-act="hapus"><span class="ms" aria-hidden="true">delete</span>Hapus</button></div>' +
        '<p class="status" role="status" data-status></p>' +
        '</article>';
    }).join('');
  }

  daftar.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var card = btn.closest('[data-id]');
    var list = G.store.get(KEY, []);
    var d = list.filter(function (x) { return String(x.id) === card.getAttribute('data-id'); })[0];
    if (!d) return;
    if (btn.getAttribute('data-act') === 'salin') {
      salin(d, card.querySelector('[data-status]'));
    } else {
      G.store.set(KEY, list.filter(function (x) { return x !== d; }));
      render();
      jumlah.parentElement.focus();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    sukses.hidden = true;
    var isi = teks.value.trim();
    if (!pilihan.kategori) {
      document.getElementById('category-error').hidden = false;
      tampilPesan('Pilih salah satu kategori topik terlebih dahulu.', 'error');
      document.querySelector('#category-chips .chip').focus();
      return;
    }
    if (isi.length < 10) {
      tampilPesan('Tulis pertanyaanmu minimal 10 karakter.', 'error');
      teks.focus();
      return;
    }
    if (!consent.checked) {
      tampilPesan('Centang pernyataan persetujuan sebelum menyimpan.', 'error');
      consent.focus();
      return;
    }
    if (!G.store.ok) {
      tampilPesan('Penyimpanan perangkat tidak tersedia di browser ini. Salin pertanyaanmu secara manual sebelum menutup halaman.', 'error');
      return;
    }
    var d = { id: Date.now(), waktu: new Date().toISOString(), kategori: pilihan.kategori, usia: pilihan.usia, samaran: samaran.value.trim(), teks: isi };
    var list = G.store.get(KEY, []);
    list.unshift(d);
    G.store.set(KEY, list);

    pesan.hidden = true;
    form.reset();
    kategori.set('');
    usia.set('');
    pilihan = { kategori: '', usia: '' };
    hitung();
    render();
    sukses.hidden = false;
    sukses.focus();
    document.getElementById('success-copy').onclick = function () {
      salin(d, document.getElementById('success-status'));
    };
  });

  hitung();
  render();
})();
