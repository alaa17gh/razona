import { T, UNITS, ROOMS, EXTERIOR, INTERIOR, PLACES, SERVICES, PLAN, WHATSAPP, SHOWN_PHONE } from './data.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let lang = new URLSearchParams(location.search).get('lang') || store.get('razona-lang');
if (lang !== 'en') lang = 'ar';
let unit = 'a3', floor = 0, place = 'towers', room = 0;
const t = k => T[lang][k], ar = () => lang === 'ar', pick = (a, e) => (ar() ? a : e);
const fmt = n => Math.round(n).toLocaleString('en-US');
const U = id => UNITS.find(u => u.id === id);

/* ---------- film ---------- */
const film = $('#film'), v = $('#v'), head = $('#top');
const solid = () => head.classList.toggle('solid', scrollY > film.offsetHeight - 90 || $('#nav').classList.contains('open'));
function state(s) {
  film.dataset.s = s;
  if (s === 'done') v.pause();
  $('#start span').textContent = t('start');
  solid();
}
function play() {
  v.currentTime = 0;
  // the browser may refuse to autoplay: then the start button appears
  v.play().then(() => state('play')).catch(() => state('wait'));
}
$('#start').onclick = play;
$('#replay').onclick = () => { scrollTo({ top: 0 }); play(); };
$('#skip').onclick = () => state('done');
$('#mute').onclick = () => { v.muted = !v.muted; $('#mute').textContent = t(v.muted ? 'unmute' : 'mute'); };
v.onended = () => state('done');
v.onerror = () => { if (film.dataset.s !== 'idle') state('done'); };
addEventListener('scroll', () => { if (film.dataset.s === 'play' && scrollY > innerHeight * 0.6) state('done'); solid(); }, { passive: true });
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
v.muted = true;
if (still) state('done');

/* ---------- nav ---------- */
$('#burger').onclick = () => { const o = $('#nav').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); solid(); };
$$('#nav a').forEach(a => a.addEventListener('click', () => { $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded', false); solid(); }));
$('#lang').onclick = () => { lang = ar() ? 'en' : 'ar'; store.set('razona-lang', lang); render(); };

/* ---------- slider: loops without rewinding, a copy of the last and first slide sits at each end ---------- */
const slides = $('#slides'), N = EXTERIOR.length;
let cur = 1, settle;
const watch = new IntersectionObserver(es => es.forEach(e => {
  e.target.classList.toggle('on', e.isIntersecting);
  if (e.isIntersecting) cur = +e.target.dataset.i;
}), { root: slides, threshold: 0.6 });
const centre = (i, behavior) => { const a = slides.getBoundingClientRect(), b = slides.children[i].getBoundingClientRect(); slides.scrollBy({ left: b.left + b.width / 2 - a.left - a.width / 2, behavior }); };
function drawSlides() {
  watch.disconnect();
  const all = [EXTERIOR[N - 1], ...EXTERIOR, EXTERIOR[0]];
  slides.innerHTML = all.map(([f, a, e], i) => `<figure data-i="${i}"${i === 0 || i > N ? ' aria-hidden="true"' : ''}><img src="assets/${f}.webp" alt="${pick(a, e)}" width="1344" height="756"><figcaption>${pick(a, e)}</figcaption></figure>`).join('');
  slides.setAttribute('aria-label', t('eH'));
  [...slides.children].forEach(f => watch.observe(f));
  cur = 1; centre(1, 'instant');
}
function wrap() {
  const to = cur === 0 ? N : cur === N + 1 ? 1 : 0;
  if (!to) return;
  slides.classList.add('jump');
  centre(to, 'instant'); cur = to;
  [...slides.children].forEach((f, i) => f.classList.toggle('on', i === to));
  requestAnimationFrame(() => requestAnimationFrame(() => slides.classList.remove('jump')));
}
slides.addEventListener('scroll', () => { clearTimeout(settle); settle = setTimeout(wrap, 140); }, { passive: true });
addEventListener('resize', () => centre(cur, 'instant'));
const go = d => { wrap(); centre(cur + d, still ? 'instant' : 'smooth'); };
$('#next').onclick = () => { go(1); outLoop.restart(); };
$('#prev').onclick = () => { go(-1); outLoop.restart(); };

/* ---------- automatic loop for a picture section: runs on screen, waits while the visitor is using it ---------- */
let playing = !still;
function loop(section, step, ms) {
  let id, seen = false, busy = false;
  const start = () => { clearInterval(id); if (playing && seen && !busy) id = setInterval(step, ms); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; start(); }, { threshold: 0.25 }).observe(section);
  section.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { busy = true; start(); } });
  section.addEventListener('pointerleave', () => { busy = false; start(); });
  section.addEventListener('pointerdown', start);
  section.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { busy = true; start(); } });
  section.addEventListener('focusout', () => { busy = false; start(); });
  return { restart: start };
}
const outLoop = loop(slides, () => go(1), 4000);
const inLoop = loop($('#arches'), () => openRoom((room + 1) % INTERIOR.length), 4500);
$$('.pause').forEach(b => b.onclick = () => { playing = !playing; drawPause(); outLoop.restart(); inLoop.restart(); });
const drawPause = () => $$('.pause').forEach(b => { b.setAttribute('aria-label', t(playing ? 'pause' : 'resume')); b.classList.toggle('off', !playing); });

/* ---------- map ---------- */
function drawMap() {
  $$('#plan button').forEach(b => b.remove());
  $('#plan').insertAdjacentHTML('beforeend', PLACES.map(p => `<button type="button" data-p="${p.id}" style="left:${p.x}%;top:${p.y}%">${pick(p.ar, p.en)}</button>`).join(''));
  $$('#plan button').forEach(b => b.onclick = () => { place = b.dataset.p; drawPlace(); });
  drawPlace();
}
function drawPlace() {
  const p = PLACES.find(x => x.id === place);
  $$('#plan button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === place));
  $('#place').innerHTML = `<img src="assets/${p.img}.webp" alt=""><h3>${pick(p.ar, p.en)}</h3><p>${pick(p.dAr, p.dEn)}</p>${p.unit ? `<a class="btn sm" href="#units">${t('seeUnit')}</a>` : ''}`;
  const sc = $('.scroller'), b = $(`#plan [data-p="${place}"]`).getBoundingClientRect(), a = sc.getBoundingClientRect();
  sc.scrollBy({ left: b.left + b.width / 2 - a.left - a.width / 2, behavior: 'smooth' });
  if (p.unit) $('#place a').onclick = () => setUnit(p.unit);
}

/* ---------- floor plan drawn from room rectangles ---------- */
function planSvg(f) {
  const S = 60, P = 14, W = f.w * S, H = f.h * S, R = f.rooms, out = [];
  const eq = (a, b) => Math.abs(a - b) < 0.01;
  const fill = { bath: '#d6ecea', wc: '#d6ecea', kitchen: '#eef1ee', hall: '#fff', stairs: '#fff', terrace: '#e3ead9', garage: '#e6e8ea' };
  R.forEach(([k, x, y, w, h], i) => out.push(`<rect data-r="${i}" x="${x * S}" y="${y * S}" width="${w * S}" height="${h * S}" fill="${fill[k] || '#f6f8f6'}" stroke="#14233f" stroke-width="7"/>`));
  out.push(`<rect width="${W}" height="${H}" fill="none" stroke="#14233f" stroke-width="13"/>`);
  const cut = (x1, y1, x2, y2) => out.push(`<path d="M${x1 * S} ${y1 * S}L${x2 * S} ${y2 * S}" stroke="#fff" stroke-width="9"/>`);
  const hub = R.find(r => r[0] === 'hall');
  // shared edge between two rooms: [x1,y1,x2,y2]
  const edge = (a, b) => {
    const [, ax, ay, aw, ah] = a, [, bx, by, bw, bh] = b;
    const l = Math.max(ax, bx), r = Math.min(ax + aw, bx + bw), tp = Math.max(ay, by), bt = Math.min(ay + ah, by + bh);
    if (r - l > 0.99 && (eq(ay + ah, by) || eq(by + bh, ay))) { const y = eq(ay + ah, by) ? by : ay; return [l, y, r, y]; }
    if (bt - tp > 0.99 && (eq(ax + aw, bx) || eq(bx + bw, ax))) { const x = eq(ax + aw, bx) ? bx : ax; return [x, tp, x, bt]; }
  };
  for (const a of R) {
    if (a === hub) continue;
    const e = edge(a, hub) || R.filter(b => b !== a && !['bath', 'wc', 'store'].includes(b[0])).map(b => edge(a, b)).find(Boolean);
    if (!e) continue;
    const wide = { living: 1.9, family: 1.9, dining: 1.7, stairs: 1.6 }[a[0]] || 0.9;
    const mx = (e[0] + e[2]) / 2, my = (e[1] + e[3]) / 2, d = wide / 2;
    eq(e[1], e[3]) ? cut(mx - d, my, mx + d, my) : cut(mx, my - d, mx, my + d);
  }
  cut(0, hub[2] + hub[4] / 2 - 0.5, 0, hub[2] + hub[4] / 2 + 0.5); // entrance
  for (const [k, x, y, w, h] of R) {
    if (['hall', 'stairs', 'store', 'garage'].includes(k)) continue;
    const yy = eq(y, 0) ? 0 : eq(y + h, f.h) ? H : null;
    if (yy === null) continue;
    const l = Math.min(w * 0.5, 3) * S, c = (x + w / 2) * S;
    out.push(`<path d="M${c - l / 2} ${yy}h${l}" stroke="#2aa39e" stroke-width="13"/>`);
  }
  const label = names(f);
  R.forEach(([k, x, y, w, h], n) => {
    if (k === 'stairs') for (let i = 1; i < 9; i++) out.push(`<path d="M${(x + i * w / 9) * S} ${(y + .25) * S}v${(h - .5) * S}" stroke="#14233f" stroke-width="1.5" opacity=".45"/>`);
    const tight = h < 2.1 || w < 2.6, cx = (x + w / 2) * S, cy = (y + h / 2) * S, name = label[n];
    if (k !== 'stairs') out.push(`<text x="${cx}" y="${cy + (tight ? 7 : -2)}" class="${tight ? 't' : ''}" font-size="${tight ? 19 : 25}">${name}</text>`);
    if (!tight) out.push(`<text class="dim" x="${cx}" y="${cy + 26}" font-size="19">${m(w * h)} ${t('m2')}</text>`);
  });
  return `<svg viewBox="${-P} ${-P} ${W + 2 * P} ${H + 2 * P}" role="img" aria-label="${t('planAlt')}: ${pick(U(unit).ar, U(unit).en)}">${out.join('')}</svg>`;
}

/* ---------- room sizes ---------- */
const m = n => +n.toFixed(1);
// second and third bedrooms get a number so the plan and the table match
function names(f) {
  const total = {}, seen = {};
  f.rooms.forEach(([k]) => { total[k] = (total[k] || 0) + 1; });
  return f.rooms.map(([k]) => { seen[k] = (seen[k] || 0) + 1; return ROOMS[k][ar() ? 0 : 1] + (total[k] > 1 ? ` ${seen[k]}` : ''); });
}
function sizes(f) {
  const n = names(f);
  const rows = f.rooms.map(([k, , , w, h], i) => ({ i, name: n[i], dim: `${w} × ${h}`, a: w * h })).sort((a, b) => b.a - a.a);
  return `<table class="sizes"><caption>${t('sizeH')}</caption><thead><tr><th scope="col">${t('room')}</th><th scope="col">${t('dims')}</th><th scope="col">${t('area')}</th></tr></thead><tbody>${rows.map(x => `<tr data-r="${x.i}"><th scope="row">${x.name}</th><td><bdi dir="ltr">${x.dim}</bdi> ${t('mt')}</td><td>${m(x.a)} ${t('m2')}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row" colspan="2">${t('total')}</th><td>${m(rows.reduce((s, x) => s + x.a, 0))} ${t('m2')}</td></tr></tfoot></table>`;
}

/* ---------- units ---------- */
function setUnit(id) { unit = id; floor = 0; drawUnits(); $('#cu').value = $('#fu').value = id; calc(); }
function drawUnits() {
  const u = U(unit), tabs = $('#tabs');
  tabs.innerHTML = UNITS.map(x => `<button type="button" role="tab" id="tab-${x.id}" aria-controls="unit" aria-selected="${x.id === unit}" tabindex="${x.id === unit ? 0 : -1}" data-u="${x.id}">${pick(x.ar, x.en)}</button>`).join('');
  [...tabs.children].forEach((b, i) => {
    b.onclick = () => { setUnit(b.dataset.u); $(`#tab-${unit}`).focus({ preventScroll: true }); };
    b.onkeydown = e => {
      const d = { ArrowRight: ar() ? -1 : 1, ArrowLeft: ar() ? 1 : -1 }[e.key];
      if (d) { setUnit(UNITS[(i + d + UNITS.length) % UNITS.length].id); $(`#tab-${unit}`).focus(); }
    };
  });
  const box = $('#unit');
  box.setAttribute('aria-labelledby', `tab-${unit}`);
  box.innerHTML = `<div class="plan2">${u.floors.length > 1 ? `<div class="fl">${[t('ground'), t('first')].map((n, i) => `<button type="button" aria-pressed="${i === floor}" data-f="${i}">${n}</button>`).join('')}</div>` : ''}${planSvg(u.floors[floor])}</div>
  <div><h3>${pick(u.ar, u.en)}</h3><p>${pick(u.noteAr, u.noteEn)}</p><dl>
  <div><dt>${t('area')}</dt><dd>${u.area} ${t('m2')}</dd></div><div><dt>${t('beds')}</dt><dd>${u.beds}</dd></div><div><dt>${t('baths')}</dt><dd>${u.baths}</dd></div>
  <div class="cost"><dt>${t('price')}</dt><dd>${u.price} ${t('mil')}</dd></div></dl><a class="btn" href="#calc">${t('calcThis')}</a></div>${sizes(u.floors[floor])}`;
  const lit = (i, on) => $$(`#unit [data-r="${i}"]`).forEach(e => e.classList.toggle('lit', on));
  $$('#unit [data-r]').forEach(e => { e.onpointerenter = () => lit(e.dataset.r, true); e.onpointerleave = () => lit(e.dataset.r, false); });
  $$('.fl button').forEach(b => b.onclick = () => { floor = +b.dataset.f; drawUnits(); $(`.fl [data-f="${floor}"]`).focus({ preventScroll: true }); });
}

/* ---------- instalments ---------- */
const cd = $('#cd'), cy = $('#cy');
Object.assign(cd, { min: PLAN.minDown, max: PLAN.maxDown, value: PLAN.down });
Object.assign(cy, { min: PLAN.minYears, max: PLAN.maxYears, value: PLAN.years });
const years = n => { const w = t('year'); return n === 1 ? `${ar() ? '' : '1 '}${w[0]}${ar() ? ' واحدة' : ''}` : n === 2 && ar() ? w[1] : `${n} ${n > 10 ? w[3] : w[2]}`; };
function calc() {
  const p = U(unit).price * 1e6, d = p * cd.value / 100, n = cy.value * 12;
  $('#cdo').textContent = cd.value + '%';
  $('#cyo').textContent = years(+cy.value);
  $('#mon').textContent = fmt((p - d) / n / 1000) + ',000';
  $('#lines').innerHTML = [[t('price'), fmt(p)], [t('downAmt'), fmt(d)], [t('rest'), fmt(p - d)], [t('months'), n]].map(([a, b]) => `<div><dt>${a}</dt><dd><bdi>${b}</bdi></dd></div>`).join('');
}
cd.oninput = cy.oninput = calc;
$('#cu').onchange = e => setUnit(e.target.value);

/* ---------- inside ---------- */
function openRoom(i) { room = i; $$('#arches button').forEach((x, k) => x.setAttribute('aria-expanded', k === i)); }
function drawInside() {
  $('#arches').innerHTML = INTERIOR.map(([f, a, e, da, de], i) => `<button type="button" aria-expanded="${i === room}" data-i="${i}"><div class="niche"><img src="assets/${f}.webp" alt="" loading="lazy"></div><div class="cap"><b>${pick(a, e)}</b><span>${pick(da, de)}</span></div></button>`).join('');
  $$('#arches button').forEach(b => b.onclick = () => openRoom(+b.dataset.i));
  $('#services').innerHTML = SERVICES.map(([a, e]) => `<li>${pick(a, e)}</li>`).join('');
}

/* ---------- booking ---------- */
const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
$('#fd').min = iso(new Date());
$('#fd').value = iso(new Date(Date.now() + 864e5));
const latin = s => s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s\-()]/g, '');
const mark = (id, err, msg) => { $(id).setAttribute('aria-invalid', !!msg); $(err).textContent = msg || ''; return !msg; };
$('#form').onsubmit = e => {
  e.preventDefault();
  const name = $('#fn').value.trim(), phone = latin($('#fp').value), date = $('#fd').value, note = $('#fo').value.trim();
  const ok = [mark('#fn', '#en', name ? '' : t('eName')), mark('#fp', '#ep', /^(\+?964|00964|0)?7\d{9}$/.test(phone) ? '' : t('ePhone')), mark('#fd', '#ed', date && date >= iso(new Date()) ? '' : t('eDate'))];
  if (ok.includes(false)) { $('#form [aria-invalid=true]').focus(); return; }
  const u = U($('#fu').value);
  const msg = [t('waHi'), `${t('fName')}: ${name}`, `${t('fPhone')}: ${phone}`, `${t('fUnit')}: ${pick(u.ar, u.en)}`, `${t('fDate')}: ${date}`, note && `${t('fNote').split(' (')[0]}: ${note}`].filter(Boolean).join('\n');
  open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  $('#ok').textContent = t('sent');
};

/* ---------- language ---------- */
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = ar() ? 'rtl' : 'ltr';
  document.title = t('title');
  $$('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  $('#lang').lang = ar() ? 'en' : 'ar';
  $('#burger').setAttribute('aria-label', t('menu'));
  $('#prev').setAttribute('aria-label', t('prev')); $('#next').setAttribute('aria-label', t('next'));
  $('#mute').textContent = t(v.muted ? 'unmute' : 'mute');
  const opts = UNITS.map(u => `<option value="${u.id}">${pick(u.ar, u.en)}</option>`).join('');
  $('#cu').innerHTML = $('#fu').innerHTML = opts;
  $('#cu').value = $('#fu').value = unit;
  $('#ok').textContent = ''; ['#en', '#ep', '#ed'].forEach(x => $(x).textContent = '');
  drawSlides(); drawMap(); drawUnits(); drawInside(); calc(); drawPause();
}
$('#num').textContent = SHOWN_PHONE;
$('#year').textContent = new Date().getFullYear();
render(); solid();
if (!still) play();
