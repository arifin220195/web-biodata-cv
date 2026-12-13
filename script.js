// ===== Render dari config.js =====
(function () {
  const d = window.CV_DATA || {};

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  function setText(id, value) {
    const el = $(id);
    if (el && value !== undefined && value !== null) el.textContent = value;
  }

  function setHTML(id, html) {
    const el = $(id);
    if (el) el.innerHTML = html;
  }

  // Brand
  const brand = $("brand");
  if (brand && d.brand) brand.innerHTML = esc(d.brand) + "<span>.</span>";

  // Hero
  setText("hero-nama-depan", d.namaPanggilan || (d.nama || "").split(" ")[0] || "Nama");
  setText("hero-nama-belakang", d.namaBelakang || (d.nama || "").split(" ").slice(1).join(" ") || "Lengkap");
  setText("hero-peran", d.peran);
  setText("hero-tagline", d.tagline);
  setText("hero-lokasi", d.lokasi);
  setText("hero-status", d.statusKerja);
  setText("badge-tahun", d.tahunPengalaman);
  const badgeLabel = $("badge-label");
  if (badgeLabel && d.labelPengalaman) badgeLabel.innerHTML = esc(d.labelPengalaman).replace(/\n/g, "<br>");

  const btnUtama = $("btn-utama");
  if (btnUtama && d.tombolUtama) {
    btnUtama.textContent = d.tombolUtama.teks || "Hubungi Saya";
    btnUtama.href = d.tombolUtama.link || "#kontak";
  }
  const btnSekunder = $("btn-sekunder");
  if (btnSekunder && d.tombolSekunder) {
    btnSekunder.textContent = d.tombolSekunder.teks || "Lihat Pengalaman";
    btnSekunder.href = d.tombolSekunder.link || "#pengalaman";
  }

  // Foto
  if (d.foto) {
    const img = $("profile-photo");
    const ph = $("photo-placeholder");
    if (img) {
      img.src = d.foto;
      img.alt = "Foto " + (d.nama || "profil");
      img.style.display = "block";
      img.onerror = () => {
        img.style.display = "none";
        if (ph) ph.style.display = "flex";
      };
      if (ph) ph.style.display = "none";
    }
  }

  // Tentang
  setText("tentang-deskripsi", d.tentang);

  // Biodata
  const bio = d.biodata || {};
  const bioItems = [
    ["Nama", bio.nama || d.nama],
    ["Tanggal Lahir", bio.tanggalLahir],
    ["Alamat", bio.alamat],
    ["Email", bio.email ? `<a href="mailto:${esc(bio.email)}">${esc(bio.email)}</a>` : ""],
    ["Telepon", bio.telepon ? `<a href="tel:${esc(bio.teleponLink || bio.telepon.replace(/[^+\d]/g, ""))}">${esc(bio.telepon)}</a>` : ""],
    ["Status", bio.status ? `<span class="pill available">${esc(bio.status)}</span>` : ""]
  ].filter(([, v]) => v);
  setHTML(
    "bio-list",
    bioItems
      .map(([label, value]) => `<li><span class="bio-label">${esc(label)}</span><span class="bio-value">${value}</span></li>`)
      .join("")
  );

  // Pendidikan
  const pendidikan = Array.isArray(d.pendidikan) ? d.pendidikan : [];
  setHTML(
    "pendidikan-list",
    pendidikan
      .map(
        (p) => `
      <article class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content card">
          <span class="timeline-year">${esc(p.tahun)}</span>
          <h3>${esc(p.judul)}</h3>
          <p class="place">${esc(p.tempat)}</p>
          <p class="muted">${esc(p.deskripsi)}</p>
        </div>
      </article>`
      )
      .join("")
  );

  // Pengalaman
  const pengalaman = Array.isArray(d.pengalaman) ? d.pengalaman : [];
  setHTML(
    "pengalaman-list",
    pengalaman
      .map(
        (p) => `
      <article class="card exp-card">
        <div class="exp-top">
          <div>
            <h3>${esc(p.posisi)}</h3>
            <p class="place">${esc(p.perusahaan)}</p>
          </div>
          <span class="timeline-year">${esc(p.tahun)}</span>
        </div>
        <ul class="bullets">
          ${(p.poin || []).map((x) => `<li>${esc(x)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("")
  );

  // Keahlian
  const keahlian = Array.isArray(d.keahlian) ? d.keahlian : [];
  setHTML(
    "keahlian-list",
    keahlian
      .map((s) => {
        const pct = Math.max(0, Math.min(100, Number(s.persen) || 0));
        return `
      <div class="skill card">
        <div class="skill-top"><span>${esc(s.nama)}</span><span class="skill-pct">${pct}%</span></div>
        <div class="bar"><div class="bar-fill" style="--w:${pct}%"></div></div>
      </div>`;
      })
      .join("")
  );

  // Tags
  const tags = Array.isArray(d.tags) ? d.tags : [];
  setHTML("tags-list", tags.map((t) => `<span class="tag">${esc(t)}</span>`).join(""));

  // Kontak
  const kontak = d.kontak || {};
  const contactItems = [];
  if (kontak.email) {
    contactItems.push(`
      <a class="contact-item" href="mailto:${esc(kontak.email)}">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16v12H4z"/><path d="m22 7-8.97 6.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        </span>
        <span><small>Email</small><strong>${esc(kontak.email)}</strong></span>
      </a>`);
  }
  if (kontak.telepon) {
    const tel = kontak.teleponLink || String(kontak.telepon).replace(/[^+\d]/g, "");
    contactItems.push(`
      <a class="contact-item" href="tel:${esc(tel)}">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg>
        </span>
        <span><small>Telepon</small><strong>${esc(kontak.telepon)}</strong></span>
      </a>`);
  }
  const waNumber = String(kontak.whatsapp || kontak.teleponLink || "").replace(/[^\d]/g, "");
  if (waNumber) {
    contactItems.push(`
      <a class="contact-item" href="https://wa.me/${esc(waNumber)}" target="_blank" rel="noopener noreferrer">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.5 8.8c.3-.5.7-.5 1-.4l1 1.6c.2.3.1.6-.1.9l-.5.6a6 6 0 0 0 3.1 3.1l.6-.5c.3-.2.6-.3.9-.1l1.6 1c.3.2.3.7.1 1a3 3 0 0 1-2.4 1.4c-2.9 0-6-3.1-6-6 0-.9.3-1.8.7-2.6Z"/></svg>
        </span>
        <span><small>WhatsApp</small><strong>${esc(kontak.whatsapp || kontak.telepon || waNumber)}</strong></span>
      </a>`);
  }
  setHTML("contact-list", contactItems.join(""));

  // Social links
  const socials = [
    ["GitHub", kontak.github],
    ["LinkedIn", kontak.linkedin],
    ["Instagram", kontak.instagram],
    ["Website", kontak.website]
  ].filter(([, url]) => url);
  setHTML(
    "social-links",
    socials
      .map(([name, url]) => `<a class="social-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`)
      .join("")
  );

  // Footer
  setText("footer-nama", d.nama || "Nama Lengkap");
  setText("footer-text", d.footerText || "Dibuat dengan sepenuh hati.");
  document.title = (d.nama ? d.nama + " - CV" : "Biodata / CV");

  // Meta description
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && d.nama) metaDesc.setAttribute("content", "Biodata dan CV " + d.nama);
})();

// ===== Mobile nav toggle =====
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a nav link is clicked
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu.classList.contains('open')) return;
    if (toggle.contains(e.target) || menu.contains(e.target)) return;
    menu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
}

// ===== Contact form handler =====
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');

if (form && note) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    note.classList.remove('error');
    note.textContent = '';

    const data = new FormData(form);
    const nama = String(data.get('nama') || '').trim();
    const email = String(data.get('email') || '').trim();
    const pesan = String(data.get('pesan') || '').trim();

    if (!nama || !email || !pesan) {
      note.textContent = 'Mohon lengkapi semua field.';
      note.classList.add('error');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      note.textContent = 'Format email tidak valid.';
      note.classList.add('error');
      return;
    }

    const cfg = window.CV_DATA || {};

    // Mode WhatsApp
    const waNumber = String((cfg.kontak && (cfg.kontak.whatsapp || cfg.kontak.teleponLink)) || '').replace(/[^\d]/g, '');
    if (cfg.formMode === 'whatsapp' && waNumber) {
      const teks = `Halo, saya ${nama} (${email}).\n\n${pesan}`;
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(teks)}`, '_blank', 'noopener');
      note.textContent = 'Membuka WhatsApp...';
      form.reset();
      return;
    }

    const targetEmail = (cfg.kontak && cfg.kontak.email) || (cfg.biodata && cfg.biodata.email) || 'email@contoh.com';

    // Mode endpoint (Formspree/Getform/etc)
    if (cfg.formMode === 'endpoint' && cfg.formEndpoint) {
      try {
        note.textContent = 'Mengirim...';
        const res = await fetch(cfg.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ nama, email, pesan })
        });
        if (!res.ok) throw new Error('Gagal');
        note.textContent = 'Pesan terkirim. Terima kasih!';
        form.reset();
      } catch (err) {
        note.textContent = 'Gagal mengirim. Coba lagi atau hubungi via email.';
        note.classList.add('error');
      }
      return;
    }

    // Default: mailto
    const subject = encodeURIComponent(`Pesan dari ${nama} (Website CV)`);
    const body = encodeURIComponent(`Nama: ${nama}\nEmail: ${email}\n\n${pesan}`);
    const mailto = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    note.textContent = 'Membuka aplikasi email...';
    window.location.href = mailto;
    form.reset();
  });
}

// ===== Footer year =====
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
