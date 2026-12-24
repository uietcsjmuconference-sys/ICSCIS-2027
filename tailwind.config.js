const paletteColor = (name) =>
  `rgb(var(--palette-${name}-rgb) / <alpha-value>)`;

const solidPalette = (name) => ({
  DEFAULT: paletteColor(name),
  50: paletteColor(name),
  100: paletteColor(name),
  200: paletteColor(name),
  300: paletteColor(name),
  400: paletteColor(name),
  500: paletteColor(name),
  600: paletteColor(name),
  700: paletteColor(name),
  800: paletteColor(name),
  900: paletteColor(name),
  950: paletteColor(name),
});

const paletteScale = {
  50: paletteColor("white"),
  100: paletteColor("white"),
  200: paletteColor("cherry-blossom"),
  300: paletteColor("cotton-candy"),
  400: paletteColor("bubblegum-pink-2"),
  500: paletteColor("rosewood"),
  600: paletteColor("cherry-rose"),
  700: paletteColor("dark-amaranth"),
  800: paletteColor("night-bordeaux"),
  900: paletteColor("night-bordeaux"),
  950: paletteColor("night-bordeaux"),
};

const neutralColor = (shade) =>
  `rgb(var(--palette-neutral-${shade}-rgb) / <alpha-value>)`;

const neutralScale = {
  50: neutralColor("50"),
  100: neutralColor("100"),
  200: neutralColor("200"),
  300: neutralColor("300"),
  400: neutralColor("400"),
  500: neutralColor("500"),
  600: neutralColor("600"),
  700: neutralColor("700"),
  800: neutralColor("800"),
  900: neutralColor("900"),
  950: neutralColor("950"),
};

const semanticPalette = (defaultColor) => ({
  DEFAULT: paletteColor(defaultColor),
  ...paletteScale,
});

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: semanticPalette("brand-red"),
        secondary: semanticPalette("bubblegum-pink-2"),
        third: semanticPalette("brand-red"),
        amber: paletteScale,
        black: "#111111",
        blue: solidPalette("brand-red"),
        cyan: paletteScale,
        dark: "#111111",
        fuchsia: paletteScale,
        gray: neutralScale,
        green: paletteScale,
        indigo: paletteScale,
        lime: paletteScale,
        neutral: neutralScale,
        orange: paletteScale,
        pink: paletteScale,
        purple: paletteScale,
        red: paletteScale,
        rose: paletteScale,
        sky: paletteScale,
        slate: neutralScale,
        stone: neutralScale,
        teal: paletteScale,
        violet: paletteScale,
        yellow: paletteScale,
        zinc: neutralScale,
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"], // Adjust based on CSJMU font
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeKeynote: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeText: {
          "0%, 100%": { transform: "translateX(-75%)" },
          "50%": { transform: "translateX(75%)" }, // move right
        },
      },
      animation: {
        marqueekeynotesession: "marquee 200s linear infinite", // normal
        marqueeKeynote: "marqueeKeynote 240s linear infinite",
        marqueeimg: "marquee 200s linear infinite",           // slow
        marqueeFaster: "marquee 5s linear infinite",          // fast
        marqueeText: "marqueeText 10s ease-in-out infinite",   // left-right bounce
      },
    },
  },
  plugins: [],
};
