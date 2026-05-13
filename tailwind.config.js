/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tambahkan "./index.html" agar Tailwind membaca file utama kamu
  content: [
    "./index.html",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        'gaming-dark': '#0B0E11',    // Background utama
        'gaming-card': '#151921',    // Background kartu produk
        'gaming-neon': '#00D1FF',    // Warna aksen biru neon
        'trading-green': '#00FF85',  // Warna profit/harga
      },
      fontFamily: {
        'gaming': ['Rajdhani', 'sans-serif'],
      }
    },
  },
  plugins: [],
}