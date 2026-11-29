/* ============================================================
   Konfigurasi Tailwind bersama untuk SEMUA halaman GMS.
   Dimuat SETELAH <script src="https://cdn.tailwindcss.com">.
   Token mengikuti DESIGN.md (Garda Muda Sehat).
   Ubah warna/font di sini saja -> berlaku di semua halaman.
   Catatan: label & body sengaja Roboto, heading Rajdhani (sama seperti
   tampilan prototipe). Untuk mengikuti DESIGN.md persis, ganti font
   "label-*" menjadi "Archivo Narrow" dan muat fontnya di <head>.
   ============================================================ */
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "inverse-on-surface": "#ffede3",
        "surface-container-high": "#ffe3d1",
        "primary-fixed-dim": "#b5c4ff",
        "on-secondary-container": "#7a2a49",
        "surface-dim": "#f5d4be",
        "surface-variant": "#fedcc6",
        "outline-variant": "#c3c5d8",
        "on-background": "#29180a",
        "on-secondary": "#ffffff",
        "inverse-primary": "#b5c4ff",
        "background": "#fff8f5",
        "tertiary-fixed": "#ffdbce",
        "on-primary": "#ffffff",
        "tertiary-fixed-dim": "#ffb599",
        "surface-container-highest": "#fedcc6",
        "secondary": "#974161",
        "surface-container-lowest": "#ffffff",
        "surface": "#fff8f5",
        "primary": "#004acf",
        "on-tertiary-fixed": "#370e00",
        "primary-container": "#2563f5",
        "surface-tint": "#0051e0",
        "outline": "#737687",
        "on-surface-variant": "#434655",
        "on-primary-container": "#f3f3ff",
        "surface-container-low": "#fff1e9",
        "on-tertiary": "#ffffff",
        "on-error": "#ffffff",
        "secondary-fixed": "#ffd9e2",
        "primary-fixed": "#dbe1ff",
        "on-surface": "#29180a",
        "secondary-container": "#ff96b8",
        "error-container": "#ffdad6",
        "error": "#ba1a1a",
        "tertiary-container": "#c24600",
        "on-error-container": "#93000a",
        "secondary-fixed-dim": "#ffb1c8",
        "inverse-surface": "#402c1d",
        "on-tertiary-fixed-variant": "#7f2b00",
        "surface-container": "#ffeadd",
        "on-primary-fixed": "#00164d",
        "tertiary": "#993600",
        "on-secondary-fixed": "#3e001d",
        "on-primary-fixed-variant": "#003cac",
        "on-tertiary-container": "#fff0ec",
        "surface-bright": "#fff8f5",
        "on-secondary-fixed-variant": "#7a2a49"
      },
      "borderRadius": {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      "spacing": {
        "gutter": "1rem",
        "gutter-desktop": "1.5rem",
        "space-lg": "1.5rem",
        "margin": "1rem",
        "space-md": "1rem",
        "margin-desktop": "2rem",
        "margin-tablet": "1.5rem",
        "space-sm": "0.5rem",
        "space-xs": "0.25rem",
        "space-xl": "2rem",
        "space-2xl": "3rem"
      },
      "fontSize": {
        "label-md": [
          "14px",
          {
            "lineHeight": "20px",
            "fontWeight": "600"
          }
        ],
        "headline-lg-mobile": [
          "26px",
          {
            "lineHeight": "32px",
            "letterSpacing": "-0.01em",
            "fontWeight": "700"
          }
        ],
        "display-lg-mobile": [
          "30px",
          {
            "lineHeight": "36px",
            "letterSpacing": "-0.01em",
            "fontWeight": "700"
          }
        ],
        "headline-sm": [
          "20px",
          {
            "lineHeight": "28px",
            "fontWeight": "600"
          }
        ],
        "label-sm": [
          "12px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.01em",
            "fontWeight": "600"
          }
        ],
        "label-lg": [
          "16px",
          {
            "lineHeight": "22px",
            "fontWeight": "600"
          }
        ],
        "display-lg": [
          "40px",
          {
            "lineHeight": "48px",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ],
        "title-md": [
          "18px",
          {
            "lineHeight": "26px",
            "fontWeight": "700"
          }
        ],
        "headline-lg": [
          "32px",
          {
            "lineHeight": "40px",
            "letterSpacing": "-0.01em",
            "fontWeight": "700"
          }
        ],
        "body-lg": [
          "18px",
          {
            "lineHeight": "28px",
            "fontWeight": "400"
          }
        ],
        "body-md": [
          "16px",
          {
            "lineHeight": "24px",
            "fontWeight": "400"
          }
        ],
        "headline-md": [
          "24px",
          {
            "lineHeight": "32px",
            "fontWeight": "600"
          }
        ]
      },
      "fontFamily": {
        "headline": [
          "Rajdhani",
          "sans-serif"
        ],
        "display": [
          "Rajdhani",
          "sans-serif"
        ],
        "body": [
          "Roboto",
          "sans-serif"
        ],
        "label": [
          "Roboto",
          "sans-serif"
        ],
        "label-md": [
          "Roboto",
          "sans-serif"
        ],
        "headline-lg-mobile": [
          "Rajdhani",
          "sans-serif"
        ],
        "display-lg-mobile": [
          "Rajdhani",
          "sans-serif"
        ],
        "headline-sm": [
          "Rajdhani",
          "sans-serif"
        ],
        "label-sm": [
          "Roboto",
          "sans-serif"
        ],
        "label-lg": [
          "Roboto",
          "sans-serif"
        ],
        "display-lg": [
          "Rajdhani",
          "sans-serif"
        ],
        "title-md": [
          "Rajdhani",
          "sans-serif"
        ],
        "headline-lg": [
          "Rajdhani",
          "sans-serif"
        ],
        "body-lg": [
          "Roboto",
          "sans-serif"
        ],
        "body-md": [
          "Roboto",
          "sans-serif"
        ],
        "headline-md": [
          "Rajdhani",
          "sans-serif"
        ]
      }
    }
  }
};
