import localFont from "next/font/local";

// Шрифты лежат в app/fonts (взяты из @fontsource, лицензия OFL).
// Каждый шрифт разбит на два файла — латиница и кириллица. В CSS они стоят
// друг за другом в font-family, а unicode-range говорит браузеру, какой файл
// для каких символов: кириллица грузится только когда она есть на странице.
// adjustFontFallback: false — иначе метрический fallback (Arial) перехватит кириллицу.
// next/font требует литералы в опциях, поэтому диапазоны повторяются.

export const sansLatin = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-sans-latin",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2190-2199, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const sansCyrillic = localFont({
  src: "./fonts/manrope-cyrillic-wght-normal.woff2",
  variable: "--font-sans-cyrillic",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116" }],
});

export const monoLatin = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono-latin",
  weight: "100 800",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2190-2199, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const monoCyrillic = localFont({
  src: "./fonts/jetbrains-mono-cyrillic-wght-normal.woff2",
  variable: "--font-mono-cyrillic",
  weight: "100 800",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116" }],
});

export const fontVariables = [sansLatin, sansCyrillic, monoLatin, monoCyrillic]
  .map((f) => f.variable)
  .join(" ");
