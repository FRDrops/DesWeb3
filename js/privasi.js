/* ============================================================
   GMS - privasi.js
   Tombol "Hapus semua data" di kebijakan-privasi.html.
   Menghapus semua kunci localStorage berawalan "gms-".
   ============================================================ */
(function () {
  'use strict';

  var btn = document.getElementById('hapus-semua');
  var status = document.getElementById('hapus-status');

  btn.addEventListener('click', function () {
    if (!window.GMS.store.ok) {
      status.textContent = 'Penyimpanan perangkat tidak tersedia di browser ini, jadi tidak ada data yang tersimpan.';
      return;
    }
    if (!window.confirm('Hapus semua data Garda Muda Sehat dari perangkat ini?')) return;
    var keys = [];
    for (var i = 0; i < localStorage.length; i++) {
      if (localStorage.key(i).indexOf('gms-') === 0) keys.push(localStorage.key(i));
    }
    keys.forEach(function (k) { localStorage.removeItem(k); });
    status.textContent = keys.length ? keys.length + ' jenis data dihapus dari perangkat ini.' : 'Tidak ada data GMS yang tersimpan di perangkat ini.';
  });
})();
