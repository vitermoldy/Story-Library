# Story-Library

Kartu buku "Cinderwake" yang berganti wajah. Saat diam ia berupa lukisan gelap penuh dengan judul,
penulis, tombol "Resume Reading" dan empat angka bacaan. Saat kursor masuk, kartu difokus dengan
Tab, atau diketuk di HP, kartu berubah jadi terang: lukisan mengecil jadi bingkai carousel lima
adegan, judul turun ke bawahnya, sinopsis muncul, dan tombol pindah ke kanan bawah. Komponennya
`reading-morph-card` dari 21st.dev, dipasang dari `prompt.txt`.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5209/
npm run build      # cek tipe lalu hasil build di dist/
npm run preview    # http://localhost:4209/
```

Jalankan dari `C:\MyRepo\Story-Library` (huruf C besar).

## Cara pakai kartunya

- Mouse: arahkan ke kartu untuk membuka, keluarkan untuk menutup.
- Keyboard: Tab untuk membuka, panah kiri/kanan ganti adegan, Esc untuk menutup.
- HP: ketuk kartu untuk membuka, ketuk di luar kartu untuk menutup.

## Struktur

| File | Isi |
| --- | --- |
| `src/components/ui/reading-morph-card.tsx` | Komponen dari prompt, tidak diubah |
| `src/components/reading-morph-card-demo.tsx` | Contoh pemakaian dari prompt, dengan gambar dan font lokal |
| `public/scenes/` | Lima gambar adegan (webp) |
| `src/index.css` | Tailwind dan font Geist |
| `src/lib/utils.ts` | Fungsi `cn()` gaya shadcn |

Judul, penulis, sinopsis, angka, adegan dan teks tombol diatur lewat props di file demo. Teksnya
tetap bahasa Inggris seperti aslinya.

## Catatan

- Di prompt, gambar adegan diambil dari server pembuat komponen dan font dari Google Fonts.
  Gambar sudah diunduh ke `public/scenes/` dan font Geist diambil dari paket
  `@fontsource-variable/geist`, jadi halaman tidak meminta apa pun ke luar situs.
