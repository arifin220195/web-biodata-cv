/**
 * ============================================================
 *  KONFIGURASI CV / BIODATA
 *  ------------------------------------------------------------
 *  Edit file ini saja untuk mengisi seluruh konten website.
 *  Simpan foto Anda sebagai "profile.jpg" di folder yang sama
 *  (atau ubah nilai "foto" di bawah).
 * ============================================================
 */
window.CV_DATA = {
  // ---- Identitas utama ----
  nama: "Nama Lengkap Anda",
  namaPanggilan: "Nama",            // ditampilkan besar di hero (kata pertama)
  namaBelakang: "Lengkap",          // ditampilkan dengan warna aksen
  brand: "CV",                      // teks logo kiri atas
  peran: "Web Developer • Desainer • Freelancer",
  tagline: "Saya membantu membangun produk digital yang rapi, cepat, dan mudah digunakan. Terbuka untuk peluang kerja dan kolaborasi.",
  lokasi: "Kota, Indonesia",
  statusKerja: "Tersedia untuk kerja",
  tahunPengalaman: "3+",            // angka di badge foto
  labelPengalaman: "Tahun\nPengalaman",
  foto: "profile.jpg",              // path foto profil (kosongkan "" untuk pakai placeholder)
  tentang:
    "Tulis deskripsi singkat tentang diri Anda di sini. Jelaskan latar belakang, minat, dan nilai yang Anda bawa dalam pekerjaan.",

  // ---- Biodata ----
  biodata: {
    nama: "Nama Lengkap Anda",
    tanggalLahir: "1 Januari 2000",
    alamat: "Kota, Provinsi, Indonesia",
    email: "email@contoh.com",
    telepon: "+62 812-3456-7890",
    teleponLink: "+6281234567890",  // format untuk link tel:
    status: "Tersedia"              // teks pill hijau
  },

  // ---- Tombol hero ----
  tombolUtama: { teks: "Hubungi Saya", link: "#kontak" },
  tombolSekunder: { teks: "Lihat Pengalaman", link: "#pengalaman" },

  // ---- Pendidikan ----
  pendidikan: [
    {
      tahun: "2018 – 2022",
      judul: "S1 Teknik Informatika",
      tempat: "Universitas Contoh",
      deskripsi: "IPK 3.75/4.00. Fokus pada pengembangan web dan rekayasa perangkat lunak."
    },
    {
      tahun: "2015 – 2018",
      judul: "SMA / SMK",
      tempat: "Sekolah Contoh",
      deskripsi: "Jurusan IPA / RPL. Aktif di organisasi dan kegiatan teknologi."
    }
  ],

  // ---- Pengalaman kerja ----
  pengalaman: [
    {
      posisi: "Frontend Developer",
      perusahaan: "PT Contoh Digital",
      tahun: "2023 – Sekarang",
      poin: [
        "Membangun antarmuka web responsif dengan HTML, CSS, dan JavaScript.",
        "Kolaborasi dengan tim desain untuk menerjemahkan mockup ke kode.",
        "Optimasi performa dan aksesibilitas halaman."
      ]
    },
    {
      posisi: "Web Developer Intern",
      perusahaan: "Studio Kreatif",
      tahun: "2022 – 2023",
      poin: [
        "Membantu pengembangan website company profile klien.",
        "Maintenance dan perbaikan bug pada proyek berjalan.",
        "Belajar workflow tim dan version control (Git)."
      ]
    }
  ],

  // ---- Keahlian (persen 0-100) ----
  keahlian: [
    { nama: "HTML & CSS", persen: 90 },
    { nama: "JavaScript", persen: 80 },
    { nama: "UI/UX Design", persen: 75 },
    { nama: "Git & GitHub", persen: 85 }
  ],

  // ---- Tag keahlian tambahan ----
  tags: ["Figma", "Responsive Design", "REST API", "Problem Solving", "Teamwork", "Komunikasi"],

  // ---- Kontak & sosial ----
  kontak: {
    email: "email@contoh.com",
    telepon: "+62 812-3456-7890",
    teleponLink: "+6281234567890",
    whatsapp: "+6281234567890",   // nomor WA format internasional (628...), kosongkan "" jika tak dipakai
    // Link sosial (kosongkan "" jika tidak dipakai)
    github: "",
    linkedin: "",
    instagram: "",
    website: ""
  },

  // ---- Pengaturan form ----
  // "whatsapp" = buka chat WhatsApp (pakai kontak.whatsapp / teleponLink)
  // "mailto"   = buka aplikasi email (tanpa backend)
  // "endpoint" = kirim ke URL (Formspree/Getform/dll) via formEndpoint
  formMode: "whatsapp",
  formEndpoint: "",

  // ---- Footer ----
  footerText: "Dibuat dengan sepenuh hati."
};
