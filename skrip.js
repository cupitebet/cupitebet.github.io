// Menu HP, jeda animasi, dan gerakan yang hanya jalan saat terlihat di layar
{
  const semua = s => document.querySelectorAll(s);
  const buka = document.getElementById('buka'), menu = document.getElementById('menu');
  const setMenu = on => { menu.classList.toggle('on', on); buka.setAttribute('aria-expanded', on); };
  buka.addEventListener('click', () => setMenu(!menu.classList.contains('on')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const jeda = document.getElementById('jeda');
  jeda.addEventListener('click', () => {
    const diam = document.body.classList.toggle('diam');
    jeda.textContent = diam ? 'Jalankan animasi' : 'Jeda animasi';
  });

  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hitung = el => {
    const akhir = +el.dataset.hitung, mulai = performance.now();
    const langkah = t => {
      const p = Math.max(0, Math.min(1, (t - mulai) / 1400));
      const n = Math.round(akhir * (1 - (1 - p) ** 3)).toLocaleString('id-ID');
      el.textContent = (el.dataset.depan || '') + n + (el.dataset.belakang || '');
      if (p < 1) requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  };

  const lihatGerak = new IntersectionObserver(daftar => {
    for (const d of daftar) d.target.classList.toggle('main', d.isIntersecting);
  }, { rootMargin: '60px' });
  semua('[data-gerak]').forEach(el => lihatGerak.observe(el));

  const sekali = new IntersectionObserver(daftar => {
    for (const d of daftar) if (d.isIntersecting) {
      sekali.unobserve(d.target);
      d.target.classList.add('sudah');
      if (d.target.dataset.hitung && !tenang) hitung(d.target);
    }
  }, { threshold: 0.3 });
  semua('.graf,[data-hitung]').forEach(el => sekali.observe(el));
}
