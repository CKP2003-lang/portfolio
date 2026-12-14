const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

if (PROFILE.name) {
  $('heroName').textContent = PROFILE.name;
  $('heroName').classList.remove('placeholder-text');
  $('navName').textContent = PROFILE.name;
  $('footName').textContent = PROFILE.name;
  document.title = PROFILE.name + ' | ผลงาน';
}
if (PROFILE.role) $('heroRole').textContent = PROFILE.role;
if (PROFILE.bio) $('heroBio').textContent = PROFILE.bio;
$('year').textContent = new Date().getFullYear();

$('worksGrid').innerHTML = WORKS.map(w => {
  const empty = !w.title;
  const img = w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy">` : (empty ? 'ที่ว่างสำหรับรูปผลงาน' : '');
  const link = w.link ? `<a class="card-link" href="${esc(w.link)}" target="_blank" rel="noopener">ดูผลงาน →</a>` : '';
  const gal = (w.gallery || []).map(g => `<img src="${esc(g)}" alt="${esc(w.title)}" loading="lazy">`).join('');
  const tags = (w.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');
  const badge = w.badge ? `<span class="badge">${esc(w.badge)}</span>` : '';
  const feat = gal ? 'feature' : '';
  return `<article class="card ${empty ? 'is-empty' : ''} ${feat}">
    <div class="card-media"><div class="card-img">${img}</div>${gal ? `<div class="gallery">${gal}</div>` : ''}</div>
    <div class="card-body">
      ${badge}
      <h3 class="font-semibold ${empty ? 'text-neutral-400' : 'text-lg'}">${empty ? '[ชื่อผลงาน]' : esc(w.title)}</h3>
      <p class="text-sm text-neutral-500 leading-relaxed whitespace-pre-line">${empty ? '[คำอธิบายผลงานสั้นๆ]' : esc(w.desc)}</p>
      ${tags ? `<div class="flex flex-wrap gap-2 mt-1">${tags}</div>` : ''}
      ${link}
    </div></article>`;
}).join('');

$('skillsList').innerHTML = SKILLS.length
  ? SKILLS.map(s => `<span class="chip">${esc(s)}</span>`).join('')
  : ['[ทักษะที่ 1]', '[ทักษะที่ 2]', '[ทักษะที่ 3]', '[ทักษะที่ 4]'].map(s => `<span class="chip is-empty">${s}</span>`).join('');

$('certList').innerHTML = CERTS.map(([d, t]) => `<li class="cert-item"><b>${esc(d)}</b> ${esc(t)}</li>`).join('');

$('langList').innerHTML = LANGS.map(s => `<span class="chip">${esc(s)}</span>`).join('');

$('contactList').innerHTML = CONTACTS.map(c => {
  if (!c.value) return `<div class="contact-item is-empty"><span>${esc(c.label)}</span><span>[ที่ว่าง]</span></div>`;
  const val = c.href
    ? `<a class="ci-val" href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.value)}</a>`
    : `<span class="ci-val">${esc(c.value)}</span>`;
  const copy = c.copy ? `<button class="copy-btn" data-copy="${esc(c.value)}" type="button">คัดลอก</button>` : '';
  return `<div class="contact-item"><span class="ci-label">${esc(c.label)}</span><span class="ci-right">${val}${copy}</span></div>`;
}).join('');

// รูปโปรไฟล์เอียงตามเมาส์ (จอคอม)
(function () {
  const w = $('avatarWrap');
  if (!w || !matchMedia('(hover: hover) and (min-width: 768px)').matches) return;
  addEventListener('pointermove', e => {
    const r = w.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth;
    const dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
    w.style.transform = `perspective(700px) rotateY(${dx * 24}deg) rotateX(${-dy * 24}deg)`;
  }, { passive: true });
})();

// ปุ่มคัดลอก
document.querySelectorAll('.copy-btn').forEach(b => b.addEventListener('click', async () => {
  const txt = b.dataset.copy;
  try { await navigator.clipboard.writeText(txt); }
  catch { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
  b.textContent = 'คัดลอกแล้ว ✓'; b.classList.add('done');
  setTimeout(() => { b.textContent = 'คัดลอก'; b.classList.remove('done'); }, 1500);
}));

// ข้อความพิมพ์ทีละตัวอักษรหน้าแรก
(function () {
  const el = $('typed');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = TYPED.join(' · '); return; }
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = TYPED[w];
    c += del ? -1 : 1;
    el.textContent = word.slice(0, c);
    let d = del ? 40 : 90;
    if (!del && c === word.length) { del = true; d = 1400; }
    else if (del && c === 0) { del = false; w = (w + 1) % TYPED.length; d = 350; }
    setTimeout(tick, d);
  })();
})();

// แถบความคืบหน้า + ไฮไลต์เมนูตามส่วนที่ดูอยู่
const spyLinks = [...document.querySelectorAll('#nav a, #navMobile a')];
const spySecs = ['works', 'certs', 'skills', 'contact'].map(id => $(id));
function onScroll() {
  const h = document.documentElement;
  $('progress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  let cur = '';
  spySecs.forEach(s => { if (s.getBoundingClientRect().top <= 120) cur = s.id; });
  if (h.scrollTop + h.clientHeight >= h.scrollHeight - 4) cur = 'contact';
  spyLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// ----- ตัวเลขเด่นหน้าแรก (นับจากข้อมูลจริงที่ให้มา) -----
$('heroStats').innerHTML = STATS.map(s =>
  `<div class="stat"><div class="stat-n">${esc(s.n)}</div><div class="stat-l">${esc(s.label)}</div></div>`).join('');

// ตัวเลขนับขึ้นเมื่อเลื่อนมาถึง
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    cio.unobserve(en.target);
    const el = en.target, end = parseInt(el.dataset.end, 10), t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  document.querySelectorAll('.stat-n').forEach(el => { el.dataset.end = el.textContent; el.textContent = '0'; cio.observe(el); });
}

// ----- Lightbox: กดรูปเพื่อขยาย -----
const lb = { list: [], i: 0 };
const lbEl = $('lightbox'), lbImg = $('lbImg');
function lbShow() {
  lbImg.src = lb.list[lb.i];
  $('lbCount').textContent = lb.list.length > 1 ? `${lb.i + 1} / ${lb.list.length}` : '';
  const multi = lb.list.length > 1;
  $('lbPrev').style.display = $('lbNext').style.display = multi ? '' : 'none';
}
function lbOpen(list, i) { lb.list = list; lb.i = i; lbShow(); lbEl.hidden = false; document.body.style.overflow = 'hidden'; }
function lbClose() { lbEl.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; }
function lbStep(d) { lb.i = (lb.i + d + lb.list.length) % lb.list.length; lbShow(); }

document.querySelectorAll('#worksGrid .card').forEach(card => {
  const imgs = [...card.querySelectorAll('.card-media img')];
  imgs.forEach((im, i) => { im.style.cursor = 'zoom-in'; im.addEventListener('click', () => lbOpen(imgs.map(x => x.getAttribute('src')), i)); });
});
const certLink = document.querySelector('#certs a');
if (certLink) certLink.addEventListener('click', e => { e.preventDefault(); lbOpen([certLink.getAttribute('href')], 0); });

$('lbClose').addEventListener('click', lbClose);
$('lbPrev').addEventListener('click', () => lbStep(-1));
$('lbNext').addEventListener('click', () => lbStep(1));
lbEl.addEventListener('click', e => { if (e.target === lbEl) lbClose(); });
document.addEventListener('keydown', e => {
  if (lbEl.hidden) return;
  if (e.key === 'Escape') lbClose();
  if (e.key === 'ArrowLeft') lbStep(-1);
  if (e.key === 'ArrowRight') lbStep(1);
});

// ----- แอนิเมชันค่อยๆ ขึ้นตอนเลื่อน -----
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.section-title, .card, .chip, .cert-item, #certs a, .contact-item, .stat').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });
}

$('menuBtn').addEventListener('click', () => $('navMobile').classList.toggle('hidden'));
$('navMobile').addEventListener('click', e => { if (e.target.tagName === 'A') $('navMobile').classList.add('hidden'); });
