/* ============================================================
   GMS - kuis.js
   Kuis 5 soal di semua-remaja.html. Jawaban benar baru terlihat
   setelah pengguna memilih. Skor terbaik & lencana disimpan di
   localStorage perangkat ini (kunci "gms-kuis").
   ============================================================ */
(function () {
  'use strict';

  var root = document.getElementById('kuis');
  if (!root) return;

  var G = window.GMS;
  var KEY = 'gms-kuis';
  var LULUS = 4;
  var SOAL = [
    {
      topik: 'Stres & waktu',
      tanya: 'Tugas sekolah menumpuk dan kepalamu terasa penuh. Langkah pertama yang paling membantu adalah:',
      opsi: ['Begadang semalaman dengan banyak minuman berkafein', 'Jeda 5-10 menit, tarik napas pelan, lalu susun daftar prioritas', 'Menunda semuanya dan bermain media sosial sampai larut'],
      benar: 1,
      jelas: 'Jeda singkat dan napas pelan membantu tubuh lebih tenang, sehingga lebih mudah memilah tugas mana yang dikerjakan dulu.'
    },
    {
      topik: 'Tidur',
      tanya: 'Berapa lama tidur yang umumnya dianjurkan untuk remaja setiap malam?',
      opsi: ['4-5 jam', '6 jam', '8-10 jam'],
      benar: 2,
      jelas: 'Remaja umumnya membutuhkan sekitar 8-10 jam tidur agar tubuh dan pikiran pulih.'
    },
    {
      topik: 'Gizi',
      tanya: 'Panduan gizi seimbang dari Kementerian Kesehatan RI dikenal dengan nama:',
      opsi: ['Isi Piringku', '4 Sehat 5 Sempurna versi baru', 'Diet Remaja Kilat'],
      benar: 0,
      jelas: 'Isi Piringku membantu menyusun makanan pokok, lauk, sayur, dan buah dalam satu kali makan.'
    },
    {
      topik: 'Kulit',
      tanya: 'Cara merawat wajah berjerawat yang dianjurkan adalah:',
      opsi: ['Memencet jerawat supaya cepat kempis', 'Mencuci muka dua kali sehari dengan pembersih lembut', 'Mencuci muka sesering mungkin dengan sabun keras'],
      benar: 1,
      jelas: 'Memencet jerawat bisa memperparah peradangan, dan sabun keras bisa membuat kulit iritasi.'
    },
    {
      topik: 'Pubertas',
      tanya: 'Perubahan suara dan tumbuhnya jakun pada remaja putra disebabkan oleh:',
      opsi: ['Hormon pubertas yang membuat laring membesar', 'Kebiasaan berteriak', 'Minum air dingin'],
      benar: 0,
      jelas: 'Hormon testosteron membuat laring membesar dan pita suara memanjang, sehingga suara menjadi lebih berat.'
    }
  ];

  var el = {
    progress: root.querySelector('[data-progress]'),
    topik: root.querySelector('[data-topik]'),
    tanya: root.querySelector('[data-tanya]'),
    opsi: root.querySelector('[data-opsi]'),
    umpan: root.querySelector('[data-umpan]'),
    next: root.querySelector('[data-next]'),
    soalBox: root.querySelector('[data-soal]'),
    hasil: root.querySelector('[data-hasil]'),
    skor: root.querySelector('[data-skor]'),
    ulang: root.querySelector('[data-ulang]'),
    badge: document.getElementById('kuis-badge')
  };
  var idx = 0;
  var skor = 0;

  function paintBadge() {
    var best = G.store.get(KEY, { terbaik: 0 }).terbaik;
    if (best >= LULUS) {
      el.badge.className = 'badge badge--green';
      el.badge.innerHTML = '<span class="ms" aria-hidden="true">military_tech</span>Lencana Penjaga Keseimbangan diraih (skor terbaik ' + best + '/' + SOAL.length + ')';
    } else {
      el.badge.className = 'badge';
      el.badge.innerHTML = '<span class="ms" aria-hidden="true">military_tech</span>Jawab benar minimal ' + LULUS + ' dari ' + SOAL.length + ' soal untuk meraih lencana';
    }
  }

  function tampilSoal() {
    var s = SOAL[idx];
    el.progress.textContent = 'Soal ' + (idx + 1) + ' dari ' + SOAL.length;
    el.topik.textContent = s.topik;
    el.tanya.textContent = s.tanya;
    el.umpan.hidden = true;
    el.next.disabled = true;
    el.next.innerHTML = (idx === SOAL.length - 1 ? 'Lihat hasil' : 'Soal berikutnya') + '<span class="ms" aria-hidden="true">arrow_forward</span>';
    el.opsi.innerHTML = s.opsi.map(function (o, i) {
      return '<button type="button" class="quiz-option" data-i="' + i + '">' +
        '<span class="ms" aria-hidden="true">radio_button_unchecked</span><span>' + G.esc(String.fromCharCode(65 + i) + '. ' + o) + '</span></button>';
    }).join('');
  }

  function jawab(btn) {
    var s = SOAL[idx];
    var pilih = parseInt(btn.getAttribute('data-i'), 10);
    var benar = pilih === s.benar;
    if (benar) skor++;
    el.opsi.querySelectorAll('.quiz-option').forEach(function (b, i) {
      b.disabled = true;
      var icon = b.querySelector('.ms');
      if (i === s.benar) {
        b.classList.add('is-correct');
        icon.textContent = 'check_circle';
      } else if (i === pilih) {
        b.classList.add('is-wrong');
        icon.textContent = 'cancel';
      }
    });
    el.umpan.className = 'notice ' + (benar ? 'notice--ok' : 'notice--error');
    el.umpan.innerHTML = '<span class="ms" aria-hidden="true">' + (benar ? 'check_circle' : 'info') + '</span>' +
      '<p><strong>' + (benar ? 'Tepat!' : 'Belum tepat.') + '</strong> ' + G.esc(s.jelas) + '</p>';
    el.umpan.hidden = false;
    el.next.disabled = false;
    el.next.focus();
  }

  function selesai() {
    el.soalBox.hidden = true;
    el.hasil.hidden = false;
    var data = G.store.get(KEY, { terbaik: 0 });
    if (skor > data.terbaik) G.store.set(KEY, { terbaik: skor });
    el.skor.textContent = 'Skormu ' + skor + ' dari ' + SOAL.length + '. ' +
      (skor >= LULUS ? 'Lencana Penjaga Keseimbangan kamu raih!' : 'Coba lagi untuk meraih lencana.');
    paintBadge();
    el.skor.focus();
  }

  el.opsi.addEventListener('click', function (e) {
    var btn = e.target.closest('.quiz-option');
    if (btn && !btn.disabled) jawab(btn);
  });

  el.next.addEventListener('click', function () {
    if (idx < SOAL.length - 1) {
      idx++;
      tampilSoal();
      el.tanya.focus();
    } else {
      selesai();
    }
  });

  el.ulang.addEventListener('click', function () {
    idx = 0;
    skor = 0;
    el.hasil.hidden = true;
    el.soalBox.hidden = false;
    tampilSoal();
    el.tanya.focus();
  });

  paintBadge();
  tampilSoal();
})();
