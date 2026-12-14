// ข้อมูลมาจาก data.js (แก้ที่นั่นที่เดียว)
const D = window.SITE_DATA;
const { PROFILE, SKILLS, LANGS, CERTS } = D;
const WORKS = D.WORKS.map(w => ({ ...w, images: [w.image, ...(w.gallery || [])].filter(Boolean) }));
const CONTACTS = D.CONTACTS.map(c => ({ ...c, label: c.label.toLowerCase() }));
const STATS = D.STATS.map(s => [s.n, s.label]);

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const screen = $('screen'), input = $('cmd');
let busy = false;
const history = []; let hi = 0;

const EMBED = !document.body.classList.contains('terminal-page');
function scrollDown() { if (EMBED) screen.scrollTop = screen.scrollHeight; else window.scrollTo(0, document.body.scrollHeight); }
const canFocus = () => !EMBED && matchMedia('(hover: hover)').matches;
function addLine(html, cls = '') {
  const d = document.createElement('div');
  d.className = 'line out ' + cls;
  d.innerHTML = html;
  screen.appendChild(d);
  scrollDown();
  return d;
}
async function out(lines, delay = 35) {
  for (const l of lines) { addLine(l); if (!reduce) await sleep(delay); }
}
async function echo(cmd) {
  const d = document.createElement('div');
  d.className = 'line cmdline';
  d.innerHTML = '<span class="ps1">apipor@portfolio:~$</span> <span class="txt"></span><span class="caret"></span>';
  screen.appendChild(d);
  const t = d.querySelector('.txt');
  if (reduce) t.textContent = cmd;
  else for (const ch of cmd) { t.textContent += ch; await sleep(28 + Math.random() * 40); }
  d.querySelector('.caret').remove();
  scrollDown();
}

// ---------- คำสั่ง ----------
const CMDS = {
  help: async () => out([
    '<span class="h">คำสั่งที่ใช้ได้</span>',
    '  <span class="ok">whoami</span>     แนะนำตัว',
    '  <span class="ok">awards</span>     สรุปรางวัล',
    '  <span class="ok">works</span>      ผลงาน',
    '  <span class="ok">certs</span>      เกียรติบัตร',
    '  <span class="ok">skills</span>     ทักษะและภาษาที่ใช้',
    '  <span class="ok">contact</span>    ช่องทางติดต่อ',
    '  <span class="ok">clear</span>      ล้างหน้าจอ',
    '<span class="dim">ลองพิมพ์ หรือกดปุ่มด้านล่าง · ↑ เรียกคำสั่งเดิม · Tab เติมคำให้</span>',
  ]),
  whoami: async () => {
    await out([
      `<span class="ok">${esc(PROFILE.name)}</span>  <span class="dim">// ${esc(PROFILE.role)}</span>`,
      '',
      ...(EMBED ? [] : [esc(PROFILE.bio), '']),
      EMBED ? '<span class="dim">👇 กดปุ่มด้านล่างเพื่อดูผลงาน รางวัล หรือช่องทางติดต่อ</span>' : '<span class="dim">พิมพ์ <span class="ok">works</span> เพื่อดูผลงาน หรือ <span class="ok">help</span> เพื่อดูคำสั่งทั้งหมด</span>',
    ]);
  },
  awards: async () => out([
    '<span class="h">$ cat awards.log</span>',
    ...STATS.map(([n, l]) => `  <span class="ok">[${esc(n)}]</span> ${esc(l)}`),
  ]),
  works: async () => {
    addLine('<span class="h">$ ls works/</span>');
    for (const [i, w] of WORKS.entries()) {
      const imgs = w.images.map(src => `<a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="" loading="lazy"></a>`).join('');
      const tags = w.tags.map(t => `<span class="ttag">${esc(t)}</span>`).join('');
      addLine(`<div class="tblock"><div class="ok">[${i + 1}] ${esc(w.title)}</div><div class="dim">// ${esc(w.badge)}</div><div style="margin-top:.4rem">${esc(w.desc)}</div><div style="margin-top:.4rem">${tags}</div><div class="imgs">${imgs}</div></div>`);
      if (!reduce) await sleep(180);
    }
  },
  certs: async () => {
    await out([
      '<span class="h">$ ls certs/</span>',
      ...CERTS.map(([d, t]) => `  <span class="ok">[${esc(d)}]</span> ${esc(t)}`),
      '<span class="dim">จาก สำนักงานคณะกรรมการการอาชีวศึกษา</span>',
    ]);
    addLine('<div class="imgs"><a href="images/certificates.webp" target="_blank" rel="noopener"><img src="images/certificates.webp" alt="เกียรติบัตร" loading="lazy" style="height:170px"></a></div>');
  },
  skills: async () => out([
    '<span class="h">$ cat skills.txt</span>',
    ...SKILLS.map(s => `  <span class="ok">+</span> ${esc(s)}`),
    '',
    '<span class="h">$ cat languages.txt</span>',
    '  ' + LANGS.map(l => `<span class="ttag">${esc(l)}</span>`).join(''),
  ]),
  contact: async () => {
    await out(['<span class="h">$ cat contact.txt</span>']);
    CONTACTS.forEach(c => {
      const v = c.href ? `<a href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.value)}</a>` : esc(c.value);
      const cp = c.copy ? `<button class="copy" data-c="${esc(c.value)}" type="button">copy</button>` : '';
      addLine(`  <span class="dim">${esc(c.label.padEnd(10, ' '))}</span> ${v}${cp}`);
    });
  },
  clear: async () => { screen.innerHTML = ''; },
};
CMDS['sudo hire-me'] = async () => {
  await out(['<span class="warn" style="color:var(--warn)">[sudo] password for recruiter: ********</span>'], 400);
  await sleep(reduce ? 0 : 500);
  await out(['<span class="ok">[ OK ]</span> access granted. เปิดช่องทางติดต่อให้แล้วครับ'], 100);
  await CMDS.contact();
};
const ALIASES = { ls: 'works', about: 'whoami', '?': 'help', cls: 'clear', contacts: 'contact', award: 'awards', cert: 'certs', skill: 'skills' };

async function run(raw) {
  const cmd = raw.trim().replace(/\s+/g, ' ');
  if (!cmd) return;
  busy = true; input.disabled = true;
  history.push(cmd); hi = history.length;
  await echo(cmd);
  const key = CMDS[cmd.toLowerCase()] ? cmd.toLowerCase() : ALIASES[cmd.toLowerCase()];
  if (key) await CMDS[key]();
  else if (/^sudo\b/i.test(cmd)) await out(['<span class="err">sudo: permission denied — ลอง <span class="ok">sudo hire-me</span> ดูครับ</span>']);
  else await out([`<span class="err">bash: ${esc(cmd.split(' ')[0])}: command not found</span> <span class="dim">(พิมพ์ help)</span>`]);
  addLine('');
  busy = false; input.disabled = false;
  if (canFocus()) input.focus();
  scrollDown();
}

// ---------- ปุ่มลัด + อินพุต ----------
$('chips').innerHTML = ['whoami', 'awards', 'works', 'certs', 'skills', 'contact', 'sudo hire-me', 'clear']
  .map(c => `<button class="tchip" type="button" data-cmd="${c}">${c}</button>`).join('');
$('chips').addEventListener('click', e => { const b = e.target.closest('[data-cmd]'); if (b && !busy) run(b.dataset.cmd); });
$('form').addEventListener('submit', e => { e.preventDefault(); if (busy) return; const v = input.value; input.value = ''; run(v); });
input.addEventListener('keydown', e => {
  if (e.key === 'ArrowUp' && history.length) { hi = Math.max(0, hi - 1); input.value = history[hi]; e.preventDefault(); }
  if (e.key === 'ArrowDown' && history.length) { hi = Math.min(history.length, hi + 1); input.value = history[hi] || ''; e.preventDefault(); }
  if (e.key === 'Tab') {
    e.preventDefault();
    const m = Object.keys(CMDS).filter(c => c.startsWith(input.value.toLowerCase()));
    if (input.value && m.length) input.value = m[0];
  }
});
document.addEventListener('click', async e => {
  const b = e.target.closest('.copy'); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.c); } catch { }
  b.textContent = 'copied ✓'; setTimeout(() => b.textContent = 'copy', 1400);
});
screen.addEventListener('click', () => { if (canFocus()) input.focus(); });

// ---------- บูต ----------
async function boot() {
  if (EMBED) {
    // เวอร์ชันฝังในหน้าเว็บ: โชว์น้อยๆ แค่แนะนำตัว แล้วให้กดปุ่มเลือกดูเอง
    await run('whoami');
    return;
  }
  busy = true; input.disabled = true;
  await out([
    '<span class="dim">BIOS v2.0 · Portfolio OS</span>',
    '<span class="ok">[ OK ]</span> loading profile ...',
    '<span class="ok">[ OK ]</span> mounting works/ certs/ skills/',
    '<span class="ok">[ OK ]</span> ready.',
    '',
  ], 140);
  busy = false; input.disabled = false;
  await run('whoami');
  await run('help');
}
if (EMBED && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); boot(); } }, { threshold: 0.35 });
  io.observe(screen.closest('.win'));
} else boot();
