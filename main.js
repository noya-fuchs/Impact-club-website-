{
const D = window.IMPACT, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ico = (id, c = '') => `<svg class="${c}" viewBox="${id === 'sil' ? '0 0 200 190' : '0 0 24 24'}" aria-hidden="true"><use href="#${id}"/></svg>`;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Floating logos: each one drifts, leans away from the mouse, and can be dragged and thrown */
$('#logos').innerHTML = D.logos.map(l => `<img class="lg" src="${esc(l.img)}" alt="${esc(l.name)}" draggable="false">`).join('');
{
  const hero = $('#hero'), word = $('#word'), L = $$('.lg').map((el, i) => ({ el, d: D.logos[i], i, x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0, w: 0, h: 0, k: 1, z: 1 }));
  let W = 0, H = 0, mx = 0, my = 0, tx = 0, ty = 0, held = null, top = 3, on = 0, last = 0;
  const place = () => {
    W = hero.clientWidth; H = hero.clientHeight; const phone = W / H < .8;
    L.forEach(o => {
      const p = phone ? o.d.m : [o.d.x, o.d.y];
      o.el.style.width = o.d.w * (phone ? .46 : Math.max(.62, Math.min(1.25, W / 1440))) + 'px';
      o.w = o.el.offsetWidth; o.h = o.el.offsetHeight; o.hx = W * p[0] / 100; o.hy = H * p[1] / 100;
    });
  };
  const keep = (o, k, v, home, size, max) => { const lo = size / 2 - home, hi = max - size / 2 - home; if (o[k] < lo || o[k] > hi) { o[k] = Math.max(lo, Math.min(hi, o[k])); o[v] *= -.5; } };
  const step = now => {
    const dt = Math.min(.05, (now - last) / 1000), t = now / 1000; last = now;
    mx += (tx - mx) * .08; my += (ty - my) * .08;
    if (!calm) word.style.transform = `translate3d(${mx * 14}px,${my * 8}px,0)`;
    for (const o of L) {
      if (o !== held && (o.vx || o.vy)) {
        o.x += o.vx * dt; o.y += o.vy * dt; const f = Math.exp(-dt * 2.6); o.vx *= f; o.vy *= f;
        keep(o, 'x', 'vx', o.hx, o.w, W); keep(o, 'y', 'vy', o.hy, o.h, H);
        if (Math.hypot(o.vx, o.vy) < 4) o.vx = o.vy = 0;
      }
      o.k += ((calm ? 0 : 1) - o.k) * .12; o.z += ((o === held ? 1.1 : 1) - o.z) * .2;
      const s = o.k * Math.min(1, W / 1100), a = o.i * 2.4;
      const dx = (Math.sin(t * .55 + a) * 20 + Math.sin(t * .23 + a * 2) * 12 - mx * o.d.depth * 2) * s, dy = (Math.cos(t * .47 + a * 1.3) * 16 - my * o.d.depth * 2) * s;
      if (o === held) { o.x -= dx - o.dx; o.y -= dy - o.dy; }        // while held, only the pointer moves it
      o.dx = dx; o.dy = dy;
      o.el.style.transform = `translate3d(${o.hx + o.x + dx - o.w / 2}px,${o.hy + o.y + dy - o.h / 2}px,0) rotate(${Math.sin(t * .4 + a) * 4 * o.k}deg) scale(${o.z})`;
    }
    on = requestAnimationFrame(step);
  };
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
  L.forEach(o => {
    let px, py, pt;
    o.el.addEventListener('load', place);
    o.el.addEventListener('pointerdown', e => { e.preventDefault(); held = o; o.vx = o.vy = 0; px = e.clientX; py = e.clientY; pt = e.timeStamp; o.el.setPointerCapture(e.pointerId); o.el.style.zIndex = ++top; o.el.classList.add('held'); });
    o.el.addEventListener('pointermove', e => {
      if (held !== o) return; e.stopPropagation();
      const dt = Math.max(1, e.timeStamp - pt) / 1000, dx = e.clientX - px, dy = e.clientY - py;
      o.x += dx; o.y += dy; o.vx = o.vx * .6 + dx / dt * .4; o.vy = o.vy * .6 + dy / dt * .4; px = e.clientX; py = e.clientY; pt = e.timeStamp;
    });
    const drop = e => {
      if (held !== o) return; held = null; o.el.classList.remove('held');
      if (e.timeStamp - pt > 90) o.vx = o.vy = 0;                    // set down gently, not thrown
      const v = Math.hypot(o.vx, o.vy); if (v > 1600) { o.vx *= 1600 / v; o.vy *= 1600 / v; }
      o.vx ||= .01;                                                  // one more step, so the edges are checked
    };
    o.el.addEventListener('pointerup', drop); o.el.addEventListener('pointercancel', drop);
  });
  const seeSpace = new ResizeObserver(() => { if (hero.clientWidth) place(); }); seeSpace.observe(hero);
  const seeHero = new IntersectionObserver(([x]) => { cancelAnimationFrame(on); on = 0; if (x.isIntersecting) { last = performance.now(); on = requestAnimationFrame(step); } }); seeHero.observe(hero);
}

/* Running strips: the list is doubled so the loop is seamless. They run on their own, and a drag, a swipe or a sideways wheel moves them either way */
const strip = (id, items, tpl, sec) => {
  const el = $(id); let list = items; while (list.length < 8) list = list.concat(items);
  el.innerHTML = list.map(x => tpl(x)).join('') + list.map(x => tpl(x, 1)).join('');
  const box = el.parentNode; let x = 0, v = 0, half = 0, seen = 0, last = 0, hover = 0, held = null, moved = 0, hist = [];
  const put = () => { if (half) { x = ((x % half) - half) % half; el.style.transform = `translate3d(${x}px,0,0)`; } };
  const step = t => {
    if (!seen) { last = 0; return; }
    const dt = Math.min(50, last ? t - last : 16) / 1000; last = t;
    if (!held) {
      const rest = calm || hover || el.closest('.off') || el.querySelector(':focus-visible');
      const base = rest ? 0 : -half / (list.length * sec);
      v = base + (v - base) * Math.exp(-dt * 3.2); if (Math.abs(v) < 1) v = 0;
      if (v) { x += v * dt; put(); }
    }
    requestAnimationFrame(step);
  };
  new ResizeObserver(() => { half = el.offsetWidth / 2; put(); }).observe(el);
  new IntersectionObserver(([e]) => { const on = e.isIntersecting; if (on && !seen) requestAnimationFrame(step); seen = on; }).observe(box);
  box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = 1; });
  box.addEventListener('pointerleave', () => { hover = 0; });
  box.addEventListener('dragstart', e => e.preventDefault());
  box.addEventListener('pointerdown', e => { if (held || e.button) return; held = { id: e.pointerId, px: e.clientX, x }; v = moved = 0; hist = [[e.timeStamp, e.clientX]]; });
  box.addEventListener('pointermove', e => {
    if (e.pointerId !== held?.id) return;
    const d = e.clientX - held.px;
    if (!moved) { if (Math.abs(d) < 7) return; moved = 1; held.px = e.clientX; box.setPointerCapture(e.pointerId); box.classList.add('drag'); return; }
    x = held.x + d; put(); hist.push([e.timeStamp, e.clientX]); hist = hist.filter(h => e.timeStamp - h[0] < 90);
  });
  const drop = e => {
    if (e.pointerId !== held?.id) return;
    const a = hist[0], b = hist[hist.length - 1];
    if (moved && b[0] > a[0] && e.timeStamp - b[0] < 60) v = Math.max(-3200, Math.min(3200, (b[1] - a[1]) / (b[0] - a[0]) * 1000));
    held = null; box.classList.remove('drag');
  };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  /* The end of a drag is not a click on a card */
  box.addEventListener('click', e => { if (moved) { e.stopPropagation(); moved = 0; } }, true);
  box.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); v = 0; x -= e.deltaX; put(); }, { passive: false });
  /* Keyboard: bring the focused card into view */
  box.addEventListener('focusin', e => {
    box.scrollLeft = 0; if (!e.target.matches(':focus-visible')) return;
    const c = e.target.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (c.left < b.left + 16 || c.right > b.right - 16) { v = 0; x += b.left + (b.width - c.width) / 2 - c.left; put(); }
  });
};
const dup = d => d ? ' aria-hidden="true"' : '';
const ahead = d => { if (!d) return false; const [y, m, n] = d.split('-').map(Number); return new Date() < new Date(y, m - 1, n + 1); };
const card = s => `<div class="flip"><div class="face front"><h3>${esc(s.name || 'Speaker name')}</h3>${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.name)}">` : ico('sil', 'sil')}<i class="tap"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg></i></div><div class="face back"><h3>${esc(s.name || 'Speaker name')}</h3>${s.role ? `<b>${esc(s.role)}</b>` : ''}${s.text ? `<p>${esc(s.text)}</p>` : ''}${s.year ? `<p class="when">${s.soon || ahead(s.on) ? 'Coming in' : 'Visited the club in'} ${s.year}</p>` : ''}${s.logo ? `<div class="co${s.dark ? ' dk' : ''}"><img src="${esc(s.logo)}" alt=""></div>` : ''}</div></div>`;
strip('#spk', D.speakers.map((s, i) => ({ ...s, i })), (s, d) => `<div class="card" data-i="${s.i}" ${d ? 'aria-hidden="true"' : `role="button" tabindex="0" aria-label="${esc(s.name || 'Speaker')}, open card"`}>${card(s)}</div>`, 2.8);
const LI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0a66c2" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2z"/><path fill="#fff" d="M3.6 9h3.5v11.4H3.6zM5.35 3.35a2.05 2.05 0 1 1 0 4.1 2.05 2.05 0 0 1 0-4.1zM9.3 9h3.35v1.56h.05c.47-.88 1.6-1.81 3.3-1.81 3.54 0 4.2 2.33 4.2 5.36v6.29h-3.5v-5.58c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.67H9.3z"/></svg>';
const mug = (m, now, full, d) => `<figure class="mug${now ? ' now' : ''}"${dup(d)}><div><img src="${esc(m.img)}" alt="${esc(m.name)}" loading="lazy"></div><h3>${full && m.linkedin ? `<a href="${esc(m.linkedin)}" target="_blank" rel="noopener" aria-label="${esc(m.name)} on LinkedIn">${LI}${esc(m.name)}</a>` : esc(m.name)}</h3>${full ? `<b>${esc(m.role)}</b><p>${esc(m.text)}</p><button class="more" type="button" aria-expanded="false" aria-label="Show more about ${esc(m.name)}">Show more</button>` : `<p>${esc(m.y)}</p>`}</figure>`;
/* Phones show one line of each description; the button opens the rest */
$('#years').addEventListener('click', e => { const b = e.target.closest('.more'); if (!b) return; const o = b.parentNode.classList.toggle('open'), n = b.parentNode.querySelector('h3').textContent; b.textContent = o ? 'Show less' : 'Show more'; b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', b.textContent + ' about ' + n); });
strip('#mgr', D.managers.flatMap(g => g.people.map(p => ({ ...p, y: g.years, now: g.current }))), (m, d) => mug(m, m.now, 0, d), 4);
$('#years').innerHTML = D.managers.map(g => `<section class="year"><h2>${esc(g.years)}${`<small>${g.current ? 'Current managers' : 'Program Managers'}</small>`}</h2><div class="grid">${g.people.map(m => mug(m, g.current, 1)).join('')}</div></section>`).join('');

/* Click: the card grows toward the viewer and flips. Closing plays the same motion back, from wherever it is */
const zoom = $('#zoom'); let anims = [], src = null;
const open = el => {
  src = el; const a = el.getBoundingClientRect();
  $('#speakers').classList.add('off');
  zoom.innerHTML = `<div id="dim"></div><div class="card" data-i="${el.dataset.i}">${card(D.speakers[el.dataset.i])}</div>`;
  zoom.showModal();
  const big = zoom.querySelector('.card'), b = big.getBoundingClientRect();
  el.style.visibility = 'hidden';
  const from = `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})`;
  const o = { duration: calm ? 1 : 720, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' };
  anims = [
    big.animate([{ transform: from }, { transform: 'none' }], o),
    big.querySelector('.flip').animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(180deg)' }], o),
    $('#dim').animate([{ opacity: 0 }, { opacity: 1 }], o)];
  anims[0].onfinish = () => { if (anims[0].playbackRate < 0) zoom.close(); };
};
const shut = () => { if (anims[0]?.playbackRate > 0) anims.forEach(a => a.reverse()); };
zoom.addEventListener('click', shut);
zoom.addEventListener('cancel', e => { e.preventDefault(); shut(); });
zoom.addEventListener('close', () => { if (src) src.style.visibility = ''; $('#speakers').classList.remove('off'); zoom.innerHTML = ''; anims = []; });
$('#spk').addEventListener('click', e => { const c = e.target.closest('.card'); if (c) open(c); });
$('#spk').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const c = e.target.closest('.card'); if (c) { e.preventDefault(); open(c); } });

/* The film fills the screen inside the background layer, so it melts with its neighbors. It plays only while visible */
const film = $('#film'); film.muted = true; film.src = matchMedia('(max-aspect-ratio:4/5)').matches ? D.film.tall : D.film.src;
const roll = on => { if (on && film.paused) film.play().catch(() => {}); else if (!on && !film.paused) film.pause(); };

/* The journey: left to right, drawn by scroll */
const sec = $('#track'), pin = $('#pin'), plane = $('#plane'); let T = null;
const layout = () => {
  if ($('#home').hidden) return;
  const vw = pin.clientWidth, H = pin.clientHeight, n = D.track.length, gap = Math.max(vw < 760 ? 215 : 300, vw / 5.2), W = Math.max(vw, gap * n + 40);
  const mid = H * .59, amp = Math.min(62, H * .075);
  const P = D.track.map((_, i) => [gap * (i + .5) + 20, mid + (i % 2 ? amp : -amp)]);
  let d = `M-40 ${mid}`, q = [-40, mid];
  for (const p of P) { const m = (q[0] + p[0]) / 2; d += `C${m} ${q[1]} ${m} ${p[1]} ${p[0]} ${p[1]}`; q = p; }
  plane.style.width = W + 'px';
  plane.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><path class="ghost" d="${d}"/><path class="live" d="${d}"/></svg>` +
    D.track.map((s, i) => `<div class="stop ${i % 2 ? 'lo' : 'hi'}${s.end ? ' end' : ''}${s.title ? '' : ' tbd'}" style="left:${P[i][0]}px;top:${P[i][1]}px"><i>${ico(s.end ? 'star-i' : 'pin-i')}</i><div><span>${ahead(s.on) ? 'Up next, ' : ''}${esc(s.week)}${s.date ? `<bdi>${esc(s.date)}</bdi>` : ''}</span><h3>${esc(s.title || 'Coming soon')}</h3>${s.sub ? `<p>${esc(s.sub)}</p>` : ''}</div></div>`).join('') +
    '<img id="rider" src="media/globe.webp" alt="">';
  const live = plane.querySelector('.live'), len = live.getTotalLength();
  live.style.strokeDasharray = len; 
  sec.style.height = calm ? '' : H + (W - vw) + H * 1.1 + 'px';
  T = { vw, W, P, live, len, stops: [...plane.querySelectorAll('.stop')], rider: $('#rider') };
  move();
};
const move = () => {
  if (!T || $('#home').hidden) return;
  const r = sec.getBoundingClientRect(), k = calm ? 1 : Math.max(0, Math.min(1, -r.top / (r.height - pin.clientHeight) * 1.06));
  const p = T.live.getPointAtLength(T.len * k);
  T.live.style.strokeDashoffset = T.len * (1 - k);
  T.rider.style.transform = `translate3d(${p.x}px,${p.y}px,0) rotate(${k * 1080}deg)`;
  T.stops.forEach((s, i) => s.classList.toggle('on', p.x >= T.P[i][0] - 26));
  if (!calm) plane.style.transform = `translate3d(${-Math.max(0, Math.min(T.W - T.vw, p.x - T.vw * .58))}px,0,0)`;
};
if (calm) { pin.style.overflowX = 'auto'; }
let tick = 0; addEventListener('scroll', () => { tick ||= requestAnimationFrame(() => { tick = 0; move(); melt(); spy(); }); }, { passive: true });
let lw = 0, lh = 0; const seeSize = new ResizeObserver(() => { if (pin.clientWidth !== lw || pin.clientHeight !== lh) { lw = pin.clientWidth; lh = pin.clientHeight; layout(); } }); seeSize.observe(pin);

/* Sections melt into each other: one fixed background changes color while the content fades out and in */
const parts = ['#hero', '#videos', '#speakers', '#track', '#team'].map($), ln = $('#bg .n'), lr = $('#bg .r');
const bar = $('nav'); // slides away while the film is on screen
const ease = (v, a, b) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const melt = () => {
  if ($('#home').hidden) { ln.style.opacity = lr.style.opacity = 0; roll(false); bar.classList.remove('hid'); return; }
  const h = innerHeight, R = parts.map(s => s.getBoundingClientRect()), t = R.map(r => ease(-r.top / h, -.95, -.4));
  const f = t[1] * (1 - t[2]); ln.style.opacity = f; roll(f > .01); bar.classList.toggle('hid', f > .35); lr.style.opacity = t[3] * (1 - t[4]);
  parts.forEach((s, i) => { s.style.opacity = (i ? ease(-R[i].top / h, -.75, -.3) : 1) * (i < 4 ? ease(R[i].bottom / h, .5, .95) : 1); });
};

/* Navigation: the home page and the managers page */
const links = $$('nav a'), mark = h => links.forEach(a => { const on = a.hash === h; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
const spy = () => { if ($('#home').hidden) return; const at = ['#hero', '#videos', '#speakers', '#track', '#team'].filter(s => $(s).getBoundingClientRect().top < innerHeight * .45).pop() || '#hero'; mark(at === '#team' ? '#managers' : at); };
const swap = m => {
  const was = $('#home').hidden;
  $('#home').hidden = m; $('#managers').hidden = !m;
  if (m) { scrollTo({ top: 0, behavior: 'instant' }); mark('#managers'); melt(); return; }
  if (was) { layout(); const t = location.hash && document.getElementById(location.hash.slice(1)); t ? t.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: 0, behavior: 'instant' }); }
  move(); melt(); spy();
};
let turn = 0;
const route = first => {
  const m = location.hash === '#managers', now = $('#home').hidden;
  clearTimeout(turn); $$('main').forEach(x => x.classList.remove('out'));
  if (first === true || m === now) return swap(m);
  const a = $(now ? '#managers' : '#home'), b = $(now ? '#home' : '#managers');
  a.classList.add('out'); b.classList.add('out');
  turn = setTimeout(() => { swap(m); b.offsetWidth; b.classList.remove('out'); a.classList.remove('out'); }, calm ? 0 : 320);
};
addEventListener('hashchange', route); addEventListener('resize', melt); route(true);
}
