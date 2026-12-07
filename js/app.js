/* AgentLab — logic giao diện & trang */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('al_' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('al_' + k, JSON.stringify(v)); } catch {} }
};
const PAGE = document.body.dataset.page;
const lvBadge = l => `<span class="badge b-${l}">${LV_LABEL[l]}</span>`;

/* ---------- Theme ---------- */
function applyTheme(t) { document.documentElement.dataset.theme = t; store.set('theme', t); const b = $('#theme'); if (b) b.textContent = t === 'light' ? '🌙' : '☀️'; }
applyTheme(store.get('theme', 'dark'));

/* ---------- Toast ---------- */
function toast(msg) {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- Header / Footer ---------- */
function layout() {
  const cur = location.pathname.split('/').pop() || 'index.html';
  $('#site-header').innerHTML = `<a class="skip" href="#app">Bỏ qua điều hướng</a>
  <header class="header" id="hdr"><div class="container nav">
    <a class="logo" href="index.html" aria-label="AgentLab — trang chủ"><i></i><b>AGENT</b>LAB</a>
    <ul class="menu" id="menu">${NAV.map(([h, n]) => `<li><a href="${h}" class="${h === cur ? 'active' : ''}">${n}</a></li>`).join('')}</ul>
    <div class="nav-actions">
      <button class="icon-btn" id="searchBtn" aria-label="Tìm kiếm" title="Tìm kiếm">🔍</button>
      <button class="icon-btn" id="theme" aria-label="Chuyển giao diện sáng / tối" title="Chuyển giao diện sáng / tối"></button>
      <a class="btn btn-primary btn-sm btn-hide" href="lo-trinh.html">Bắt đầu học</a>
      <button class="icon-btn burger" id="burger" aria-label="Mở menu" aria-expanded="false">☰</button>
    </div></div></header>`;
  $('#site-footer').innerHTML = `<footer class="footer"><div class="container">
    <div class="f-grid">
      <div><a class="logo" href="index.html"><i></i><b>AGENT</b>LAB</a><p>AgentLab – nơi người mới tự học AI Agent &amp; Vibe Coding bằng tiếng Việt, từ số 0 đến sản phẩm đầu tiên.</p></div>
      <div><h4>Học</h4><ul><li><a href="lo-trinh.html">Lộ trình</a></li><li><a href="bai-hoc.html">Bài học</a></li><li><a href="du-an.html">Dự án</a></li></ul></div>
      <div><h4>Tài nguyên</h4><ul><li><a href="blog.html">Blog</a></li><li><a href="cong-cu.html">Công cụ</a></li><li><a href="cong-cu.html#prompt">Prompt mẫu</a></li><li><a href="cong-cu.html#glossary">Glossary</a></li><li><a href="faq.html">FAQ</a></li></ul></div>
      <div><h4>Kết nối</h4><ul><li><a href="ve-toi.html">Về tôi</a></li><li><a href="lien-he.html">Liên hệ</a></li><li><a href="cong-dong.html">Cộng đồng</a></li>${Object.entries(SITE.social).map(([n, u]) => `<li><a href="${u}" rel="noopener">${n}</a></li>`).join('')}</ul></div>
    </div>
    <div class="copy-r">© 2026 AgentLab. Đã đăng ký bản quyền. Được xây dựng cùng AI 💜 · <a href="bao-mat.html">Chính sách bảo mật</a> · <a href="bao-mat.html#dieu-khoan">Điều khoản sử dụng</a></div>
  </div></footer>
  <div class="overlay" id="searchOv" role="dialog" aria-label="Tìm kiếm"><div class="search-box">
    <input class="input" id="q" type="search" placeholder="Tìm bài học, ví dụ: prompt, RAG, chatbot…" aria-label="Từ khóa tìm kiếm"><div class="results" id="results"></div></div></div>
  <div class="cookie" id="cookie"><span>Chúng tôi dùng cookie để cải thiện trải nghiệm của bạn.</span><span><button class="btn btn-grad btn-sm" id="ck">Đồng ý</button> <a class="btn btn-ghost btn-sm" href="bao-mat.html">Tìm hiểu thêm</a></span></div>`;

  applyTheme(store.get('theme', 'dark'));
  $('#theme').onclick = () => applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
  $('#burger').onclick = e => { const o = $('#menu').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); };
  const hdr = $('#hdr'); const sc = () => hdr.classList.toggle('scrolled', scrollY > 30); sc(); addEventListener('scroll', sc, { passive: true });
  if (!store.get('cookie', false)) $('#cookie').classList.add('show');
  $('#ck').onclick = () => { store.set('cookie', true); $('#cookie').classList.remove('show'); };
  initSearch();
}

/* ---------- Search ---------- */
function initSearch() {
  const ov = $('#searchOv'), q = $('#q'), res = $('#results');
  const index = [
    ...LESSONS.map(l => ({ t: l.title, k: l.cat + ' ' + l.desc, tag: 'Bài học', u: `bai-hoc.html#/${l.id}` })),
    ...PROJECTS.map(p => ({ t: p.title, k: p.result, tag: 'Dự án', u: `du-an.html#/${p.id}` })),
    ...POSTS.map(p => ({ t: p.title, k: p.desc + p.cat, tag: 'Blog', u: `blog.html#/${p.id}` })),
    ...GLOSSARY.map(g => ({ t: g[0], k: g[1], tag: 'Thuật ngữ', u: 'cong-cu.html#glossary' })),
    ...FAQ.map(f => ({ t: f[0], k: f[1], tag: 'FAQ', u: 'faq.html' }))
  ];
  const open = () => { ov.classList.add('open'); q.value = ''; render(''); q.focus(); };
  const close = () => ov.classList.remove('open');
  const render = v => {
    v = v.trim().toLowerCase();
    const r = v ? index.filter(i => (i.t + ' ' + i.k).toLowerCase().includes(v)).slice(0, 12) : index.slice(0, 6);
    res.innerHTML = r.length ? r.map(i => `<a href="${i.u}"><span>${esc(i.t)}</span><small>${i.tag}</small></a>`).join('') : `<p class="empty">Không tìm thấy kết quả cho "${esc(v)}". Thử từ khóa khác nhé.</p>`;
  };
  $('#searchBtn').onclick = open; q.oninput = () => render(q.value);
  ov.onclick = e => { if (e.target === ov || e.target.closest('a')) close(); };
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open(); } });
}

/* ---------- Hero art (SVG) ---------- */
const HERO_SVG = `<svg class="hero-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>
<radialGradient id="sun" cx="68%" cy="22%" r="55%"><stop offset="0" stop-color="#fff2e6" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ef"/><stop offset="1" stop-color="#e9a9d4"/></linearGradient>
<linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c79be6"/><stop offset="1" stop-color="#7d62c9"/></linearGradient>
<linearGradient id="m3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b5cc4"/><stop offset="1" stop-color="#3d2a85"/></linearGradient>
<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c9ea" stop-opacity="0"/><stop offset="1" stop-color="#d8b0f0" stop-opacity=".75"/></linearGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a7ee0"/><stop offset="1" stop-color="#2c1d63"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#ffd27a"/><stop offset=".4" stop-color="#ffb35a" stop-opacity=".6"/><stop offset="1" stop-color="#ff9f4a" stop-opacity="0"/></radialGradient>
<filter id="blur"><feGaussianBlur stdDeviation="6"/></filter>
</defs>
<rect width="1600" height="900" fill="url(#sun)"/>
<g opacity=".55" fill="#fff"><ellipse cx="300" cy="150" rx="150" ry="22"/><ellipse cx="420" cy="132" rx="110" ry="20"/><ellipse cx="1180" cy="110" rx="170" ry="20"/><ellipse cx="1000" cy="170" rx="120" ry="16"/></g>
<path d="M0 520 L260 300 L420 430 L650 250 L860 440 L1060 270 L1320 430 L1600 300 L1600 900 L0 900Z" fill="url(#m1)"/>
<path d="M0 600 L180 470 L360 560 L560 420 L760 560 L980 440 L1220 570 L1420 450 L1600 540 L1600 900 L0 900Z" fill="url(#m2)" opacity=".95"/>
<rect y="520" width="1600" height="200" fill="url(#mist)"/>
<g fill="#5a43a8" opacity=".75"><path d="M0 700 L0 600 l14 40 l12-60 l12 70 l14-50 l12 60 l14-70 l12 80z" transform="translate(0 0)"/>
${Array.from({ length: 40 }, (_, i) => { const x = i * 42 + (i % 3) * 8, h = 70 + (i * 37 % 60); return `<path d="M${x} 720 l14 -${h} l14 ${h}z"/>`; }).join('')}</g>
<path d="M0 760 Q400 700 800 740 T1600 720 L1600 900 L0 900Z" fill="url(#m3)"/>
<rect y="760" width="1600" height="140" fill="url(#water)" opacity=".9"/>
<!-- đồi + chùa -->
<path d="M40 800 Q120 640 330 620 Q520 630 600 760 L620 800Z" fill="#3a2a86"/>
<path d="M80 790 Q170 660 330 650 Q480 660 560 770Z" fill="#4d3aa0" opacity=".7"/>
<g transform="translate(250 330)">
  <path d="M118 88 L128 -70 L138 88Z" fill="#2c3c78"/>
  <path d="M-30 150 Q80 90 130 80 Q190 90 290 150 Q200 140 130 130 Q60 140 -30 150Z" fill="#26407a"/>
  <rect x="30" y="148" width="190" height="130" fill="#6b3a58"/>
  <rect x="55" y="170" width="140" height="95" fill="#ffb25a" opacity=".9"/>
  <ellipse cx="125" cy="235" rx="45" ry="60" fill="url(#glow)"/>
  <path d="M10 148 H240" stroke="#2a1a50" stroke-width="10"/>
  ${[30, 60, 90, 120, 150, 180, 210].map(x => `<rect x="${x + 6}" y="150" width="6" height="128" fill="#4a2a50"/>`).join('')}
  <circle cx="-8" cy="165" r="28" fill="url(#glow)"/><circle cx="256" cy="165" r="28" fill="url(#glow)"/>
  <circle cx="-8" cy="165" r="7" fill="#ffd98a"/><circle cx="256" cy="165" r="7" fill="#ffd98a"/>
</g>
<!-- bậc thang -->
<path d="M390 620 L520 760 L420 770 L330 640Z" fill="#a98fe0" opacity=".85"/>
<!-- cầu -->
<g><path d="M820 780 Q1000 640 1180 780" stroke="#7b4a6e" stroke-width="30" fill="none"/><path d="M820 760 Q1000 620 1180 760" stroke="#c07a8a" stroke-width="10" fill="none"/>
${Array.from({ length: 9 }, (_, i) => { const x = 850 + i * 40; return `<rect x="${x}" y="${690 + Math.abs(i - 4) * 12}" width="5" height="50" fill="#c07a8a"/>`; }).join('')}</g>
<!-- đèn đá -->
<g transform="translate(1390 640)"><rect x="-6" y="40" width="12" height="90" fill="#2a1d5e"/><rect x="-30" y="26" width="60" height="16" rx="4" fill="#2a1d5e"/><rect x="-22" y="-8" width="44" height="36" fill="#2a1d5e"/><circle cx="0" cy="10" r="46" fill="url(#glow)"/><rect x="-10" y="2" width="20" height="18" fill="#ffd27a"/><path d="M-36 -8 L0 -34 L36 -8Z" fill="#2a1d5e"/></g>
<!-- hạc -->
<g fill="#eef0ff" opacity=".95"><path d="M690 800 q8 -60 18 -64 q4 -2 3 4 q-6 20 -4 60z"/><ellipse cx="704" cy="800" rx="22" ry="9"/><path d="M780 810 q8 -60 18 -64 q4 -2 3 4 q-6 20 -4 60z"/><ellipse cx="794" cy="810" rx="22" ry="9"/></g>
<!-- đá tiền cảnh -->
<path d="M0 900 L0 700 Q40 650 100 690 Q150 760 130 900Z" fill="#1c1240"/>
<path d="M1600 900 L1600 760 Q1500 700 1400 770 Q1330 840 1360 900Z" fill="#1c1240"/>
<path d="M0 900 Q300 860 600 890 T1200 880 T1600 900Z" fill="#150d36"/>
<g fill="#e56a96" opacity=".85"><ellipse cx="40" cy="845" rx="22" ry="8"/><ellipse cx="1420" cy="845" rx="26" ry="9"/><ellipse cx="1500" cy="815" rx="20" ry="7"/></g>
</svg>`;

/* Petals */
function petals() {
  const c = $('#petals'); if (!c || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const x = c.getContext('2d'); let w, h, P = [];
  const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; }; size(); addEventListener('resize', size);
  const mk = () => ({ x: Math.random() * w, y: -20 - Math.random() * h, s: 4 + Math.random() * 7, v: .5 + Math.random() * 1.1, d: Math.random() * 6.28, r: Math.random() * 6.28 });
  P = Array.from({ length: 36 }, mk);
  (function f() {
    x.clearRect(0, 0, w, h);
    P.forEach(p => {
      p.y += p.v; p.d += .02; p.x += Math.sin(p.d) * .8 + .3; p.r += .02;
      if (p.y > h + 20 || p.x > w + 20) Object.assign(p, mk(), { y: -20, x: Math.random() * w });
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = 'rgba(255,214,230,.85)';
      x.beginPath(); x.ellipse(0, 0, p.s, p.s * .55, 0, 0, 6.28); x.fill(); x.restore();
    });
    requestAnimationFrame(f);
  })();
}

/* ---------- Shared components ---------- */
const head = (tag, h, p) => `<div class="sec-head reveal"><span class="tag">${tag}</span><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
const pageHero = (h, p) => `<div class="page-hero"><div class="container"><h1>${h}</h1><p>${p}</p></div></div>`;
const newsletter = (title = 'Nhận lộ trình 30 ngày + bộ prompt mẫu miễn phí', sub = 'Để lại email, bạn sẽ nhận ngay <em>Checklist 30 ngày xây AI Agent</em> và mỗi tuần một mẹo ngắn — không spam, hủy bất cứ lúc nào.') => `
<section><div class="container"><div class="newsletter reveal"><h2>${title}</h2><p>${sub}</p>
<form class="nl-form" novalidate><input class="input" type="email" name="email" placeholder="ten@email.com" aria-label="Email của bạn" required>
<button class="btn btn-primary" type="submit">Nhận tài liệu miễn phí</button></form>
<div class="msg" role="status" aria-live="polite" style="color:#fff"></div>
<p class="small">🔒 Mình tôn trọng quyền riêng tư của bạn. Xem <a href="bao-mat.html"><u>Chính sách bảo mật</u></a>.</p></div></div></section>`;
const ctaFinal = `<section><div class="container cta-final reveal"><h2>Hôm nay bắt đầu — một tháng nữa bạn đã có AI Agent của riêng mình.</h2><a class="btn btn-grad" href="lo-trinh.html">Bắt đầu học miễn phí →</a></div></section>`;
const levelCard = l => `<div class="card hover reveal"><div class="ico">${l.icon}</div><h3>${l.name}</h3><p>${l.goal}</p><p style="margin-top:10px"><span class="badge ${l.badge}">${l.time}</span></p></div>`;
const projCard = p => `<a class="card hover reveal" href="du-an.html#/${p.id}"><div class="cardlist" style="display:contents"><div class="thumb" style="--c1:#ff8fb8;--c2:#7b6cf0">${p.icon}</div><h3>${p.title}</h3><p>${p.result}</p><p style="margin-top:8px">${lvBadge(p.level)}<span class="badge b-x">⏱ ${p.time}</span></p></div></a>`;

/* ---------- Pages ---------- */
const pages = {};

pages.home = () => `
<section class="hero">${HERO_SVG}<canvas id="petals"></canvas>
<div class="container"><div class="hero-copy">
  <span class="eyebrow">🚀 Miễn phí · Học bằng tiếng Việt · Dành cho người mới</span>
  <h1>Tự xây <em>AI Agent</em> đầu tiên của bạn — dù chưa từng viết một dòng code</h1>
  <p class="lead">Bạn không cần là lập trình viên. Chỉ cần biết mô tả điều mình muốn, AI sẽ giúp bạn biến nó thành sản phẩm thật. AgentLab dẫn bạn từng bước — từ khái niệm đầu tiên đến một AI Agent chạy được.</p>
  <div class="hero-cta"><a class="btn btn-primary" href="lo-trinh.html">Bắt đầu học ngay →</a><a class="btn btn-ghost" style="color:#fff" href="lo-trinh.html#cap-1">Xem lộ trình 30 ngày</a></div>
  <div class="trust"><span>✔ Không cần thẻ tín dụng</span><span>✔ Không cần biết code</span><span>✔ Học theo tốc độ của bạn</span></div>
</div></div><div class="scroll-hint">Cuộn xuống ↓</div></section>

<section class="stats"><div class="container"><div class="grid g4">
  ${[['40+', 'bài học ngắn'], ['12', 'dự án thực hành'], ['3', 'cấp độ rõ ràng'], ['100%', 'miễn phí']].map(s => `<div class="stat reveal"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}
</div></div></section>

<section><div class="container">${head('Vấn đề', 'Bạn có đang cảm thấy như thế này?', '')}
<div class="grid g3">
${[['😵', 'AI thay đổi mỗi ngày, mình không biết bắt đầu từ đâu.'], ['📚', 'Xem cả chục video nhưng vẫn chưa làm ra được gì.'], ['💻', 'Mình không biết code, liệu có làm được không?']].map(p => `<div class="card reveal"><div class="ico">${p[0]}</div><p class="pain">"${p[1]}"</p></div>`).join('')}</div>
<p class="reveal" style="text-align:center;max-width:720px;margin:34px auto 0;font-size:1.05rem">AgentLab gom mọi thứ thành <b>một con đường duy nhất</b>: học ít – làm ngay – có sản phẩm sau mỗi giai đoạn. Không lan man lý thuyết, không thuật ngữ khó hiểu.</p></div></section>

<section><div class="container">${head('Khái niệm', 'AI Agent & Vibe Coding là gì?', 'Giải thích trong 30 giây')}
<div class="vs"><div class="card reveal"><div class="ico">🤖</div><h3>AI Agent</h3><p>Một "trợ lý số" biết tự suy nghĩ, tự dùng công cụ và tự hoàn thành nhiệm vụ cho bạn — như đọc email, tổng hợp thông tin, tạo báo cáo hay trả lời khách hàng.</p></div>
<div class="card reveal"><div class="ico">🎨</div><h3>Vibe Coding</h3><p>Cách làm phần mềm bằng <em>ngôn ngữ tự nhiên</em>: bạn nói ý tưởng, AI viết code, bạn kiểm tra và tinh chỉnh. Giống như chỉ đạo một lập trình viên, thay vì tự gõ từng dòng.</p></div></div>
<div class="note tip reveal" style="max-width:720px;margin:24px auto 0;text-align:center">💡 Gộp hai thứ lại: bạn <b>chỉ đạo AI</b> để tạo ra <b>những trợ lý AI</b>.</div></div></section>

<section><div class="container">${head('Lợi ích', 'Vì sao chọn AgentLab?', '')}
<div class="grid g4">${[['🎯', 'Lộ trình rõ ràng', '3 cấp độ, mỗi bước đều có mục tiêu, thời lượng và kết quả đầu ra cụ thể.'], ['🛠️', 'Học bằng dự án thật', 'Mỗi giai đoạn kết thúc bằng một sản phẩm bạn dùng được và khoe được.'], ['🧰', 'Kho công cụ sẵn dùng', 'Prompt mẫu, cheat sheet, glossary — copy là chạy.'], ['🤝', 'Cộng đồng đồng hành', 'Hỏi đáp, chia sẻ, được góp ý khi bạn bị kẹt.']].map(b => `<div class="card hover reveal"><div class="ico">${b[0]}</div><h3>${b[1]}</h3><p>${b[2]}</p></div>`).join('')}</div></div></section>

<section><div class="container">${head('Lộ trình', '3 cấp độ — từng bước một', '')}
<div class="grid g3">${LEVELS.map(levelCard).join('')}</div>
<p style="text-align:center;margin-top:28px" class="reveal"><a class="btn btn-ghost" href="lo-trinh.html">Xem lộ trình chi tiết →</a></p></div></section>

<section><div class="container">${head('Dự án', 'Những thứ bạn sẽ tự tay xây', '')}
<div class="grid g4">${[PROJECTS[1], PROJECTS[3], PROJECTS[4], PROJECTS[0]].map(projCard).join('')}</div>
<p style="text-align:center;margin-top:28px" class="reveal"><a class="btn btn-ghost" href="du-an.html">Xem tất cả dự án →</a></p></div></section>

<section><div class="container">${head('Cảm nhận', 'Học viên nói gì?', '')}
<div class="grid g3">${TESTIMONIALS.map(t => `<div class="card quote reveal"><p>"${t[0]}"</p><small>${t[1]} · ${t[2]}</small></div>`).join('')}</div></div></section>
${newsletter()}${ctaFinal}`;

pages.roadmap = () => {
  const pr = store.get('steps', {});
  const total = LEVELS.reduce((a, l) => a + l.steps.length, 0), done = Object.keys(pr).filter(k => pr[k]).length;
  return `${pageHero('Lộ trình tự học AI Agent & Vibe Coding', 'Đi đúng thứ tự sẽ nhanh hơn học lung tung. Chọn cấp độ phù hợp, hoàn thành từng bước và nhận kết quả cụ thể.')}
<section style="padding-top:20px"><div class="container">
<div class="grid g3" style="margin-bottom:34px">${[['chưa biết gì về AI', 'Bắt đầu Cấp 1', 1], ['đã dùng ChatGPT/Gemini thường xuyên', 'Bắt đầu Cấp 2', 2], ['đã từng tạo chatbot/automation', 'Bắt đầu Cấp 3', 3]].map(q => `<a href="#cap-${q[2]}" class="card hover"><p>Bạn ${q[0]}?</p><h3 style="margin-top:6px">→ ${q[1]}</h3></a>`).join('')}</div>
<div class="card" style="margin-bottom:44px"><div style="display:flex;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:6px"><b>Tiến độ của bạn</b><span id="ptxt">${done}/${total} bước</span></div><div class="progress"><i id="pbar" style="width:${done / total * 100}%"></i></div>
<p style="margin-top:10px;font-size:.85rem">Đánh dấu ✅ mỗi bước bạn hoàn thành. Tiến độ được lưu trên trình duyệt của bạn.</p></div>
${LEVELS.map(l => `<div class="level reveal" id="cap-${l.id}"><div class="level-head"><span style="font-size:2rem">${l.icon}</span><h3>${l.name}</h3><span class="badge ${l.badge}">${l.time}</span></div>
<p style="color:var(--muted);margin-bottom:16px"><b>Mục tiêu cấp độ:</b> ${l.goal}</p>
<div class="steps">${l.steps.map((s, i) => { const k = l.id + '-' + i; return `<div class="step ${pr[k] ? 'done' : ''}" data-k="${k}"><div class="num">${i + 1}</div>
<div><h4>${s[0]}</h4><div class="meta">${s[1]} · ⏱ ${s[2]}</div><div class="out"><b>Kết quả:</b> ${s[3]}</div></div>
<button class="check" aria-label="Đánh dấu hoàn thành: ${esc(s[0])}" aria-pressed="${!!pr[k]}">✓</button></div>`; }).join('')}</div></div>`).join('')}
<div style="text-align:center" class="reveal"><a class="btn btn-grad" href="bai-hoc.html">Bắt đầu Bước 1 – Miễn phí</a> <a class="btn btn-ghost" href="#nl">Tải lộ trình PDF (nhập email)</a></div></div></section>
<div id="nl">${newsletter('Tải lộ trình PDF + checklist 30 ngày', 'Nhập email để nhận lộ trình dạng PDF và bộ prompt mẫu miễn phí.')}</div>`;
};

pages.lessons = () => `${pageHero('Thư viện bài học', 'Mỗi bài ngắn gọn, làm được ngay, có ví dụ và code mẫu để sao chép.')}
<section style="padding-top:20px"><div class="container"><div id="list-view">
<div class="toolbar"><input class="input" id="lq" type="search" placeholder="Tìm bài học, ví dụ: prompt, RAG, chatbot…" aria-label="Tìm bài học"></div>
<div class="chips" id="lvf">${[['0', 'Tất cả'], ['1', 'Người mới'], ['2', 'Trung cấp'], ['3', 'Nâng cao']].map((c, i) => `<button class="chip ${i ? '' : 'on'}" data-v="${c[0]}">${c[1]}</button>`).join('')}</div>
<div class="chips" id="cf" style="margin-bottom:30px"><button class="chip on" data-v="">Mọi danh mục</button>${CATS.map(c => `<button class="chip" data-v="${c}">${c}</button>`).join('')}</div>
<div class="grid g3 cardlist" id="lgrid"></div></div><div id="detail" hidden></div></div></section>${newsletter()}`;

pages.projects = () => `${pageHero('Dự án thực hành', 'Học xong là phải làm. Mỗi dự án có hướng dẫn từng bước, bản demo và mã nguồn trên GitHub để bạn tham khảo.')}
<section style="padding-top:20px"><div class="container"><div id="list-view">
<div class="chips" id="pf">${[['0', 'Tất cả'], ['1', 'Người mới'], ['2', 'Trung cấp'], ['3', 'Nâng cao']].map((c, i) => `<button class="chip ${i ? '' : 'on'}" data-v="${c[0]}">${c[1]}</button>`).join('')}</div><br>
<div class="grid g3" id="pgrid"></div></div><div id="detail" hidden></div></div></section>${newsletter()}`;

pages.blog = () => `${pageHero('Blog & Tin tức AI', 'Cập nhật xu hướng, mẹo hay và câu chuyện thực tế về AI Agent & Vibe Coding — viết dễ hiểu, đọc dưới 5 phút.')}
<section style="padding-top:20px"><div class="container"><div id="list-view">
<div class="chips" id="bf"><button class="chip on" data-v="">Tất cả</button>${[...new Set(POSTS.map(p => p.cat))].map(c => `<button class="chip" data-v="${c}">${c}</button>`).join('')}</div><br>
<div class="grid g3 cardlist" id="bgrid"></div></div><div id="detail" hidden></div></div></section>${newsletter('Nhận bản tin hằng tuần', 'Mỗi tuần một mẹo ngắn và tin AI đáng chú ý — không spam, hủy bất cứ lúc nào.')}`;

pages.tools = () => `${pageHero('Kho công cụ & tài nguyên', 'Mọi thứ bạn cần trong tầm tay — sao chép, tải về, dùng ngay.')}
<section style="padding-top:20px"><div class="container">
<div class="chips" id="tabs">${[['prompt', 'Prompt mẫu'], ['cheat', 'Cheat Sheet'], ['glossary', 'Glossary'], ['tools', 'Công cụ đề xuất']].map((t, i) => `<button class="chip ${i ? '' : 'on'}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div><br>
<div class="tab" id="t-prompt"><div class="grid g2">${PROMPTS.map(p => `<div class="card"><h3>${p[0]}</h3><div class="code"><button class="copy">Sao chép</button><span>${esc(p[1])}</span></div></div>`).join('')}</div></div>
<div class="tab" id="t-cheat" hidden><div class="grid g2">${CHEATS.map(c => `<div class="card hover"><div class="ico">${c[0]}</div><h3>${c[1]}</h3><p>${c[2]}</p><p style="margin-top:12px"><a class="btn btn-ghost btn-sm" href="#" data-soon>Xem nhanh</a></p></div>`).join('')}</div></div>
<div class="tab" id="t-glossary" hidden><div class="toolbar"><input class="input" id="gq" type="search" placeholder="Tìm thuật ngữ…" aria-label="Tìm thuật ngữ"></div>
<div class="card"><table class="tbl"><thead><tr><th>Thuật ngữ</th><th>Giải thích đơn giản</th></tr></thead><tbody id="gbody"></tbody></table></div></div>
<div class="tab" id="t-tools" hidden><div class="grid g2">${TOOLS.map(t => `<div class="card hover"><div class="ico">${t[0]}</div><h3>${t[1]}</h3><p><b>${t[2]}</b> — ${t[3]}</p><p style="margin-top:10px"><span class="badge b-x">${t[4]}</span><span class="badge b-1">Độ dễ: ${t[5]}</span></p></div>`).join('')}</div>
<p style="text-align:center;margin-top:18px;color:var(--muted);font-size:.85rem">* Hãy kiểm tra lại giá và tính năng trên trang chính thức của từng công cụ.</p></div>
</div></section>`;

pages.faq = () => `${pageHero('Câu hỏi thường gặp', 'Những điều người mới hay thắc mắc nhất trước khi bắt đầu.')}
<section style="padding-top:20px"><div class="container"><div class="faq" style="max-width:820px;margin:0 auto">
${FAQ.map((f, i) => `<details ${i === 0 ? 'open' : ''}><summary>${i + 1}. ${f[0]}</summary><p>${f[1]}</p></details>`).join('')}
<p style="text-align:center;margin-top:30px">Chưa thấy câu trả lời? <a class="btn btn-grad btn-sm" href="lien-he.html">Hỏi chúng tôi →</a></p></div></div></section>`;

pages.about = () => `${pageHero('Xin chào, mình là [Tên của bạn] 👋', 'Người đứng sau AgentLab.')}
<section style="padding-top:20px"><div class="container"><div class="grid g2" style="align-items:center;gap:44px">
<div class="card" style="text-align:center;padding:50px"><div style="width:190px;height:190px;border-radius:50%;margin:0 auto 18px;background:var(--grad);display:grid;place-items:center;font-size:5rem;box-shadow:0 20px 50px rgba(176,133,245,.5)">🧑‍💻</div><p>[ĐIỀN: ảnh chân dung]</p></div>
<div class="article" style="margin:0"><p>Vài năm trước, mình cũng từng đứng trước màn hình và tự hỏi: <em>"AI đang thay đổi mọi thứ, vậy mình bắt đầu từ đâu?"</em> Mình đã xem hàng chục video, đọc hàng trăm bài viết… nhưng chỉ thật sự tiến bộ khi bắt tay làm một sản phẩm nhỏ.</p>
<p>Từ trải nghiệm đó, mình lập nên AgentLab: một nơi gom lại <b>con đường ngắn nhất</b> cho người mới — không lý thuyết dông dài, không thuật ngữ làm nản lòng — để bạn có AI Agent đầu tiên chỉ trong thời gian ngắn.</p>
<p><b>Kinh nghiệm:</b> [ĐIỀN: số năm, lĩnh vực, công ty/dự án đã làm]</p>
<div class="hero-cta" style="justify-content:flex-start;margin-top:18px"><a class="btn btn-grad" href="lien-he.html">Kết nối với mình</a><a class="btn btn-ghost" href="cong-dong.html">Tham gia cộng đồng</a></div></div></div>
<div style="margin-top:60px">${head('Triết lý', 'Mình tin vào 3 điều', '')}<div class="grid g3">${[['🎯', 'Làm trước, hiểu sâu sau', 'Sản phẩm đầu tiên là động lực lớn nhất.'], ['🧩', 'Đơn giản là sức mạnh', 'Giải thích được cho người ngoài ngành mới là hiểu thật.'], ['🤝', 'Học cùng nhau', 'Cộng đồng giúp bạn đi xa hơn.']].map(b => `<div class="card hover reveal"><div class="ico">${b[0]}</div><h3>${b[1]}</h3><p>${b[2]}</p></div>`).join('')}</div></div></div></section>`;

pages.contact = () => `${pageHero('Liên hệ với AgentLab', 'Có câu hỏi, góp ý hay muốn hợp tác? Gửi lời nhắn, mình sẽ phản hồi trong vòng 48 giờ làm việc.')}
<section style="padding-top:20px"><div class="container"><div class="grid g2" style="gap:30px">
<form class="card form" id="cf" novalidate>
<div class="field"><label for="n">Họ và tên *</label><input class="input" id="n" required></div>
<div class="field"><label for="e">Email *</label><input class="input" id="e" type="email" required></div>
<div class="field"><label for="s">Chủ đề</label><select class="select input" id="s"><option>Hỏi về bài học</option><option>Góp ý</option><option>Hợp tác</option><option>Khác</option></select></div>
<div class="field"><label for="m">Nội dung *</label><textarea class="textarea" id="m" required></textarea></div>
<button class="btn btn-grad" type="submit">Gửi lời nhắn</button><div class="msg" role="status" aria-live="polite"></div></form>
<div class="card"><h3>Thông tin</h3><p style="margin:10px 0">📧 ${SITE.email}</p>${Object.entries(SITE.social).map(([n, u]) => `<p>🔗 <a href="${u}"><u>${n}</u></a></p>`).join('')}<p style="margin-top:12px">🕘 Phản hồi: Thứ Hai – Thứ Sáu, 9:00–18:00</p></div></div></div></section>`;

pages.community = () => `${pageHero('Học một mình dễ bỏ cuộc. Học cùng nhau thì đi xa.', 'Tham gia cộng đồng AgentLab để đặt câu hỏi, chia sẻ sản phẩm, nhận góp ý và cập nhật tin AI mới nhất.')}
<section style="padding-top:20px"><div class="container"><div class="grid g4">${[['💬', 'Hỏi đáp nhanh khi bị kẹt'], ['🚀', 'Khoe sản phẩm & nhận phản hồi'], ['📅', 'Thử thách học tập hằng tuần'], ['🎁', 'Tài nguyên độc quyền cho thành viên']].map(b => `<div class="card hover reveal"><div class="ico">${b[0]}</div><h3>${b[1]}</h3></div>`).join('')}</div>
<div class="hero-cta" style="margin-top:36px">${[['Tham gia Discord', 'Discord'], ['Tham gia nhóm Zalo', 'Zalo'], ['Theo dõi Facebook', 'Facebook']].map(b => `<a class="btn btn-grad" href="${SITE.community[b[1]]}">${b[0]}</a>`).join('')}</div>
<div class="note tip" style="max-width:640px;margin:36px auto 0;text-align:center"><b>Nội quy ngắn:</b> Tôn trọng · Không spam · Chia sẻ kiến thức thay vì chỉ xin đáp án.</div></div></section>`;

pages.privacy = () => `${pageHero('Chính sách bảo mật', 'Cập nhật lần cuối: 07/12/2026')}
<section style="padding-top:20px"><div class="container"><div class="article card">
<ol>
<li><b>Thông tin chúng tôi thu thập:</b> Email và họ tên bạn cung cấp qua form đăng ký/liên hệ; dữ liệu truy cập ẩn danh (qua Google Analytics 4) như trang xem, thiết bị, khu vực.</li>
<li><b>Mục đích sử dụng:</b> Gửi tài liệu và bản tin bạn đã đăng ký; trả lời yêu cầu liên hệ; cải thiện nội dung và trải nghiệm website.</li>
<li><b>Chia sẻ thông tin:</b> Chúng tôi không bán hay trao đổi thông tin cá nhân. Dữ liệu chỉ được chia sẻ với nhà cung cấp dịch vụ cần thiết hoặc khi pháp luật yêu cầu.</li>
<li><b>Cookie:</b> Website dùng cookie/bộ nhớ trình duyệt để ghi nhớ giao diện (dark mode), tiến độ học và đo lường truy cập. Bạn có thể tắt trong trình duyệt.</li>
<li><b>Bảo mật:</b> Website dùng HTTPS; chúng tôi áp dụng biện pháp hợp lý để bảo vệ dữ liệu.</li>
<li><b>Quyền của bạn:</b> Bạn có thể yêu cầu xem, sửa, xóa dữ liệu hoặc hủy nhận email bất cứ lúc nào qua ${SITE.email}.</li>
<li><b>Liên hệ:</b> Mọi thắc mắc về quyền riêng tư, vui lòng gửi tới ${SITE.email}.</li></ol>
<div class="note warn">⚠️ Đây là bản nháp tham khảo, nên được rà soát pháp lý trước khi công bố chính thức.</div>
<h2 id="dieu-khoan">Điều khoản sử dụng</h2><p>Nội dung trên AgentLab phục vụ mục đích học tập. Bạn được tự do sử dụng và tùy chỉnh các dự án mẫu cho công việc của mình; vui lòng không sao chép nguyên văn để bán lại. [ĐIỀN: điều khoản chính thức]</p></div></div></section>`;

pages.notfound = () => `<div class="nf"><div><div style="font-size:4rem">🧭</div><h1>Ôi, trang này lạc đường rồi</h1><p style="color:var(--muted);margin-bottom:22px">Trang bạn tìm không tồn tại.</p><a class="btn btn-grad" href="index.html">Về trang chủ</a> <a class="btn btn-ghost" href="lo-trinh.html">Xem lộ trình</a></div></div>`;

/* ---------- Behaviours ---------- */
function copyButtons(root = document) {
  $$('.code .copy', root).forEach(b => b.onclick = async () => {
    const txt = b.parentElement.querySelector('span').textContent;
    try { await navigator.clipboard.writeText(txt); } catch { const t = document.createElement('textarea'); t.value = txt; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
    b.textContent = 'Đã sao chép ✓'; toast('Đã sao chép ✓'); setTimeout(() => b.textContent = 'Sao chép', 1800);
  });
}
function forms(root = document) {
  $$('.nl-form', root).forEach(f => f.onsubmit = e => {
    e.preventDefault(); const m = f.nextElementSibling, v = f.email.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { m.textContent = 'Email chưa hợp lệ, bạn kiểm tra lại giúp mình nhé.'; return; }
    const list = store.get('emails', []);
    if (list.includes(v)) { m.textContent = 'Email này đã đăng ký rồi. Kiểm tra hộp thư của bạn nhé!'; return; }
    list.push(v); store.set('emails', list); f.reset();
    m.textContent = '🎉 Tuyệt vời! Hãy kiểm tra hộp thư (cả mục Spam) để nhận tài liệu nhé.';
  });
  const cf = $('#cf.form'); if (cf) cf.onsubmit = e => {
    e.preventDefault(); const m = $('.msg', cf), ok = $('#n').value.trim() && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('#e').value.trim()) && $('#m').value.trim();
    m.className = 'msg ' + (ok ? 'ok' : 'err');
    if (!ok) { m.textContent = 'Vui lòng điền đầy đủ các mục bắt buộc (*).'; return; }
    const l = store.get('messages', []); l.push({ n: $('#n').value, e: $('#e').value, s: $('#s').value, m: $('#m').value, t: Date.now() }); store.set('messages', l);
    cf.reset(); m.textContent = '✅ Cảm ơn bạn! Mình đã nhận được tin nhắn và sẽ phản hồi sớm.';
  };
}
function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal:not(.in)').forEach(el => io.observe(el));
}
function chipGroup(sel, cb) { const g = $(sel); if (!g) return; g.onclick = e => { const c = e.target.closest('.chip'); if (!c) return; $$('.chip', g).forEach(x => x.classList.remove('on')); c.classList.add('on'); cb(); }; }
const val = sel => { const c = $(sel + ' .chip.on'); return c ? c.dataset.v : ''; };

/* Per-page init */
const init = {};
init.roadmap = () => {
  const pr = store.get('steps', {}), total = LEVELS.reduce((a, l) => a + l.steps.length, 0);
  $$('.step').forEach(s => $('.check', s).onclick = () => {
    const k = s.dataset.k; pr[k] = !pr[k]; store.set('steps', pr); s.classList.toggle('done', pr[k]);
    $('.check', s).setAttribute('aria-pressed', pr[k]);
    const d = Object.values(pr).filter(Boolean).length; $('#ptxt').textContent = `${d}/${total} bước`; $('#pbar').style.width = d / total * 100 + '%';
    if (pr[k]) toast('🎉 Làm tốt lắm! Bạn đã hoàn thành bước này.');
    const lv = LEVELS.find(l => l.id == k.split('-')[0]); if (pr[k] && lv.steps.every((_, i) => pr[lv.id + '-' + i])) toast(`🏆 Chúc mừng! Bạn đã hoàn thành Cấp ${lv.id}.`);
  });
};
function detailRoute(renderDetail, renderList) {
  const go = () => {
    const m = location.hash.match(/^#\/(\d+)/), lv = $('#list-view'), d = $('#detail');
    if (m) { lv.hidden = true; d.hidden = false; d.innerHTML = `<a class="back" href="${location.pathname.split('/').pop()}" onclick="location.hash='';return false">← Quay lại danh sách</a>` + renderDetail(+m[1]); copyButtons(d); forms(d); reveal(); scrollTo(0, 0); document.querySelectorAll('.dn').forEach(b => b.onclick = () => { }); }
    else { lv.hidden = false; d.hidden = true; d.innerHTML = ''; renderList && renderList(); }
  };
  addEventListener('hashchange', go); go();
}
init.lessons = () => {
  const done = () => store.get('lessons', {});
  const draw = () => {
    const q = $('#lq').value.trim().toLowerCase(), lv = val('#lvf'), c = val('#cf'), dn = done();
    const r = LESSONS.filter(l => (lv == '0' || !lv || l.level == lv) && (!c || l.cat == c) && (!q || (l.title + l.desc + l.cat).toLowerCase().includes(q)));
    $('#lgrid').innerHTML = r.length ? r.map(l => `<a class="card hover" href="#/${l.id}"><div style="display:flex;justify-content:space-between;align-items:center"><span class="badge b-x">#${l.id} · ${l.cat}</span>${dn[l.id] ? '<span title="Đã hoàn thành">✅</span>' : ''}</div><h3>${l.title}</h3><p>${l.desc}</p><div class="foot">${lvBadge(l.level)}<span>⏱ ${l.dur}</span></div></a>`).join('')
      : `<div class="empty">Chưa tìm thấy bài phù hợp. Thử từ khóa khác hoặc xem <b>Tất cả bài học</b> nhé.</div>`;
  };
  $('#lq').oninput = draw; chipGroup('#lvf', draw); chipGroup('#cf', draw);
  detailRoute(id => {
    const l = LESSONS.find(x => x.id === id); if (!l) return '<p>Không tìm thấy bài học.</p>';
    const f = FULL.lesson[id], dn = done(), next = LESSONS.find(x => x.id === id + 1);
    const body = f ? `<div class="lesson-grid"><nav class="toc card" aria-label="Mục lục"><b style="display:block;margin-bottom:8px">Mục lục</b>${f.toc.map(t => `<a href="#" onclick="document.getElementById('${t[0]}').scrollIntoView({behavior:'smooth'});return false">${t[1]}</a>`).join('')}</nav>
      <div class="article" style="margin:0"><div class="card"><b>Bạn sẽ học được:</b><ul style="margin-top:8px">${f.learn.map(x => `<li>${x}</li>`).join('')}</ul></div>${f.html}</div></div>`
      : `<div class="article card"><p>${l.desc}</p><div class="note tip">🚧 Nội dung chi tiết của bài này đang được biên soạn. Bạn có thể xem <a href="#/2"><u>bài mẫu "Công thức Prompt 4 phần"</u></a> để hình dung cấu trúc một bài học.</div></div>`;
    setTimeout(() => { const b = $('#markdone'); if (b) b.onclick = () => { const d = done(); d[id] = !d[id]; store.set('lessons', d); b.textContent = d[id] ? '✅ Đã hoàn thành' : '✅ Đánh dấu đã hoàn thành'; if (d[id]) toast('🎉 Làm tốt lắm! Bạn đã hoàn thành bài này.'); }; }, 0);
    return `<div class="page-hero" style="padding:20px 0 30px;text-align:left;background:none"><h1 style="font-size:2rem">${l.title}</h1><p style="margin:10px 0 0">${lvBadge(l.level)}<span class="badge b-x">${l.cat}</span><span class="badge b-x">⏱ ${l.dur}</span><span class="badge b-x">Cập nhật: 07/12/2026</span></p></div>${body}
    <div class="hero-cta" style="margin-top:34px"><button class="btn btn-grad" id="markdone">${dn[id] ? '✅ Đã hoàn thành' : '✅ Đánh dấu đã hoàn thành'}</button>${next ? `<a class="btn btn-ghost" href="#/${next.id}">Bài tiếp theo →</a>` : ''}<a class="btn btn-ghost" href="cong-dong.html">Hỏi trong cộng đồng</a></div>`;
  }, draw);
};
init.projects = () => {
  const draw = () => { const lv = val('#pf'); $('#pgrid').innerHTML = PROJECTS.filter(p => lv == '0' || !lv || p.level == lv).map(projCard).join(''); reveal(); };
  chipGroup('#pf', draw);
  detailRoute(id => {
    const p = PROJECTS.find(x => x.id === id); if (!p) return '<p>Không tìm thấy dự án.</p>';
    const f = FULL.project[id];
    const links = `<div class="hero-cta" style="justify-content:flex-start;margin-top:20px"><a class="btn btn-grad" href="#" data-soon>Xem demo</a><a class="btn btn-ghost" href="${SITE.social.GitHub}">Mã nguồn GitHub</a><a class="btn btn-ghost" href="cong-dong.html">Hỏi trong cộng đồng</a></div>`;
    const body = f ? `<div class="article" style="margin:0"><div class="grid g2"><div class="card"><h3>🧩 Bài toán</h3><p>${f.problem}</p></div><div class="card"><h3>🎯 Kết quả</h3><p>${f.result}</p></div></div>
      <h2>Bạn cần chuẩn bị</h2><ul>${f.need.map(x => `<li>${x}</li>`).join('')}</ul>
      <h2>Các bước</h2><ol>${f.steps.map(x => `<li>${x}</li>`).join('')}</ol>
      <h2>Prompt khởi đầu</h2><div class="code"><button class="copy">Sao chép</button><span>${esc(f.prompt)}</span></div>
      <h2>Thử thách mở rộng</h2><ul>${f.extra.map(x => `<li>${x}</li>`).join('')}</ul>${links}</div>`
      : `<div class="article card"><p>${p.result}</p><div class="note tip">🚧 Hướng dẫn chi tiết đang được biên soạn. Xem dự án mẫu <a href="#/2"><u>Chatbot hỏi đáp tài liệu</u></a>.</div>${links}</div>`;
    return `<div class="page-hero" style="padding:20px 0 30px;text-align:left;background:none"><h1 style="font-size:2rem">${p.icon} ${p.title}</h1><p style="margin:10px 0 0">${lvBadge(p.level)}<span class="badge b-x">⏱ ${p.time}</span></p></div>${body}`;
  }, draw);
};
init.blog = () => {
  const draw = () => { const c = val('#bf'); $('#bgrid').innerHTML = POSTS.filter(p => !c || p.cat == c).map(p => `<a class="card hover" href="#/${p.id}"><span class="badge b-3">${p.cat}</span><h3>${p.title}</h3><p>${p.desc}</p><div class="foot"><span>📖 ${p.read} đọc</span><span>Đọc tiếp →</span></div></a>`).join(''); };
  chipGroup('#bf', draw);
  detailRoute(id => {
    const p = POSTS.find(x => x.id === id); if (!p) return '<p>Không tìm thấy bài viết.</p>'; const f = FULL.post[id];
    const body = f ? `<p>${f.intro}</p><ol>${f.points.map(x => `<li><b>${x[0]}</b> ${x[1]}</li>`).join('')}</ol><div class="note tip"><b>Kết luận:</b> ${f.end}</div>`
      : `<div class="note tip">🚧 Bài viết đang được biên soạn. Đọc thử <a href="#/1"><u>"AI Agent khác gì chatbot?"</u></a>.</div>`;
    const url = encodeURIComponent(location.href);
    return `<div class="page-hero" style="padding:20px 0 30px;text-align:left;background:none"><h1 style="font-size:2rem">${p.title}</h1><p style="margin:10px 0 0"><span class="badge b-3">${p.cat}</span><span class="badge b-x">📖 ${p.read}</span></p></div>
    <div class="article card">${body}<p style="margin-top:20px"><b>Chia sẻ:</b> <a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${url}">Facebook</a> <button class="btn btn-ghost btn-sm" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.href);toast('Đã sao chép liên kết ✓')">Copy link</button></p></div>
    ${newsletter('Thích bài viết này?', 'Nhận bản tin hằng tuần qua email.')}`;
  }, draw);
};
init.tools = () => {
  const show = t => { $$('.tab').forEach(x => x.hidden = x.id !== 't-' + t); $$('#tabs .chip').forEach(c => c.classList.toggle('on', c.dataset.t === t)); };
  $('#tabs').onclick = e => { const c = e.target.closest('.chip'); if (c) { show(c.dataset.t); history.replaceState(null, '', '#' + c.dataset.t); } };
  const h = location.hash.slice(1); if (['prompt', 'cheat', 'glossary', 'tools'].includes(h)) show(h);
  const g = () => { const q = $('#gq').value.toLowerCase(); $('#gbody').innerHTML = GLOSSARY.filter(x => (x[0] + x[1]).toLowerCase().includes(q)).map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('') || '<tr><td colspan="2">Không tìm thấy thuật ngữ.</td></tr>'; };
  $('#gq').oninput = g; g();
};

/* ---------- Boot ---------- */
addEventListener('DOMContentLoaded', () => {
  layout();
  const map = { home: 'home', roadmap: 'roadmap', lessons: 'lessons', projects: 'projects', blog: 'blog', tools: 'tools', faq: 'faq', about: 'about', contact: 'contact', community: 'community', privacy: 'privacy', notfound: 'notfound' };
  $('#app').innerHTML = pages[map[PAGE]]();
  if (init[PAGE]) init[PAGE]();
  if (PAGE === 'home') petals();
  copyButtons(); forms(); reveal();
  document.addEventListener('click', e => { if (e.target.closest('[data-soon]')) { e.preventDefault(); toast('Sắp ra mắt — nội dung đang được cập nhật'); } });
  if (location.hash && PAGE !== 'lessons' && PAGE !== 'projects' && PAGE !== 'blog') setTimeout(() => { try { $(location.hash)?.scrollIntoView(); } catch {} }, 50);
});

