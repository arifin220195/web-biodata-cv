# MyCareer — SaaS Platform

Website pribadi, CV, dan portofolio digital. Next.js 16 + Supabase.

## Status

Sprint 1 (fondasi) selesai:

- Auth: register, login, logout, reset password, verifikasi email
- Dashboard terproteksi
- Profil (personal info + about)
- CRUD pendidikan & pengalaman
- Skema database lengkap + Row Level Security

Belum dikerjakan: jurnal PKL, website builder, publishing subdomain, CV/PDF, mentor, billing.

## Setup lokal

1. Buat project di [supabase.com](https://supabase.com).
2. Jalankan migrasi: buka **SQL Editor** lalu tempel isi
   `supabase/migrations/0001_init.sql`, atau pakai CLI `supabase db push`.
3. Salin env:

   ```bash
   cp .env.example .env.local
   ```

   Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   dari **Project Settings → API**.

4. Install & jalankan:

   ```bash
   npm install
   npm run dev
   ```

5. Buka http://localhost:3000 → Daftar.

### Auth email

- Development: email konfirmasi bisa dimatikan di **Authentication → Providers → Email**
  (matikan "Confirm email") agar register langsung masuk.
- Production: atur **Site URL** dan **Redirect URLs** ke domain Vercel,
  tambahkan `https://domain-kamu/auth/callback`.

## Struktur

```text
src/
├── app/
│   ├── (auth)/          # login, register, forgot-password
│   ├── (app)/           # layout + dashboard, profil, pendidikan, pengalaman
│   ├── auth/callback/   # tukar kode OAuth/email jadi sesi
│   ├── reset-password/
│   ├── layout.tsx
│   └── page.tsx         # landing
├── lib/supabase/
│   ├── client.ts        # browser client
│   ├── server.ts        # server client
│   └── proxy.ts         # refresh sesi + guard route
└── proxy.ts             # Next.js 16 proxy (dulu middleware)
```

## Keamanan

- RLS aktif di semua tabel; user hanya akses baris miliknya (`auth.uid()`).
- Profil dibuat otomatis lewat trigger saat signup.
- File privat dirancang pakai signed URL (storage policy menyusul di Sprint 3).

## Deploy (Vercel)

1. Import repo, set **Root Directory** ke `mycareer`.
2. Tambahkan env yang sama seperti `.env.local`.
3. Set `NEXT_PUBLIC_SITE_URL` ke URL produksi.
4. Deploy, lalu perbarui Redirect URLs di Supabase.
