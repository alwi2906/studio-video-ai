# Studio AI — Content Lab

Aplikasi web internal untuk menguji alur produksi konten video berbasis AI. Antarmuka menggunakan bahasa Indonesia dan responsif untuk desktop maupun ponsel.

## Fitur MVP

- Dashboard eksperimen dan ringkasan proyek
- Form brief untuk membuat proyek video
- Daftar proyek dengan pencarian dan filter status
- Detail proyek dengan catatan/naskah yang bisa diedit
- Alur kerja produksi lima tahap
- Checklist quality assurance
- Pencatatan skor, revisi, serta biaya eksperimen
- Penyimpanan browser menggunakan `localStorage`

> Versi ini adalah prototipe lokal. Belum terhubung ke layanan generative AI, penyimpanan cloud, autentikasi, atau publikasi otomatis. Data hanya ada di browser/perangkat yang digunakan.

## Menjalankan di komputer

Perlu Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite (umumnya `http://localhost:5173`). Untuk mengecek build produksi:

```bash
npm run build
npm run preview
```

## Catatan uji coba

- Data awal contoh disediakan agar dashboard tidak kosong.
- Buat proyek baru melalui tombol **Proyek baru**.
- Buka proyek untuk mengubah status, menambah catatan, mengisi checklist QA, skor, revisi, dan estimasi biaya.
- Perubahan tersimpan otomatis di `localStorage` browser.
- Hindari memasukkan data pribadi atau rahasia; versi ini belum memiliki login maupun sinkronisasi.
