# Web Biodata / CV

Template website biodata/CV statis (HTML + CSS + JS). Siap deploy ke Vercel/Netlify/GitHub Pages.

## Cara pakai (paling penting)

1. Buka `config.js`
2. Edit data di dalamnya (nama, biodata, pendidikan, pengalaman, skill, kontak, dll.)
3. Taruh foto profil dengan nama `profile.jpg` di folder yang sama (atau ubah field `foto` di `config.js`)
4. Buka `index.html` di browser untuk preview

Semua konten website dibaca dari `config.js` — tidak perlu edit HTML.

## Isi `config.js`

- `nama`, `namaPanggilan`, `namaBelakang`, `peran`, `tagline`, `lokasi`
- `foto` (path foto)
- `biodata` (tanggal lahir, alamat, email, telepon, status)
- `pendidikan[]` (tahun, judul, tempat, deskripsi)
- `pengalaman[]` (posisi, perusahaan, tahun, poin[])
- `keahlian[]` (nama, persen)
- `tags[]`
- `kontak` (email, telepon, github/linkedin/instagram/website)
- `formMode`: `"whatsapp"` (default, pakai `kontak.whatsapp`/`teleponLink`), `"mailto"`, atau `"endpoint"` + `formEndpoint` (Formspree/Getform)

## Deploy ke Vercel

1. Push repo ke GitHub
2. Buka https://vercel.com/new → Import repo → Deploy

## Struktur

```text
.
├── index.html   # Struktur halaman (jarang perlu diedit)
├── style.css    # Styling
├── script.js    # Render data dari config + interaksi
├── config.js    # <-- EDIT FILE INI
└── profile.jpg  # Foto profil (opsional)
```
