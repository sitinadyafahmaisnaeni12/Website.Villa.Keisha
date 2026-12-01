// Menandai bahwa JavaScript aktif (dipakai untuk animasi saat digulir)
document.documentElement.classList.add('js');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Menu navigasi di ponsel
const tombolMenu = $('.tombol-menu'), menu = $('#menu');
function aturMenu(buka) {
  tombolMenu.setAttribute('aria-expanded', buka);
  tombolMenu.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
  menu.classList.toggle('buka-menu', buka);
}
tombolMenu.addEventListener('click', () => aturMenu(!menu.classList.contains('buka-menu')));
$$('a', menu).forEach(a => a.addEventListener('click', () => aturMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') aturMenu(false); });

// 2. Garis progres, tombol ke atas, dan menu aktif
function saatGulir() {
  const maks = document.documentElement.scrollHeight - innerHeight;
  $('.progres').style.transform = `scaleX(${maks ? scrollY / maks : 0})`;
  $('.ke-atas').classList.toggle('tampil', scrollY > 500);
  let aktif = '';
  $$('main section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) aktif = s.id; });
  $$('a', menu).forEach(a => a.classList.toggle('aktif', a.getAttribute('href') === '#' + aktif));
}
addEventListener('scroll', saatGulir, { passive: true });
saatGulir();

// 3. Animasi muncul saat digulir dan angka berhitung
function hitung(el) {
  const akhir = Number(el.dataset.angka), mulai = performance.now();
  (function langkah(t) {
    const p = Math.min(Math.max((t - mulai) / 1400, 0), 1);
    el.textContent = Math.round(akhir * p);
    if (p < 1) requestAnimationFrame(langkah);
  })(mulai);
}
const pengamat = new IntersectionObserver(daftar => daftar.forEach(d => {
  if (!d.isIntersecting) return;
  d.target.classList.add('terlihat');
  if (d.target.dataset.angka && !tenang) hitung(d.target);
  pengamat.unobserve(d.target);
}), { threshold: 0.12 });
$$('.muncul, [data-angka]').forEach(el => pengamat.observe(el));

// 4. FAQ buka-tutup
$$('.tanya button').forEach(b => b.addEventListener('click', () => {
  const buka = b.closest('.tanya').classList.toggle('terbuka');
  b.setAttribute('aria-expanded', buka);
}));

// 5. Perbesar foto galeri
const lihat = $('.lihat');
$$('.buka').forEach(b => b.addEventListener('click', () => {
  $('img', lihat).src = b.dataset.src;
  $('img', lihat).alt = b.dataset.ket;
  $('p', lihat).textContent = b.dataset.ket;
  lihat.showModal();
}));
$('button', lihat).onclick = () => lihat.close();
lihat.addEventListener('click', e => { if (e.target === lihat) lihat.close(); });
