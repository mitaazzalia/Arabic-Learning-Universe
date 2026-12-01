# Perbaikan Error Vercel — Arabic Learning City v0.8.0

Log deployment yang dikirim menunjukkan akar masalah berikut:

```text
TS2307: Cannot find module '@react-three/fiber'
TS2307: Cannot find module '@react-three/drei'
```

Error lanjutan seperti `JSX.IntrinsicElements` tidak mengenali `mesh`, `group`, `sphereGeometry`, dan `meshStandardMaterial` muncul karena tipe JSX Three Fiber tidak berhasil dimuat.

## Perbaikan pada paket ini

`package.json` sudah menambahkan:

- `@react-three/fiber`: `^9.1.2`
- `@react-three/drei`: `^10.4.2`

Keduanya kompatibel dengan basis React 19 dan Three.js 0.177 yang digunakan proyek. Jika `src/components/UniverseScene.tsx` masih tertinggal pada repository GitHub lama, dependensi ini akan tersedia saat Vercel menginstal paket.

## Yang perlu dilakukan untuk deployment

1. Ganti/update file proyek GitHub dengan isi paket v0.8.0.
2. Pastikan `package.json` terbaru ikut masuk ke branch `main`.
3. Vercel akan menjalankan deployment baru secara otomatis jika integrasi GitHub aktif. Jika tidak, buka Vercel → Deployments → Redeploy.
4. Periksa log build. Error modul Three Fiber yang disebut di atas seharusnya tidak muncul lagi setelah instalasi dependencies selesai.

## Catatan

Peringatan `Unknown env config "cache-dir"` dan peringatan `esbuild install-scripts` pada log yang dikirim bukan error TypeScript yang menyebabkan build berhenti. Akar kegagalan yang terlihat adalah dua paket Three Fiber yang tidak terdaftar di dependencies.

Build produksi penuh belum dapat diverifikasi pada lingkungan penyusunan ini karena registry npm tidak merespons dalam batas waktu pengujian. Karena itu, paket ini tidak dinyatakan sudah lulus build produksi.
