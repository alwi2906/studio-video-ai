# Studio AI — Content Lab

Aplikasi web internal untuk menguji alur produksi video dan menghubungkannya dengan berbagai penyedia AI.

## Dukungan provider AI

Studio mendukung beberapa provider melalui halaman **Pengaturan AI**:

- OpenAI
- Google Gemini
- Anthropic Claude
- OpenRouter
- Groq
- DeepSeek
- Mistral
- Custom provider kompatibel OpenAI

Setiap provider dapat dipilih beserta API key, base URL, dan nama model. Konfigurasi disimpan di `localStorage` browser.

## Fitur saat ini

- Dashboard dan daftar proyek
- Brief dan detail proyek
- Penyimpanan naskah serta catatan produksi
- Checklist quality assurance
- Skor, revisi, dan estimasi biaya
- Generator naskah dengan AI
- Penyimpanan hasil AI ke proyek
- Multi-provider AI
- Tampilan responsif desktop dan ponsel

## Menjalankan aplikasi

Gunakan Node.js 20.19+ atau 22.12+.

```bash
git clone https://github.com/alwi2906/studio-video-ai.git
cd studio-video-ai
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite.

```bash
npm run build
npm run preview
```

## Cara menggunakan AI

1. Buka **Pengaturan AI**.
2. Pilih provider.
3. Masukkan API key, model, dan base URL bila diperlukan.
4. Simpan pengaturan.
5. Buka **Studio AI**.
6. Isi brief, lalu tekan **Generate konten**.
7. Periksa hasil dan simpan ke proyek.

## Keamanan

Versi MVP ini memakai panggilan AI langsung dari browser. API key disimpan di `localStorage` dan tidak dikirim ke server aplikasi—namun key tetap ada di perangkat browser dan dapat terlihat oleh ekstensi atau kode yang dijalankan pada halaman.

Untuk penggunaan berkelanjutan, tambahkan backend/serverless proxy agar API key disimpan sebagai environment secret. Jangan membagikan API key atau screenshot pengaturan yang memperlihatkan kunci.

## Keterbatasan

- Belum ada autentikasi atau sinkronisasi cloud.
- Belum ada generate gambar/video/suara otomatis.
- Belum ada rendering atau penerbitan sosial.
- Panggilan provider bergantung pada dukungan CORS provider.
