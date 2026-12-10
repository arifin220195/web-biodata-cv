// Mobile nav toggle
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

// Contact form demo handler (no backend)
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');

if (form && note) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.classList.remove('error');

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

    // Demo: build mailto link so the message can actually be sent
    const subject = encodeURIComponent(`Pesan dari ${nama} (Website CV)`);
    const body = encodeURIComponent(`Nama: ${nama}\nEmail: ${email}\n\n${pesan}`);
    const mailto = `mailto:email@contoh.com?subject=${subject}&body=${body}`;

    note.textContent = 'Membuka aplikasi email...';
    window.location.href = mailto;
    form.reset();
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
