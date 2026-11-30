/* ============================================================
   GMS - artikel.js
   Merender kartu artikel dari ARTIKEL (js/artikel-data.js).

   1) Kontainer pilihan (beranda, topik, baca):
        <div data-artikel-pilihan data-jalur="putri" data-limit="3"></div>
        data-jalur   putri | putra | semua (kosong = semua artikel)
        data-limit   jumlah kartu (default 3)
        data-kecuali "url" = kecualikan artikel ?slug= yang sedang dibaca
   2) Halaman daftar (artikel.html): #article-featured, #article-grid,
      chip .category-chip, #article-search-input (?q= ikut terbaca),
      #article-count, #no-articles-state, #reset-filter-btn.
   ============================================================ */
(function () {
  "use strict";

  var KATEGORI = {
    gizi: { label: "Gizi & Energi", tone: "amber" },
    mental: { label: "Kesehatan Mental", tone: "blue" },
    putra: { label: "Pubertas Putra", tone: "blue" },
    reproduksi: { label: "Haid & Reproduksi", tone: "pink" },
    kulit: { label: "Kulit & Kebersihan", tone: "amber" },
    tidur: { label: "Olahraga & Tidur", tone: "blue" },
  };
  var esc = window.GMS.esc;

  function kasaFor(a) {
    if (a.jalur.length === 1 && a.jalur[0] === "putri")
      return "img/kasa-pink.png";
    if (a.jalur.length === 1 && a.jalur[0] === "putra")
      return "img/kasa-biru.png";
    return "img/kasa-netral.png";
  }

  function kategori(a) {
    return KATEGORI[a.kategori] || { label: a.kategori, tone: "amber" };
  }

  function cover(a, size) {
    return (
      '<div class="a-cover tone-' +
      kategori(a).tone +
      '">' +
      '<span class="ms" aria-hidden="true">' +
      esc(a.ikon || "article") +
      "</span>" +
      '<img src="' +
      kasaFor(a) +
      '" alt="" width="' +
      size +
      '" height="' +
      size +
      '" loading="lazy" decoding="async">' +
      "</div>"
    );
  }

  function meta(a) {
    return (
      '<div class="a-meta">' +
      '<span class="badge badge--' +
      kategori(a).tone +
      '">' +
      esc(kategori(a).label) +
      "</span>" +
      "<span>" +
      a.menit +
      " mnt baca</span>" +
      "</div>"
    );
  }

  function kartu(a, headingTag) {
    var h = headingTag || "h3";
    return (
      '<a href="baca.html?slug=' +
      encodeURIComponent(a.slug) +
      '" class="a-card" data-slug="' +
      esc(a.slug) +
      '">' +
      cover(a, 104) +
      '<div class="a-body">' +
      "<" +
      h +
      ">" +
      esc(a.judul) +
      "</" +
      h +
      ">" +
      "<p>" +
      esc(a.ringkasan) +
      "</p>" +
      meta(a) +
      "</div></a>"
    );
  }

  function terbaru(list) {
    return list.slice().sort(function (a, b) {
      return a.tanggal < b.tanggal ? 1 : -1;
    });
  }

  function errorHTML() {
    return (
      '<div class="notice notice--error" role="alert"><span class="ms" aria-hidden="true">error</span>' +
      '<p>Artikel gagal dimuat. Periksa koneksi lalu <a href="">muat ulang halaman</a>.</p></div>'
    );
  }

  var dataOk = typeof ARTIKEL !== "undefined" && Array.isArray(ARTIKEL);
  window.GMS_ARTIKEL = {
    ok: dataOk,
    KATEGORI: KATEGORI,
    kasaFor: kasaFor,
    kategori: kategori,
    cover: cover,
  };

  var urlSlug = new URLSearchParams(location.search).get("slug");

  /* ---------- 1) Kontainer pilihan ---------- */
  document.querySelectorAll("[data-artikel-pilihan]").forEach(function (box) {
    if (!dataOk) {
      box.outerHTML = errorHTML();
      return;
    }
    var jalur = box.getAttribute("data-jalur");
    var limit = parseInt(box.getAttribute("data-limit") || "3", 10);
    var kecuali = box.getAttribute("data-kecuali") === "url" ? urlSlug : null;
    var list = ARTIKEL.filter(function (a) {
      return (!jalur || a.jalur.indexOf(jalur) > -1) && a.slug !== kecuali;
    });
    box.innerHTML = terbaru(list)
      .slice(0, limit)
      .map(function (a) {
        return kartu(a);
      })
      .join("");
  });

  /* ---------- 2) Halaman daftar ---------- */
  var grid = document.getElementById("article-grid");
  if (!grid) return;
  if (!dataOk) {
    grid.outerHTML = errorHTML();
    return;
  }

  var featuredBox = document.getElementById("article-featured");
  var input = document.getElementById("article-search-input");
  var chips = document.querySelectorAll(".category-chip");
  var kosong = document.getElementById("no-articles-state");
  var hitung = document.getElementById("article-count");
  var resetBtn = document.getElementById("reset-filter-btn");
  var unggulan = ARTIKEL.filter(function (a) {
    return a.unggulan;
  })[0];
  var kategoriAktif = "all";
  var kata = "";

  if (featuredBox && unggulan) {
    featuredBox.innerHTML =
      '<a href="baca.html?slug=' +
      encodeURIComponent(unggulan.slug) +
      '" class="a-card a-feature" data-slug="' +
      esc(unggulan.slug) +
      '">' +
      cover(unggulan, 144) +
      '<div class="a-body">' +
      '<span class="badge badge--pink">Sorotan</span>' +
      "<h2>" +
      esc(unggulan.judul) +
      "</h2>" +
      "<p>" +
      esc(unggulan.ringkasan) +
      "</p>" +
      meta(unggulan) +
      "</div></a>";
  }

  grid.innerHTML = terbaru(
    ARTIKEL.filter(function (a) {
      return a !== unggulan;
    }),
  )
    .map(function (a) {
      return kartu(a);
    })
    .join("");

  var semuaKartu = document.querySelectorAll(
    "#article-featured .a-card, #article-grid .a-card",
  );
  var teks = {};
  ARTIKEL.forEach(function (a) {
    teks[a.slug] = (
      a.judul +
      " " +
      a.ringkasan +
      " " +
      kategori(a).label
    ).toLowerCase();
  });

  chips.forEach(function (chip) {
    var cat = chip.getAttribute("data-category");
    var n =
      cat === "all"
        ? ARTIKEL.length
        : ARTIKEL.filter(function (a) {
            return a.kategori === cat;
          }).length;
    chip.insertAdjacentHTML(
      "beforeend",
      ' <span class="count">(' + n + ")</span>",
    );
  });

  function terapkan() {
    var n = 0;
    semuaKartu.forEach(function (c) {
      var a = ARTIKEL.filter(function (x) {
        return x.slug === c.getAttribute("data-slug");
      })[0];
      var tampil =
        (kategoriAktif === "all" || a.kategori === kategoriAktif) &&
        (!kata || teks[a.slug].indexOf(kata) > -1);
      c.hidden = !tampil;
      if (tampil) n++;
    });
    if (hitung)
      hitung.textContent =
        "Menampilkan " + n + " dari " + ARTIKEL.length + " artikel";
    if (kosong) kosong.hidden = n !== 0;
  }

  function pilihKategori(cat) {
    kategoriAktif = cat;
    chips.forEach(function (b) {
      b.setAttribute(
        "aria-pressed",
        String(b.getAttribute("data-category") === cat),
      );
    });
    terapkan();
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      pilihKategori(chip.getAttribute("data-category"));
    });
  });

  if (input) {
    var q = new URLSearchParams(location.search).get("q");
    if (q) {
      input.value = q;
      kata = q.toLowerCase().trim();
    }
    input.addEventListener("input", function () {
      kata = input.value.toLowerCase().trim();
      terapkan();
    });
    var form = input.closest("form");
    if (form)
      form.addEventListener("submit", function (e) {
        e.preventDefault();
      });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (input) input.value = "";
      kata = "";
      pilihKategori("all");
      if (input) input.focus();
    });
  }

  pilihKategori("all");
})();
