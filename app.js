/* SIDENOR | STEEL IN MOTION - V13 application logic */
(function () {
  'use strict';
  const D = window.SHOWROOM, P = D.products, DF = D.defence, ST = D.stomana, AB = D.about, HB = D.hubs, VID = D.videos || [], $ = id => document.getElementById(id);
  const CIV = P.filter(p => !p.group), DEF = P.filter(p => p.group === 'defence');
  const store = { get(k, d) { try { return localStorage.getItem('sim13.' + k) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('sim13.' + k, v); } catch (e) { } } };
  const qs = new URLSearchParams(location.search);
  const icon = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>',
    fs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
    explode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M4 4l3 3M20 4l-3 3M4 20l3-3M20 20l-3-3M4 4h3M4 4v3M20 4h-3M20 4v3M4 20h3M4 20v-3M20 20h-3M20 20v-3"/></svg>',
    xray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5-9-5Z" stroke-dasharray="3 2"/><path d="M3 8v8l9 5 9-5V8" stroke-dasharray="3 2"/><circle cx="12" cy="12.5" r="2.5" fill="currentColor"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
    rotate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M12 3v18"/><path d="m17 6 2.5 2.2L17 10"/></svg>',
    zin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6M11 8v6"/></svg>',
    zout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
    l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
    r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="8" r="1.5" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m14 5-7 7 7 7"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>',
    bp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18" stroke-width="1"/><circle cx="12" cy="12" r="3" stroke="#ff4a4a" stroke-width="2.4"/></svg>',
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 3 8v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>'
  };

  /* ---------- state ---------- */
  let lang = qs.get('lang') || D.defaultLang || 'el', screen = 'attract', prod = null, stage = 0, filter = '', story = null, storyT0 = 0;
  let idleT = Date.now(), attractTimer = null, attractIdx = 0, touched = false, photos = [], lbI = 0;
  const T = k => (D.ui[lang] || D.ui.en)[k] || k, L = o => (o && (o[lang] || o.en || o.el)) || '';

  /* ---------- 3D engine ---------- */
  const qPref = qs.get('quality') || store.get('quality', 'auto');
  const weak = (navigator.hardwareConcurrency || 8) <= 4 && (navigator.deviceMemory ? navigator.deviceMemory <= 4 : false);
  const lite = qPref === 'lite' || (qPref === 'auto' && weak);
  const ultra = !lite && qPref === 'ultra';
  let eng = null;
  try { eng = SteelStage.create({ lite, ultra, lang, onInteract: () => { clearTimeout(autoT); if (story && !tour) stopStory(); if (!story) eng.setAutoRotate(false); $('hint').style.opacity = 0; } }); }
  catch (e) { console.error(e); }

  /* ---------- appearance (light / dark) ---------- */
  let appearance = store.get('appearance', D.defaultAppearance || 'dark');
  function applyAppearance() { const lt = appearance === 'light'; document.body.classList.toggle('light', lt); $('logo').src = lt ? 'media/logo-color.png' : 'media/logo-white.png'; document.querySelectorAll('.alogo').forEach(i => i.src = $('logo').src);
    $('modeBtn').innerHTML = lt ? icon.moon : icon.sun; $('modeBtn').title = lt ? T('dark') : T('light'); document.querySelector('meta[name=theme-color]').content = lt ? '#eef3f5' : '#08151a'; if (eng) eng.setAppearance(appearance); }
  $('modeBtn').onclick = () => { appearance = appearance === 'light' ? 'dark' : 'light'; store.set('appearance', appearance); applyAppearance(); };

  /* ---------- static texts & icons ---------- */
  function texts() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(el => el.textContent = T(el.dataset.t));
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
    $('homeBtn').innerHTML = icon.home + '<span>' + T('home') + '</span>'; $('backBtn').innerHTML = icon.back + '<span>' + (lang === 'el' ? 'Πίσω' : 'Back') + '</span>'; menu();
    $('tourBtn').innerHTML = icon.play + `<span>${esc(T('tour'))}<small>${esc(T('tourHint'))}</small></span>`; $('modeBtn').title = appearance === 'light' ? T('dark') : T('light');
    $('replay').innerHTML = icon.play + '<span>' + (AB.ui[lang] || AB.ui.en).intro + '</span>';
    buildTools(); chips(); grid(); crumb(); banner(); if (eng) eng.setLang(lang); if (screen === 'defence') renderDefence(); if (screen === 'stomana') renderStomana(); stBanner(); abBanner(); if (typeof qrRender === 'function') try { qrRender(); } catch (e) { } if (screen === 'about') renderAbout(); if (screen === 'hub') renderHub();
    if (screen === 'product' && prod) { fillProduct(); setStage(stage, false); }
    if (screen === 'attract') attractLabel();
  }
  $('fsBtn').innerHTML = icon.fs; $('prevP').innerHTML = icon.l; $('nextP').innerHTML = icon.r;
  $('lbPrev').innerHTML = icon.l; $('lbNext').innerHTML = icon.r; $('lbClose').innerHTML = icon.x; $('vidClose').innerHTML = icon.x;

  function crumb() {
    const DU = DF.ui[lang] || DF.ui.en;
    if (screen === 'about') return;
    if (screen === 'hub' && hubKey) { $('crumb').innerHTML = `SIDENOR · <b>${esc(L(HB[hubKey].title))}</b>`; return; }
    if (screen === 'stomana') { $('crumb').innerHTML = `SIDENOR · <b>${L(ST.title)}</b>`; return; }
    $('crumb').innerHTML = screen === 'product' && prod ? `${prod.group === 'defence' ? DU.hub : T('kicker').split('·')[0]} · <b>${L(prod.name)}</b>` : screen === 'defence' ? `SIDENOR · <b>${DU.hub}</b>` : T('kicker');
  }

  /* ---------- screens ---------- */
  /* back navigation */
  let nav = [], navLock = false, hubKey = null;
  function snapshot() { return { screen, prod, stage, dtab, stab, atab, hubKey, htab }; }
  function pushNav(name) { if (navLock || screen === 'attract' || screen === 'intro' || name === 'attract' || name === 'intro') { if (name === 'attract' || name === 'intro') nav = []; return; } const cur = snapshot(); const top = nav[nav.length - 1];
    if (name === screen && name !== 'product' && name !== 'hub') return; nav.push(cur); if (nav.length > 30) nav.shift(); }
  function goBack() { const s0 = nav.pop(); if (!s0) return goHome(); navLock = true;
    try { if (s0.screen === 'product' && s0.prod) openProduct(s0.prod, s0.stage); else if (s0.screen === 'defence') goDefence(s0.dtab); else if (s0.screen === 'stomana') goStomana(s0.stab); else if (s0.screen === 'about') goAbout(s0.atab); else if (s0.screen === 'hub') goHub(s0.hubKey, s0.htab); else goHome(); } finally { navLock = false; } updBack(); }
  function updBack() { $('backBtn').hidden = !(screen !== 'home' && screen !== 'attract' && screen !== 'intro'); }
  function go(name) {
    pushNav(name); screen = name; ['intro', 'attract', 'home', 'defence', 'stomana', 'about', 'hub', 'product'].forEach(s => $(s).classList.toggle('on', s === name));
    document.body.classList.toggle('attract', name === 'attract' || name === 'intro');
    if (name !== 'product') stopStory();
    if (name !== 'attract') clearInterval(attractTimer); if (name !== 'intro') stopIntro();
    if (eng) eng.setActive(name === 'attract' || name === 'product' || name === 'intro');
    if (name !== 'product') { clearTimeout(autoT); if (tour) endTour(); setTheme(name === 'defence'); if (eng && eng.mode === 'blueprint') { eng.setMode('real'); document.body.classList.remove('bpmode'); } }
    crumb(); updBack();
  }

  /* attract loop */
  function setTheme(def) { document.body.classList.toggle('def', !!def); if (eng) eng.setTheme(def ? 'defence' : 'showroom'); }
  function attractLabel() { const p = P[attractIdx % P.length]; $('attractInd').textContent = L(p.industry) + ' · ' + L(p.stages[p.stages.length - 1].t); $('attractName').textContent = L(p.name); }
  function attractShow() { const p = P[attractIdx % P.length]; if (eng) { eng.setTheme(p.group === 'defence' ? 'defence' : 'showroom'); eng.show(p.id, p.stages.length - 1); } attractLabel(); }
  /* cinematic intro */
  let introT = null, introI = 0;
  function stopIntro() { clearTimeout(introT); introT = null; if (eng) eng.cinematic(null); }
  function playIntro() {
    if (!eng || !D.intro) return goAttract(true);
    lang = D.defaultLang || 'el'; texts(); closeOverlays(); go('intro'); eng.attach($('introStage')); eng.setAutoRotate(false); eng.setLabels(false);
    if (eng.state.explode) eng.toggleExplode(); if (eng.state.xray) eng.toggleXray();
    const U = AB.ui[lang] || AB.ui.en; $('iskip').textContent = U.skip; $('itag').textContent = L(AB.tagline); $('ilogo').classList.remove('on'); $('iblack').classList.remove('off');
    const total = D.intro.reduce((a, s) => a + s[3], 0) + 4.5, t0 = performance.now(); introI = 0;
    const bar = () => { if (screen !== 'intro') return; $('ibar').style.width = Math.min(100, (performance.now() - t0) / total / 10) + '%'; requestAnimationFrame(bar); }; bar();
    const shot = () => {
      if (screen !== 'intro') return;
      if (introI >= D.intro.length) { $('itext').classList.add('out'); $('iblack').classList.add('off'); $('ilogo').classList.add('on'); eng.cinematic({ az0: .5, az1: .7, el0: .3, el1: .3, z0: 1.2, z1: 1.3, dur: 4500 }); introT = setTimeout(() => { $('iblack').classList.remove('off'); introT = setTimeout(() => { eng.setLabels(true); goAttract(true); }, 700); }, 4000); return; }
      const [id, st, th, sec, cam, big, small] = D.intro[introI++];
      eng.setTheme(th); eng.show(id, st, { instant: true }); eng.setLabels(id === 'MAP'); eng.cinematic({ ...cam, dur: sec * 1000 + 400 });
      setTimeout(() => $('iblack').classList.add('off'), 60);
      const tx = $('itext'); tx.classList.remove('go', 'out'); void tx.offsetWidth; $('ibig').textContent = L(big); $('ismall').textContent = L(small); tx.classList.add('go');
      introT = setTimeout(() => { $('iblack').classList.remove('off'); tx.classList.add('out'); introT = setTimeout(shot, 450); }, sec * 1000 - 450);
    };
    shot();
  }
  $('intro').addEventListener('click', () => { stopIntro(); eng && eng.setLabels(true); goHome(); });
  $('replay').onclick = e => { e.stopPropagation(); playIntro(); };
  function goAttract(skipIntro) {
    if (!skipIntro && D.introOnIdle && eng) return playIntro();
    go('attract'); lang = D.defaultLang || 'el'; texts(); closeOverlays();
    if (eng) { eng.attach($('attractStage')); eng.setAutoRotate(true); if (eng.state.explode) eng.toggleExplode(); if (eng.state.xray) eng.toggleXray(); }
    attractShow(); clearInterval(attractTimer);
    attractTimer = setInterval(() => { attractIdx++; attractShow(); }, (D.attractSeconds || 8) * 1000);
  }
  $('touch').onclick = () => goHome();
  $('attract').addEventListener('click', e => { if (!e.target.closest('.lang')) goHome(); });

  /* home */
  function chips() {
    const inds = [...new Map(CIV.map(p => [p.industry.en, p.industry])).values()];
    const c = $('chips'); c.replaceChildren();
    const mk = (label, val) => { const b = document.createElement('button'); b.textContent = label; b.classList.toggle('on', filter === val); b.onclick = () => { filter = val; chips(); grid(); }; c.append(b); };
    mk(T('all'), ''); inds.forEach(i => mk(L(i), i.en));
  }
  function grid() {
    const g = $('grid'); g.replaceChildren();
    CIV.forEach((p, i) => {
      if (filter && p.industry.en !== filter) return;
      g.append(tile(p, i));
    });
  }
  function tile(p, i) {
    {
      const b = document.createElement('button'); b.className = 'tile';
      b.innerHTML = `<div class="pic"><div class="ph">${String(i + 1).padStart(2, '0')}</div><img alt="" loading="lazy"><span class="no">${String(i + 1).padStart(2, '0')}</span>${p.photos.length ? `<span class="cam">📷 ${p.photos.length}</span>` : ''}</div><div class="meta"><small></small><strong></strong></div>`;
      const im = b.querySelector('img'); im.src = 'media/posters/' + p.id + '.jpg'; im.onerror = () => { if (p.photos[0] && !im.dataset.f) { im.dataset.f = 1; im.src = 'media/photos/' + p.photos[0]; } else im.remove(); };
      b.querySelector('small').textContent = L(p.industry) + ' · 4 ' + T('stages'); b.querySelector('strong').textContent = L(p.name);
      b.onclick = () => openProduct(p); return b;
    }
  }
  /* defence banner + hub */
  function banner() {
    const DU = DF.ui[lang] || DF.ui.en; $('dbKick').textContent = 'SIDENOR · STOMANA · ERLIKON'; $('dbTitle').textContent = DU.hub; $('dbLead').textContent = DU.hubLead; $('dbGo').textContent = DU.enter + ' →';
    if (!$('dbImgs').children.length) ['def_launcher_hydraulics.jpg', 'def_outriggers.jpg', 'def_naval_vessel.jpg', 'def_tactical_truck.jpg'].forEach(f => { const d = document.createElement('div'); d.style.backgroundImage = `url(media/photos/${f})`; $('dbImgs').append(d); });
  }
  $('defBanner').onclick = () => goDefence();
  /* V11 home menu */
  function menu() { const m = $('menu'); if (!m || !D.menu) return; m.replaceChildren();
    const colors = { about: 'var(--yel)', sustain: '#6fbe44', safety: '#f2b200', stomana: '#0a8fc4', defence: 'var(--khaki)', videos: '#eaff3d', facilities: '#eaff3d', industries: '#c8b98a', applications: '#0a8fc4', megatrends: '#00b3c7' };
    D.menu.forEach(([k, ti, sub, img], mi) => { const b = document.createElement('button'); b.className = 'mtile'; b.style.backgroundImage = `url(media/${img})`; b.style.setProperty('--c', colors[k]);
      b.innerHTML = `<i></i><em class="mnum">${String(mi + 2).padStart(2, '0')}</em><strong>${esc(L(ti))}</strong><span>${esc(L(sub))}</span>`; b.onclick = () => k === 'about' || k === 'segment' ? goAbout(0) : k === 'stomana' ? goStomana(0) : k === 'defence' ? goDefence(0) : goHub(k, 0); m.append(b); }); }
  /* generic hubs (Sustainability, Health & Safety, Videos) */
  let htab = 0;
  function goHub(k, tab) { hubKey = k; htab = tab || 0; go('hub'); renderHub(); $('hub').scrollTop = 0; }
  function videoCards(list) { const g = el('div', 'vgrid'); if (D.noVideo) return g; list.forEach(v => { const b = el('button', 'vcard', `<div class="vp" style="background-image:url(media/video_posters/${v.poster})"></div><div class="vc"><strong>${esc(L(v.title))}</strong><span>${esc(L(v.desc))}</span></div>`); b.onclick = () => playVideo(v); g.append(b); }); return g; }
  function renderHub() {
    const H = HB[hubKey]; if (!H) return; const hub = $('hub'); hub.style.setProperty('--hc', H.color);
    $('hhero').style.backgroundImage = H.bg ? `url(media/${H.bg.includes('/') ? H.bg : 'video_posters/' + H.bg})` : ''; $('hhKick').textContent = 'SIDENOR'; $('hhTitle').textContent = L(H.title); $('hhTag').textContent = L(H.tagline); $('hhLead').textContent = L(H.lead);
    const tb = $('htabs'); tb.replaceChildren(); tb.hidden = H.tabs.length < 2; H.tabs.forEach((x, i) => { const b = el('button', i === htab ? 'on' : '', esc(L(x.t))); b.onclick = () => { htab = i; renderHub(); }; tb.append(b); });
    const B = $('hbody'); B.replaceChildren(); crumb();
    for (const bl of H.tabs[htab].blocks) {
      if (bl.type === 'stats') { const st = el('div', 'stats'); bl.items.forEach(([v, x]) => st.append(el('div', 'stat', `<b>${esc(v)}</b><span>${esc(L(x))}</span>`))); B.append(st); }
      else if (bl.type === 'go3d') { const r = el('div', 'go3dRow'); bl.items.forEach(([id, s2, lab]) => { const b = el('button', 'go3d', icon.cube + '<span>' + esc(L(lab)) + '</span>'); b.onclick = () => openProduct(P.find(p => p.id === id), s2); r.append(b); }); B.append(r); }
      else if (bl.type === 'videos') { const list = VID.filter(v => !bl.tag || v.tags.includes(bl.tag)); if (list.length) B.append(videoCards(list)); }
      else if (bl.type === 'cards') { const g = el('div', 'grades'); bl.items.forEach(([h, d]) => g.append(el('div', 'grade', `<h5 style="color:var(--hc)">${esc(L(h))}</h5><p>${esc(L(d))}</p>`))); B.append(g); }
      else if (bl.type === 'list') { const u = el('ul', 'blist'); bl.items.forEach(x => u.append(el('li', '', esc(L(x))))); B.append(u); }
      else if (bl.type === 'plants') { const g = el('div', 'grades'); AB.plants.forEach(([n, c, d, cap]) => g.append(el('div', 'grade', `<h5 style="color:var(--hc)">${esc(L(n))}</h5><p><b>${esc(L(c))}</b><br>${esc(L(d))}</p>${cap ? `<p class="cap2">${esc(L(cap))}</p>` : ''}`))); B.append(g); }
      else if (bl.type === 'source') B.append(el('p', 'src', esc(L(AB.source))));
      else if (bl.type === 'nav' || bl.type === 'products') { const g = el('div', 'navgrid');
        const items = bl.type === 'nav' ? bl.items.filter(x => !(D.noVideo && x[3] === 'hub:videos')) : CIV.map(p => [p.name, p.industry, 'posters/' + p.id + '.jpg', 'p:' + p.id + ':0']);
        items.forEach(([h, d, img, act]) => { const b = el('button', 'mtile ntile', `<i></i><strong>${esc(L(h))}</strong><span>${esc(L(d))}</span>`); b.style.backgroundImage = `url(media/${img})`; b.style.setProperty('--c', 'var(--hc)'); b.onclick = () => navAct(act); g.append(b); }); B.append(g); }
      else if (bl.type === 'text') { const d = el('div', 'btext'); bl.items.forEach(x => d.append(el('p', '', esc(L(x))))); B.append(d); }
    }
  }
  function navAct(a) { const [k, x, y] = a.split(':');
    if (k === 'p') openProduct(P.find(p => p.id === x), +y || 0); else if (k === 'stomana') goStomana(0); else if (k === 'defence') goDefence(0);
    else if (k === 'hub') goHub(x, 0); else if (k === 'about') goAbout(+x || 0);
    else if (k === 'grid') { filter = x || ''; go('home'); chips(); grid(); setTimeout(() => $('chips').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); } }
  /* V13 QR codes */
  function qrUrl() { let u = ''; try { u = localStorage.getItem('sim.qr') || ''; } catch (e) { }
    if (!u && /^https?:/.test(location.protocol) && !/localhost|127\.0\.0\.1|claude|claudeusercontent/.test(location.hostname)) u = location.origin + location.pathname.replace(/index\.html$/, '');
    return u || (D.qr && D.qr.url) || ''; }
  function qrSvg(text) { if (!window.qrcode) return ''; const q = qrcode(0, 'M'); q.addData(unescape(encodeURIComponent(text))); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }).replace(/fill="black"/g, 'fill="#0b2430"').replace(/fill="#000000"/g, 'fill="#0b2430"'); }
  function qrRender() { if (!D.qr) return; const U = D.qr.ui[lang] || D.qr.ui.en, su = qrUrl();
    const main = su || D.qr.links[1][1]; $('qrAimg').innerHTML = qrSvg(main); $('qrAt').textContent = U.attract; $('qrAs').textContent = su ? U.attractSub : U.site;
    $('qrOt').textContent = U.title; $('qrOs').textContent = U.sub; const g = $('qrGrid'); g.replaceChildren();
    D.qr.links.forEach(([lab, u]) => { const url = u === 'showroom' ? su : u; if (!url) return; const c = el('div', 'qrcard', `<div class="qrimg">${qrSvg(url)}</div><b>${esc(L(lab))}</b><small>${esc(url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</small>`); g.append(c); }); }
  function openQr() { qrRender(); $('qrO').classList.add('on'); }
  $('qrBtn').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>';
  $('qrBtn').onclick = openQr; $('qrA').onclick = e => { e.stopPropagation(); openQr(); }; $('qrX').onclick = () => $('qrO').classList.remove('on'); $('qrO').onclick = e => { if (e.target.id === 'qrO') $('qrO').classList.remove('on'); };
  $('aQrSave').onclick = () => { try { localStorage.setItem('sim.qr', $('aQr').value.trim()); } catch (e) { } qrRender(); toast && toast('QR ✓'); };
  setTimeout(qrRender, 0);
  function playVideo(v) { stopStory(); const vd = $('vid'); vd.src = 'media/video/' + v.file; vd.poster = 'media/video_posters/' + v.poster; $('vTitle').textContent = L(v.title); $('vDesc').textContent = L(v.desc); $('cinema').classList.add('on'); vd.play().catch(() => { }); eng && eng.setActive(false); }
  /* ABOUT SIDENOR */
  function abBanner() { const U = AB.ui[lang] || AB.ui.en; $('abKick').textContent = U.kick || 'SIDENOR GROUP · VIOHALCO'; $('abBanner').dataset.n = '01'; $('abTitle').textContent = U.banner; $('abLead').textContent = U.bannerLead; $('abGo').textContent = DF.ui[lang].enter + ' →';
    $('abStats').innerHTML = AB.stats.map(x => `<div><b>${esc(lang === 'en' && x.en ? x.en : x.v)}</b><span>${esc(L(x.t))}</span></div>`).join(''); }
  $('abBanner').onclick = () => goAbout();
  let atab = 0;
  function goAbout(tab) { if (typeof tab === 'number') atab = tab; go('about'); renderAbout(); $('about').scrollTop = 0; }
  function renderAbout() {
    const U = AB.ui[lang] || AB.ui.en; $('ahTag').textContent = L(AB.tagline); $('ahLead').textContent = L(AB.lead);
    const KEYS = AB.tabKeys || U.tabs.map((_, i) => i); if (atab >= KEYS.length) atab = 0; const tb = $('atabs'); tb.replaceChildren(); U.tabs.forEach((x, i) => { const b = el('button', i === atab ? 'on' : '', esc(x)); b.onclick = () => { atab = i; renderAbout(); }; tb.append(b); }); const at = KEYS[atab];
    const B = $('abody'); B.replaceChildren(); $('crumb').innerHTML = `SIDENOR · <b>${esc(U.banner)}</b>`;
    const map3d = () => { const b = el('button', 'go3d', icon.cube + '<span>' + esc(U.map) + '</span>'); b.style.background = 'var(--yel)'; b.onclick = () => openProduct(P.find(p => p.id === 'MAP'), 0); return b; };
    if (at === 0) { const st = el('div', 'stats'); AB.stats.forEach(x => st.append(el('div', 'stat', `<b style="color:var(--yel)">${esc(lang === 'en' && x.en ? x.en : x.v)}</b><span>${esc(L(x.t))}</span>`))); B.append(st); B.append(map3d());
      const rp = el('button', 'go3d', icon.play + '<span>' + esc(U.intro) + '</span>'); rp.style.cssText = 'background:transparent;border:1px solid var(--line);color:var(--text);margin-left:10px'; rp.onclick = () => playIntro(); B.append(rp);
      B.append(el('h3', '', esc(U.tech))); const g = el('div', 'grades'); AB.tech.forEach(([n, d]) => g.append(el('div', 'grade', `<h5>${esc(LL(n))}</h5><p>${esc(L(d))}</p>`))); B.append(g); }
    else if (at === 1) { B.append(map3d()); const g = el('div', 'grades'); AB.plants.forEach(([n, c, d, cap]) => g.append(el('div', 'grade', `<h5>${esc(L(n))}</h5><p><b>${esc(L(c))}</b><br>${esc(L(d))}</p>${cap ? `<p class="cap2">${esc(L(cap))}</p>` : ''}`))); B.append(g); B.append(el('p', 'src', esc(L(AB.source)))); }
    else if (at === 2) { B.append(el('h3', '', esc(U.products))); const g = el('div', 'grades'); AB.products.forEach(([n, d]) => g.append(el('div', 'grade', `<h5>${esc(L(n))}</h5><p>${esc(LL(d))}</p>`))); B.append(g);
      B.append(el('h3', '', esc(U.markets))); const a = el('div', 'grades'); (AB.marketsOfficial || []).forEach(([m, d]) => a.append(el('div', 'grade', `<h5>${esc(L(m))}</h5><p>${esc(L(d))}</p>`))); B.append(a); B.append(el('p', 'src', esc(L(AB.source)))); }
    else if (at === 3) { const F = AB.fundamentals; B.append(el('div', 'bigq', esc(L(F.title)))); B.append(el('p', 'lead', esc(L(F.sub))));
      const f = el('div', 'fund'); F.items.forEach(([h, d]) => f.append(el('div', '', `<b>${esc(L(h))}</b><span>${esc(L(d))}</span>`))); B.append(f); B.append(el('p', 'lead', esc(L(F.b500c))));
      const g3 = el('button', 'go3d', icon.cube + '<span>SD B500C · 3D</span>'); g3.style.background = 'var(--yel)'; g3.onclick = () => openProduct(P.find(p => p.id === 'REBAR'), 3); B.append(g3); }
    else if (at === 5 && AB.finance) { const F = AB.finance; B.append(el('h3', '', esc(L(F.title))));
      const k = el('div', 'stats'); F.kpis.forEach(([vEl, vEn, lab]) => k.append(el('div', 'stat', `<b style="color:var(--yel)">${esc(lang === 'en' ? vEn : vEl)}</b><span>${esc(L(lab))}</span>`))); B.append(k);
      const mx = Math.max(...F.revenue.map(r => r[1])), ch = el('div', 'revchart', `<div class="rc-t">${esc(L(F.revLabel))}</div>`); const bars = el('div', 'rc-bars');
      F.revenue.forEach(([y, v], i) => { const c = el('div', 'rc-col', `<span>${v.toLocaleString(lang === 'en' ? 'en-GB' : 'el-GR')}</span><i style="height:${(v / mx * 100).toFixed(1)}%;animation-delay:${i * .12}s"></i><b>${y}</b>`); bars.append(c); }); ch.append(bars); B.append(ch);
      { const mb = el('button', 'go3d', icon.cube + '<span>' + esc(U.megatrends) + ' →</span>'); mb.onclick = () => goHub('megatrends', 0); B.append(mb); }
      B.append(el('p', 'src', esc(L(AB.source)))); }
    else { B.append(el('h3', '', esc(U.history))); const tl = el('div', 'timeline'); AB.history.forEach(([y, d]) => tl.append(el('div', '', `<b>${esc(y)}</b><span>${esc(L(d))}</span>`))); B.append(tl); }
  }
  /* STOMANA applications hub (SQ / SP) */
  function stBanner() { const U = ST.ui[lang] || ST.ui.en; $('sbKick').textContent = 'STOMANA INDUSTRY · SQ · SP'; $('sbTitle').textContent = U.banner; $('sbLead').textContent = U.bannerLead; $('sbGo').textContent = DF.ui[lang].enter + ' →';
    if (!$('sbImgs').children.length) ['sq_hydraulics_slide.jpg', 'sq_crankshaft.jpg', 'sp_bucket.jpg', 'sp_wind.jpg'].forEach(f => { const d = document.createElement('div'); d.style.backgroundImage = `url(media/photos/${f})`; $('sbImgs').append(d); }); }
  $('stBanner').onclick = () => goStomana();
  let stab = 0;
  function goStomana(tab) { if (typeof tab === 'number') stab = tab; go('stomana'); renderStomana(); $('stomana').scrollTop = 0; }
  const LL = v => typeof v === 'string' ? v : L(v);
  function card(c, U) {
    const k = el('div', 'card'), im = el('div', 'cimgs');
    if (c.photos.length) c.photos.slice(0, 3).forEach((f, i) => { const b = el('button'); const img = new Image(); img.src = 'media/photos/' + f; img.alt = ''; img.loading = 'lazy'; b.append(img); b.onclick = () => { photos = c.photos.slice(); lbCaption = L(c.t); openLightbox(i); }; im.append(b); });
    else im.append(el('div', 'none', 'SQ'));
    k.append(im); const cb = el('div', 'cb'); cb.append(el('h4', '', esc(L(c.t)))); cb.append(el('p', '', esc(L(c.d))));
    let dl = ''; if (c.g) dl += `<dt>${esc(U.grades)}</dt><dd>${esc(LL(c.g))}</dd>`; if (c.s) dl += `<dt>${esc(U.sizes)}</dt><dd>${esc(c.s)}</dd>`; if (c.ref && ST.showReferences) dl += `<dt>${esc(U.ref)}</dt><dd>${esc(LL(c.ref))}</dd>`;
    if (dl) cb.append(el('dl', '', dl));
    if (c.story) { const b = el('button', 'go3d', icon.cube + '<span>' + esc(U.open3d) + '</span>'); b.onclick = () => openProduct(P.find(p => p.id === c.story[0]), c.story[1]); cb.append(b); }
    k.append(cb); return k;
  }
  function renderStomana() {
    const U = ST.ui[lang] || ST.ui.en; $('shKick').textContent = 'STOMANA INDUSTRY S.A. · SIDENOR'; $('shTitle').textContent = L(ST.title); $('shLead').textContent = L(ST.lead);
    const tb = $('stabs'); tb.replaceChildren(); U.tabs.forEach((x, i) => { const b = el('button', i === stab ? 'on' : '', esc(x)); b.onclick = () => { stab = i; renderStomana(); }; tb.append(b); });
    const B = $('sbody'); B.replaceChildren(); crumb();
    if (stab === 0) {
      const st = el('div', 'stats'); ST.stats.forEach(x => st.append(el('div', 'stat', `<b style="color:#4fc3ef">${esc(x.v)}</b><span>${esc(L(x.t))}</span>`))); B.append(st);
      B.append(el('h3', '', esc(U.stories))); const g = el('div', 'grid'); ['ROUND_BARS', 'SBQ_CRANK', 'SP_WIND', 'PLATES'].forEach((id, i) => g.append(tile(P.find(p => p.id === id), P.findIndex(p => p.id === id)))); B.append(g);
      B.append(el('h3', '', esc(U.markets))); const m = el('div', 'mkts'); ST.markets.forEach(([n, f]) => { const d = el('div', '', `<span>${esc(L(n))}</span>`); d.style.backgroundImage = `url(media/photos/${f})`; m.append(d); }); B.append(m);
    } else if (stab === 1 || stab === 2) {
      const cs = el('div', 'cards'); (stab === 1 ? ST.sq : ST.sp).forEach(c => cs.append(card(c, U))); B.append(cs);
    } else {
      if (!ST.showReferences) { B.append(el('p', 'lead', '-')); return; }
      const r = el('div', 'reflist');
      r.append(el('div', 'grade', `<h5>${esc(U.hydCust)}</h5><ul>${ST.hydCustomers.map(n => `<li><b>${esc(n)}</b></li>`).join('')}</ul>`));
      r.append(el('div', 'grade', `<h5>${esc(U.forgers)}</h5><ul>${ST.forgers.map(([n, c]) => `<li><b>${esc(n)}</b><span>${esc(c)}</span></li>`).join('')}</ul>`));
      r.append(el('div', 'grade', `<h5>${esc(U.yards)}</h5><ul>${ST.shipyards.map(([c, n]) => `<li><b>${esc(c)}</b><span>${esc(n)}</span></li>`).join('')}</ul>`));
      B.append(r);
    }
  }
  let dtab = 0;
  function goDefence(tab) { if (typeof tab === 'number') dtab = tab; go('defence'); renderDefence(); $('defence').scrollTop = 0; }
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  function renderDefence() {
    const DU = DF.ui[lang] || DF.ui.en; $('dhKick').textContent = DU.hub; $('dhTag').textContent = L(DF.tagline); $('dhCo').innerHTML = DF.companies.map(c => `<span>${c}</span>`).join('');
    if (!$('dhImgs').children.length) ['def_launcher_hydraulics.jpg', 'def_outriggers.jpg', 'def_naval_vessel.jpg', 'def_electrodes.jpg', 'def_tactical_truck.jpg'].forEach(f => { const d = el('div'); d.style.backgroundImage = `url(media/photos/${f})`; $('dhImgs').append(d); });
    const tb = $('dtabs'); tb.replaceChildren(); DU.tabs.forEach((t, i) => { const b = el('button', i === dtab ? 'on' : '', esc(t)); b.onclick = () => { dtab = i; renderDefence(); }; tb.append(b); });
    const B = $('dbody'); B.replaceChildren(); crumb();
    const go3d = (id, s = 0) => { const b = el('button', 'go3d', icon.cube + '<span>' + esc(DU.open3d) + '</span>'); b.onclick = () => openProduct(P.find(p => p.id === id), s); return b; };
    if (dtab === 0) {
      B.append(el('h3', '', esc(DU.hub))); DF.intro.forEach(t => B.append(el('p', 'lead', esc(L(t)))));
      const st = el('div', 'stats'); DF.stats.forEach(x => st.append(el('div', 'stat', `<b>${esc(x.v)}</b><span>${esc(L(x.t))}</span>`))); B.append(st);
      B.append(el('h3', '', esc(DU.stories))); const g = el('div', 'grid dgrid'); DEF.forEach((p, i) => g.append(tile(p, i))); B.append(g);
    } else if (dtab === 1) {
      B.append(el('h3', '', esc(DU.tabs[1]))); const a = el('div', 'apps'); DF.applications.forEach(x => a.append(el('div', /Armored|Shipbuilding|Hydraulic|Welding|Artillery/.test(x.en) ? 'hl' : '', `<i></i>${esc(L(x))}`))); B.append(a);
      const ph = el('div', 'aphotos'); photos = DF.appPhotos.slice(); prod = prod || DEF[0];
      DF.appPhotos.forEach((f, i) => { const b = el('button'); const im = new Image(); im.src = 'media/photos/' + f; im.alt = ''; b.append(im); b.onclick = () => { photos = DF.appPhotos.slice(); lbCaption = DU.tabs[1]; openLightbox(i); }; ph.append(b); }); B.append(ph);
    } else if (dtab === 2) {
      B.append(el('h3', '', esc(DU.tabs[2]))); B.append(el('p', 'lead', esc(DU.processLead)));
      B.append(el('div', 'cap', `<b>♻ ${esc(L(DF.routeStart))}</b>`));
      DF.routes.forEach(r => { const box = el('div', 'route'); box.append(el('h4', '', esc(L(r.name)))); const fl = el('div', 'flow');
        r.nodes.forEach(([t, id, s], i) => { if (i) fl.append(el('span', 'arr', '→')); const b = el('button', '', `<b>${String(i + 1).padStart(2, '0')}</b><span>${esc(L(t))}</span><small>3D ›</small>`); b.onclick = () => openProduct(P.find(p => p.id === id), s); fl.append(b); });
        box.append(fl); B.append(box); });
      B.append(el('div', 'cap', `<b>${esc(L(DF.routeEnd))}</b>`));
    } else if (dtab === 3 || dtab === 4) {
      const sp = dtab === 3 ? DF.specs.plates : DF.specs.sbq; B.append(el('h3', '', esc(L(sp.title)))); B.append(go3d(sp.story, 0));
      const tb2 = el('table', 'spec'); let h = '';
      if (sp.cols) h += `<tr><th>${esc(DU.specs)}</th>${sp.cols.map(c => `<th>${esc(L(c))}</th>`).join('')}</tr>`;
      sp.rows.forEach(r => { h += '<tr>' + r.map(c => `<td>${esc(typeof c === 'string' ? c : L(c))}</td>`).join('') + '</tr>'; }); tb2.innerHTML = h; B.append(tb2);
      if (sp.note) B.append(el('p', 'lead', esc(L(sp.note))));
      B.append(el('h3', '', esc(DU.grades))); const gr = el('div', 'grades'); sp.grades.forEach(([t, v]) => gr.append(el('div', 'grade', `<h5>${esc(L(t))}</h5><p>${esc(v)}</p>`))); B.append(gr);
    } else {
      const sp = DF.specs.welding; B.append(el('h3', '', esc(L(sp.title)))); B.append(go3d(sp.story, 0));
      const gr = el('div', 'grades'); sp.groups.forEach(([t, items]) => gr.append(el('div', 'grade', `<h5>${esc(L(t))}</h5><ul>${items.map(([n, c]) => `<li><b>${esc(n)}</b><span>${esc(c)}</span></li>`).join('')}</ul>`))); B.append(gr);
    }
  }
  function goHome() { go('home'); $('home').scrollTop = 0; }

  /* product */
  function buildTools() {
    const t = $('tools'); t.replaceChildren();
    const defs = [['explode', 'explode', () => eng && eng.toggleExplode()], ['xray', 'xray', () => eng && eng.toggleXray()], ['rotate', 'rotate', null], ['zin', 'zoomIn', () => eng && eng.zoom(.72)], ['zout', 'zoomOut', () => eng && eng.zoom(1.38)], ['reset', 'reset', () => { eng && eng.reset(); syncTools(); }], ['tag', 'labels', () => eng && eng.setLabels(!eng.labels)], ['bp', 'blueprint', () => { if (!eng) return; eng.setMode(eng.mode === 'blueprint' ? 'real' : 'blueprint'); document.body.classList.toggle('bpmode', eng.mode === 'blueprint'); }]];
    for (const [ic, k, fn] of defs) {
      const b = document.createElement('button'); b.className = 'tool'; b.dataset.k = k; b.innerHTML = icon[ic] + '<span>' + T(k) + '</span>';
      b.onclick = () => { if (k === 'rotate') { rotating = !rotating; eng && eng.setAutoRotate(rotating); } else fn(); syncTools(); };
      t.append(b);
    }
    syncTools();
  }
  let rotating = true;
  function syncTools() {
    const s = eng ? eng.state : {};
    document.querySelectorAll('.tool').forEach(b => b.classList.toggle('on', (b.dataset.k === 'explode' && s.explode) || (b.dataset.k === 'xray' && s.xray) || (b.dataset.k === 'rotate' && rotating) || (b.dataset.k === 'labels' && s.labels) || (b.dataset.k === 'blueprint' && s.blueprint)));
  }
  function fillProduct() {
    const p = prod; $('pInd').textContent = L(p.industry) + ' · ' + T('from'); $('pName').textContent = L(p.name); $('pIntro').textContent = L(p.intro);
    const rail = $('rail'); rail.querySelectorAll('.step').forEach(s => s.remove());
    p.stages.forEach((s, i) => { const b = document.createElement('button'); b.className = 'step'; b.innerHTML = `<b>0${i + 1}</b><span></span><i class="bar"></i>`; b.querySelector('span').textContent = L(s.t); b.onclick = () => { stopStory(); setStage(i); }; rail.append(b); });
    $('play').innerHTML = story ? icon.pause : icon.play; $('play').title = T(story ? 'pause' : 'play');
    const th = $('thumbs'); th.replaceChildren(); photos = p.photos.slice();
    const pt = document.querySelector('.pv-side .ptitle'); if (pt) pt.hidden = !photos.length; th.hidden = !photos.length;
    photos.forEach((f, i) => { const b = document.createElement('button'); const im = new Image(); im.src = 'media/photos/' + f; im.alt = L(p.name); b.append(im); b.onclick = () => openLightbox(i); th.append(b); });
    $('film').innerHTML = icon.film + '<span>' + T('film') + '</span>';
  }
  let autoT = null;
  function openProduct(p, st = 0) {
    prod = p; stage = st; go('product'); setTheme(p.group === 'defence'); fillProduct(); crumb();
    if (eng) { eng.attach($('viewer')); rotating = true; eng.setAutoRotate(true); if (eng.state.explode) eng.toggleExplode(); if (eng.state.xray) eng.toggleXray(); }
    $('hint').style.opacity = 1; setStage(st); probeFilm(p); syncTools();
    clearTimeout(autoT); if ((D.autoStory || tour) && p.stages.length > 1 && st === 0) autoT = setTimeout(() => { if (screen === 'product' && prod === p && !story) startStory(); }, tour ? 900 : 1600);
  }
  function setStage(i, render = true) {
    stage = i; const s = prod.stages[i];
    $('sNum').textContent = `${T('stage')} ${i + 1} ${T('of')} ${prod.stages.length}`; $('sTitle').textContent = L(s.t); $('sDesc').textContent = L(s.d);
    document.querySelectorAll('.step').forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('done', j < i); if (j !== i || !story) b.querySelector('.bar').style.cssText = 'width:0'; });
    if (render && eng) { const src = eng.show(prod.id, i); $('badge').textContent = src === 'blender' ? T('blender') : T('builtin'); syncTools(); }
    else if (eng) $('badge').textContent = eng.state.source === 'blender' ? T('blender') : T('builtin');
  }
  function step(d) { const G = prod.group === 'defence' ? DEF : CIV; const i = (G.indexOf(prod) + d + G.length) % G.length; stopStory(); openProduct(G[i]); }
  $('prevP').onclick = () => step(-1); $('nextP').onclick = () => step(1);

  /* story mode */
  const dur = () => (D.storySeconds || 6) * 1000;
  function runStory() {
    if (!story) return; const k = (performance.now() - storyT0) / dur(); const bar = document.querySelectorAll('.step')[stage]?.querySelector('.bar');
    if (bar) bar.style.cssText = `width:${Math.min(100, k * 100)}%`;
    if (k >= 1) { if (stage < prod.stages.length - 1) { setStage(stage + 1); storyT0 = performance.now(); } else { stopStory(); if (tour) tourNext(1); return; } }
    story = requestAnimationFrame(runStory);
  }
  function startStory() { if (stage === prod.stages.length - 1) setStage(0); storyT0 = performance.now(); rotating = true; eng && eng.setAutoRotate(true); story = requestAnimationFrame(runStory); $('play').innerHTML = icon.pause; syncTools(); }
  function stopStory() { if (story) cancelAnimationFrame(story); story = null; $('play').innerHTML = icon.play; document.querySelectorAll('.step .bar').forEach(b => b.style.cssText = 'width:0'); }
  $('play').onclick = () => story ? stopStory() : startStory();

  /* film (optional Blender MP4) */
  function probeFilm(p) {
    $('film').hidden = true; const fv = VID.find(v => (v.products || []).includes(p.id)); if (fv) { $('film').hidden = false; $('film').onclick = () => playVideo(fv); $('film').querySelector('span') && ($('film').querySelector('span').textContent = L(fv.title)); return; }
    $('film').onclick = filmBlender; const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true;
    v.onloadedmetadata = () => { if (prod === p) $('film').hidden = false; v.removeAttribute('src'); v.load(); };
    v.src = 'media/video/' + p.id + '.mp4';
  }
  function filmBlender() { stopStory(); $('vTitle').textContent = L(prod.name); $('vDesc').textContent = T('film'); const v = $('vid'); v.src = 'media/video/' + prod.id + '.mp4'; $('cinema').classList.add('on'); v.play().catch(() => { }); eng && eng.setActive(false); }
  $('vidClose').onclick = () => { const v = $('vid'); v.pause(); v.removeAttribute('src'); v.load(); $('cinema').classList.remove('on'); eng && eng.setActive(screen !== 'home'); };

  /* presentation tour + clicker / keyboard */
  let tour = null, tourI = 0, tourPaused = false;
  const TP = () => (D.tour || []).map(id => P.find(p => p.id === id)).filter(Boolean);
  function tourHud() { const h = $('tourHud'); h.hidden = !tour; if (!tour) return; $('tourTxt').textContent = `${T('tour')} ${tourI + 1}/${tour.length} · ${L(tour[tourI].name)}`; $('tourPause').textContent = tourPaused ? '▶ ' + T('resume') : '❚❚ ' + T('paused'); }
  function startTour() { tour = TP(); tourI = 0; tourPaused = false; openProduct(tour[0], 0); tourHud(); }
  function endTour() { tour = null; tourHud(); }
  function tourNext(d) { if (!tour) return; tourI = (tourI + d + tour.length) % tour.length; openProduct(tour[tourI], 0); tourHud(); }
  $('tourBtn').onclick = () => startTour();
  $('tourStop').onclick = () => { endTour(); stopStory(); goHome(); };
  $('tourPause').onclick = () => { tourPaused = !tourPaused; if (tourPaused) stopStory(); else startStory(); tourHud(); };
  function stepKey(d) { if (screen !== 'product' || !prod) return; stopStory(); const n = prod.stages.length;
    if (d > 0 && stage < n - 1) return setStage(stage + 1); if (d < 0 && stage > 0) return setStage(stage - 1);
    if (tour) { tourNext(d); clearTimeout(autoT); return; } const G = prod.group === 'defence' ? DEF : prod.group ? [prod] : CIV; const i = (G.indexOf(prod) + d + G.length) % G.length; openProduct(G[i], d > 0 ? 0 : G[i].stages.length - 1); clearTimeout(autoT); }
  document.addEventListener('keydown', e => { if (e.target.closest && e.target.closest('input,textarea')) return;
    if (screen === 'intro' && ['ArrowRight', 'PageDown', ' ', 'Enter', 'Escape'].includes(e.key)) { stopIntro(); eng && eng.setLabels(true); goHome(); return; }
    if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); stepKey(1); } else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); stepKey(-1); }
    else if (e.key === ' ' && screen === 'product') { e.preventDefault(); story ? stopStory() : startStory(); } else if (e.key === 'Escape') { if (document.querySelector('.overlay.on')) closeOverlays(); else if (tour) { endTour(); goHome(); } else goBack(); }
    else if (e.key === 'f' || e.key === 'F') fs(); else if (e.key === 'Home') goHome(); });

  /* lightbox */
  function openLightbox(i) { lbI = i; showLb(); $('lightbox').classList.add('on'); }
  let lbCaption = null;
  function showLb() { $('lbImg').src = 'media/photos/' + photos[lbI]; $('lbCap').textContent = `${(screen === 'defence' || screen === 'stomana') && lbCaption ? lbCaption : L(prod.name)} · ${lbI + 1} / ${photos.length}`; $('lbPrev').hidden = $('lbNext').hidden = photos.length < 2; }
  $('lbPrev').onclick = e => { e.stopPropagation(); lbI = (lbI - 1 + photos.length) % photos.length; showLb(); };
  $('lbNext').onclick = e => { e.stopPropagation(); lbI = (lbI + 1) % photos.length; showLb(); };
  $('lbClose').onclick = () => $('lightbox').classList.remove('on');
  $('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') $('lightbox').classList.remove('on'); });
  let sx = null; $('lightbox').addEventListener('pointerdown', e => sx = e.clientX); $('lightbox').addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 60 && photos.length > 1) { lbI = (lbI + (e.clientX < sx ? 1 : -1) + photos.length) % photos.length; showLb(); } sx = null; });
  function closeOverlays() { $('lightbox').classList.remove('on'); if ($('cinema').classList.contains('on')) $('vidClose').onclick(); $('admin').classList.remove('on'); $('qrO').classList.remove('on'); }

  /* header buttons */
  document.querySelectorAll('.lang button').forEach(b => b.onclick = e => { e.stopPropagation(); lang = b.dataset.l; texts(); });
  $('homeBtn').onclick = () => goHome(); $('backBtn').onclick = () => goBack();
  const fs = () => { const d = document; if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { const el = d.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el)?.catch?.(() => { }); } };
  $('fsBtn').onclick = fs;

  /* admin: long-press the logo for 2.5 s */
  let lp = null; $('logo').addEventListener('pointerdown', () => { lp = setTimeout(openAdmin, 2500); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('logo').addEventListener(ev, () => clearTimeout(lp)));
  function openAdmin() {
    document.querySelectorAll('#qRow button').forEach(b => { b.classList.toggle('on', b.dataset.q === qPref); b.onclick = () => { store.set('quality', b.dataset.q); location.reload(); }; });
    $('aInfo').textContent = `Mode: ${lite ? 'Lite' : ultra ? 'Ultra' : 'High'} · cores ${navigator.hardwareConcurrency || '?'} · memory ${navigator.deviceMemory || '?'} GB · ${location.protocol.replace(':', '')} · ${eng ? 'WebGL OK' : 'WebGL unavailable'}`;
    $('admin').classList.add('on'); try { $('aQr').value = localStorage.getItem('sim.qr') || (D.qr && D.qr.url) || ''; } catch (e) { }
  }
  $('aReload').onclick = () => location.reload(); $('aFs').onclick = fs; $('aClose').onclick = () => $('admin').classList.remove('on');

  /* idle -> attract */
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { idleT = Date.now(); }, { passive: true }));
  setInterval(() => { if (screen !== 'attract' && screen !== 'intro' && !story && !$('cinema').classList.contains('on') && Date.now() - idleT > (D.idleSeconds || 75) * 1000) goAttract(); }, 1000);
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('gesturestart', e => e.preventDefault());

  /* toast */
  function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 2600); }
  if (!eng) setTimeout(() => toast('3D (WebGL) unavailable on this device - photos and texts still work.'), 800);

  /* PWA: offline cache when served over http(s) (GitHub Pages / iPad). file:// kiosk mode needs none. */
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { });

  /* deep links: ?p=REBAR&s=2  |  ?screen=home */
  texts(); applyAppearance();
  const dp = P.find(p => p.id === qs.get('p'));
  if (dp) openProduct(dp, Math.max(0, Math.min(3, +qs.get('s') || 0)));
  else if (qs.get('screen') === 'home') { goAttract(true); goHome(); }
  else if (qs.get('screen') === 'defence') { goAttract(true); goDefence(+qs.get('tab') || 0); }
  else if (qs.get('screen') === 'stomana') { goAttract(true); goStomana(+qs.get('tab') || 0); }
  else if (qs.get('hub')) { goAttract(true); goHub(qs.get('hub'), +qs.get('tab') || 0); }
  else if (qs.get('screen') === 'about') { goAttract(true); goAbout(+qs.get('tab') || 0); }
  else if (qs.get('intro') === '0' || !D.introOnStart) goAttract(true);
  else playIntro();
  window.SIM = { openProduct: (id, s) => openProduct(P.find(p => p.id === id), s || 0), goHome, goAttract, goDefence, goStomana, goAbout, goHub, goBack, playIntro, startTour, setAppearance: a => { appearance = a; applyAppearance(); }, setStage: i => setStage(i), engine: eng, get state() { return { screen, lang, id: prod?.id, stage }; } };
})();
