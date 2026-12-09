# Studio AI — Content Lab

Aplikasi produksi konten video berbasis AI dengan dashboard, manajemen proyek, generator naskah, dan akses multi-provider yang aman melalui backend.

## Provider didukung

OpenAI, Google Gemini, Anthropic Claude, OpenRouter, Groq, DeepSeek, Mistral, dan endpoint custom yang kompatibel OpenAI.

## Menjalankan lokal

```bash
npm install
cp .env.example .env
npm run dev:api
npm run dev
```

Buka `http://localhost:5173`. API backend berjalan pada `http://localhost:8787` dan frontend Vite mem-proxy `/api` ke backend.

Isi API key di `.env`, bukan di browser.

## Build produksi

```bash
npm run build
npm start
```

Buka `http://localhost:8787`.

## Deploy Vercel

1. Impor repository ini ke Vercel.
2. Tambahkan API key sebagai Environment Variables.
3. Untuk Custom provider, tambahkan `CUSTOM_AI_API_KEY` dan `CUSTOM_AI_BASE_URL`.
4. Deploy.

## Environment variables

Lihat `.env.example`. Nama variabel:

- `OPENAI_API_KEY`
- `GEMINI_API_KEY`
- `ANTHROPIC_API_KEY`
- `OPENROUTER_API_KEY`
- `GROQ_API_KEY`
- `DEEPSEEK_API_KEY`
- `MISTRAL_API_KEY`
- `CUSTOM_AI_API_KEY`
- `CUSTOM_AI_BASE_URL`

## Status fitur

Sudah tersedia:

- Dashboard dan statistik
- CRUD proyek lokal
- Brief, naskah, checklist, skor, revisi, dan biaya
- Pemilihan provider/model
- API backend aman
- Generator naskah dan penyimpanan ke proyek
- Build dan deployment Express/Vercel

Belum wajib untuk MVP naskah:

- Autentikasi pengguna
- Database cloud
- Sinkronisasi lintas perangkat
- Generate gambar/video/suara
- Render FFmpeg
- Penjadwalan dan publikasi sosial
