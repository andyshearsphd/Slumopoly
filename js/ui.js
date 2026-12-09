// Slumopoly UI: board rendering, animation, host, panels and input.
'use strict';

const UI = (() => {
  const $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const money = v => (v < 0 ? '-$' : '$') + Math.abs(Math.round(v)).toLocaleString();

  let B = 360, u = B / 13;
  const tileEls = [], tokEls = {}, chipEls = {};
  const shownCash = {};
  let cam = { tx: 0, ty: 0, z: 1 };
  let skipSay = null;

  const AUTO = new URLSearchParams(location.search).has('auto');
  const speedF = () => (AUTO ? 0.004 : S ? ({ normal: 1, fast: 0.5, turbo: 0.2 }[S.speed] || 1) : 1);
  const sf = min => (AUTO ? 0.004 : Math.max(speedF(), min));
  const wait = ms => new Promise(r => setTimeout(r, ms * speedF()));
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // ---------- geometry (in board units, 13 x 13) ----------
  function geom(i) {
    if (i === 0) return { x: 12, y: 12, w: 2, h: 2, r: 0, c: true };
    if (i === 10) return { x: 1, y: 12, w: 2, h: 2, r: 0, c: true };
    if (i === 20) return { x: 1, y: 1, w: 2, h: 2, r: 0, c: true };
    if (i === 30) return { x: 12, y: 1, w: 2, h: 2, r: 0, c: true };
    if (i < 10) return { x: 11.5 - i, y: 12, w: 1, h: 2, r: 0 };
    if (i < 20) return { x: 1, y: 11.5 - (i - 10), w: 1, h: 2, r: 90 };
    if (i < 30) return { x: 1.5 + (i - 20), y: 1, w: 1, h: 2, r: 180 };
    return { x: 12, y: 1.5 + (i - 30), w: 1, h: 2, r: 270 };
  }
  const OUT = { 0: [0, 1], 90: [-1, 0], 180: [0, -1], 270: [1, 0] };
  function anchor(i, jailed) {
    if (i === 10) return jailed ? [1.4, 11.6] : [0.42, 12.58];
    const g = geom(i);
    if (g.c) return [g.x, g.y];
    const o = OUT[g.r];
    return [g.x + o[0] * 0.32, g.y + o[1] * 0.32];
  }
  const pct = v => (v / 13 * 100) + '%';

  // ---------- build the board ----------
  function tileHTML(sp) {
    const i = sp.i;
    switch (sp.type) {
      case 'street':
        return `<div class="bar" style="background:${GROUPS[sp.group].color}"><div class="bld"></div></div><div class="nm">${sp.short}</div><div class="mini-art">${ART.mini[(STREET_INFO[i] || {}).art] || ''}</div><div class="pr">$${sp.price}</div>`;
      case 'park':
        return `<div class="nm sm">${sp.short}</div><div class="ic">${ART.icon.park}</div><div class="pr">$${sp.price}</div>`;
      case 'amenity':
        return `<div class="nm sm">${sp.short}</div><div class="ic">${i === 12 ? ART.icon.bsu : ART.icon.minnetrista}</div><div class="pr">$${sp.price}</div>`;
      case 'card':
        return `<div class="nm sm">${sp.short}</div><div class="ic big">${sp.deck === 'bb' ? ART.icon.card_bb : ART.icon.card_so}</div>`;
      case 'tax':
        return `<div class="nm sm">${sp.short}</div><div class="ic">${sp.amount === 200 ? ART.icon.sewer : ART.icon.payday}</div><div class="pr">Pay $${sp.amount}</div>`;
      case 'go':
        return `<div class="corner go"><div class="cs">COLLECT $200 AS YOU PASS</div><div class="gotxt">GO</div><div class="arrow">&#x2190;</div></div>`;
      case 'jail':
        return `<div class="corner jailc"><div class="cell"><div class="bars"></div><div class="jt">JAIL</div></div><div class="jv1">JUST</div><div class="jv2">VISITING</div></div>`;
      case 'free':
        return `<div class="corner freec"><div class="cs">FREE</div><div class="ic">${ART.icon.free}</div><div class="cs">PARKING</div><div class="potamt"></div></div>`;
      case 'gotojail':
        return `<div class="corner gtj"><div class="cs">GO TO</div><div class="ic">${ART.icon.cop}</div><div class="cs">JAIL</div></div>`;
    }
    return '';
  }

  function buildBoard() {
    const tiles = $('#tiles');
    tiles.innerHTML = '';
    SPACES.forEach(sp => {
      const g = geom(sp.i);
      const flip = sp.i > 20 && sp.i < 30;
      const t = el('div', `tile t-${sp.type}${g.c ? ' corner-tile' : ''}${flip ? ' flip' : ''}`);
      t.dataset.i = sp.i;
      t.style.left = pct(g.x); t.style.top = pct(g.y);
      t.style.width = `calc(var(--u) * ${g.w})`; t.style.height = `calc(var(--u) * ${g.h})`;
      t.style.transform = `translate(-50%,-50%) rotate(${flip ? 0 : g.r}deg)`;
      t.innerHTML = `<div class="inner">${tileHTML(sp)}</div><div class="own"></div><div class="mstamp">MORTGAGED</div><div class="hz"></div>`;
      t.addEventListener('click', () => {
        if (sp.price) showDeed(sp.i);
        else if (sp.type === 'card') toast(`${sp.name}: draw a card.`);
        else if (sp.type === 'free') toast(`Land here to win the pot: $${(S && S.pot) || 0}`);
        else if (sp.type === 'tax') toast(`${sp.name}: pay $${sp.amount} into the Free Parking pot.`);
      });
      tiles.appendChild(t);
      tileEls[sp.i] = t;
    });
    $('#center').innerHTML = `<div class="go-hud"></div>
      <div class="logo-wrap"><div class="logo">SLUMOPOLY</div><div class="tag">RENT IS DUE</div></div>
      <div class="potpill"><span>FREE PARKING POT</span><b>$0</b></div>
      <div class="deck deck-bb"><div class="deck-card"></div><div class="deck-card"></div><div class="deck-face">${ART.icon.card_bb}<span>BLESSING BOX</span></div></div>
      <div class="deck deck-so"><div class="deck-card"></div><div class="deck-card"></div><div class="deck-face">${ART.icon.card_so}<span>SCRATCH-OFF</span></div></div>`;
    $('#dice').innerHTML = dieHTML('d1') + dieHTML('d2') + '<div id="diceTotal"></div>';
  }

  function dieHTML(id) {
    const pip = n => {
      const map = { 1: [5], 2: [3, 7], 3: [3, 5, 7], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] }[n];
      let h = '';
      for (let k = 1; k <= 9; k++) h += `<i class="${map.includes(k) ? 'on' : ''}"></i>`;
      return h;
    };
    return `<div class="die" id="${id}"><div class="cube">
      <div class="face f1">${pip(1)}</div><div class="face f2">${pip(2)}</div><div class="face f3">${pip(3)}</div>
      <div class="face f4">${pip(4)}</div><div class="face f5">${pip(5)}</div><div class="face f6">${pip(6)}</div></div></div>`;
  }

  // Shrink an element's font until its text fits its width (never below min px).
  function fitEl(e, min = 7) {
    if (!e) return;
    e.style.fontSize = '';
    const cw = e.clientWidth;
    if (!cw) return;
    let fs = parseFloat(getComputedStyle(e).fontSize);
    const scale = e.getBoundingClientRect().width / cw || 1;
    const textW = () => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width / scale; };
    for (let k = 0; k < 12 && textW() > cw - 1 && fs > min; k++) {
      fs = Math.max(min, fs * Math.max(0.6, (cw - 2) / textW()) - 0.2);
      e.style.fontSize = fs + 'px';
    }
  }
  function fitChips() {
    document.querySelectorAll('.chip-name, .chip-cash').forEach(e => fitEl(e));
  }

  function fitText() {
    document.querySelectorAll('.tile .nm').forEach(n => {
      n.style.fontSize = '';
      const cw = n.clientWidth;
      if (n.scrollWidth > cw + 0.5) {
        const fs = parseFloat(getComputedStyle(n).fontSize);
        n.style.fontSize = (fs * cw / n.scrollWidth) + 'px';
      }
    });
  }

  let lastVH = 0;
  const viewH = () => Math.round(window.visualViewport ? Math.max(window.visualViewport.height, window.innerHeight) : window.innerHeight);
  function watchViewport() {
    const check = () => { if (Math.abs(viewH() - lastVH) > 1) { layout(); fitTitle(); } };
    if (window.visualViewport) visualViewport.addEventListener('resize', check);
    document.addEventListener('visibilitychange', check);
    setInterval(check, 700);
  }
  // The hippo takes whatever height is left beside the log and bubble, rechecked whenever that space changes
  // (for example when the taller button row replaces the 'is playing' bar).
  function watchHippo() {
    const row = $('#hostRow'), hh = $('#hostHippo');
    if (!row || !hh) return;
    const fit = () => {
      const cap = Math.min(240, (lastVH || innerHeight) * 0.27);
      const h = Math.max(48, Math.min(cap, row.clientHeight));
      if (Math.abs(parseFloat(hh.style.height || 0) - h) > 1) hh.style.height = h + 'px';
    };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(row);
    fit();
    return fit;
  }
  let fitHippo = () => {};

  function layout() {
    // The iPhone home-screen app's window can change height after launch without a reliable resize event,
    // so size everything to the real visible height, which watchViewport() keeps checking.
    const vh = viewH();
    lastVH = vh;
    document.documentElement.style.setProperty('--appH', vh + 'px');
    document.documentElement.style.setProperty('--stageH', vh + 'px');
    // When that window already stops short of the home bar, the usual home-bar padding is wasted space.
    const standalone = navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    const shortWin = standalone && vh < innerWidth * 3 && Math.max(screen.width, screen.height) - vh >= 30;
    document.documentElement.classList.toggle('shortwin', !!shortWin);
    const app = $('#app');
    const W = app.clientWidth, H = app.clientHeight;
    const topH = $('#top').offsetHeight;
    B = Math.floor(Math.min(W - 12, H - topH - 196));
    B = Math.max(B, 240);
    u = B / 13;
    document.documentElement.style.setProperty('--B', B + 'px');
    document.documentElement.style.setProperty('--u', u + 'px');
    fitText();
    fitChips();
    applyCam(false);
    requestAnimationFrame(() => fitHippo());
    const lb = $('#logBox');
    if (lb) { lb.style.visibility = ''; requestAnimationFrame(() => { lb.style.visibility = lb.clientHeight < 18 ? 'hidden' : ''; }); }
  }

  // ---------- players & tokens ----------
  function tokenHTML(p) {
    return `<div class="tok-shadow"></div><div class="tok-body"><div class="fig">${ART.figurine(p.token, p.id)}</div><div class="tok-mark">${ART.mark(p.id, 20)}</div></div>`;
  }

  function buildGoHud() {
    const c = $('#center');
    if (!c) return;
    const go = S && S.game === 'go';
    c.classList.toggle('go', !!go);
    if (!go) return;
    const ch = GO_CHAPTERS[S.ch];
    const hud = c.querySelector('.go-hud');
    const key = S.ch + ':' + S.lm.join(',');
    if (hud.dataset.k === key) return;
    hud.dataset.k = key;
    hud.innerHTML = `<div class="gh-title">CHAPTER ${S.ch + 1} &middot; ${ch.name.toUpperCase()}</div><div class="gh-row">${ch.landmarks.map((l, k) => `<div class="gh-lm">${ART.landmark(l.kind, S.lm[k])}<div class="pips">${[1, 2, 3].map(v => `<i class="${S.lm[k] >= v ? 'on' : ''}"></i>`).join('')}</div></div>`).join('')}</div>`;
    hud.onclick = () => { if (document.querySelector('#actions .build-btn')) openBuild(); };
  }

  function buildPlayers() {
    const top = $('#chips');
    top.innerHTML = '';
    top.classList.toggle('many', S.players.length >= 5);
    $('#tokens').innerHTML = '';
    S.players.forEach(p => {
      const c = el('div', 'chip');
      c.style.setProperty('--pc', p.color);
      c.innerHTML = `<div class="chip-tok"><div class="fig">${ART.figurine(p.token, p.id)}</div></div>
        <div class="chip-info"><div class="chip-name">${ART.mark(p.id, 10)}${p.cpu ? (p.short || p.name) : 'You'}</div><div class="chip-cash">$${p.cash}</div></div>
        <div class="chip-badges"></div>`;
      c.addEventListener('click', () => showHoldings(p.id));
      top.appendChild(c);
      chipEls[p.id] = c;
      shownCash[p.id] = p.cash;
      c.querySelector('.chip-cash').textContent = money(p.cash);
      const t = el('div', 'tok', tokenHTML(p));
      $('#tokens').appendChild(t);
      tokEls[p.id] = t;
      if (p.out || p.offboard) t.classList.add('gone');
    });
    layoutTokens(false);
    requestAnimationFrame(fitChips);
  }

  function placeToken(id, x, y, animate, ms) {
    const t = tokEls[id];
    t.style.transition = animate ? `left ${ms}ms ease-in-out, top ${ms}ms ease-in-out` : 'none';
    t.style.left = pct(x); t.style.top = pct(y);
    t.style.zIndex = Math.round(y * 10) + 10;
  }

  function layoutTokens(animate = true) {
    const groups = {};
    S.players.forEach(p => {
      if (p.out) return;
      const key = p.pos + (p.pos === 10 && p.jail ? 'j' : '');
      (groups[key] = groups[key] || []).push(p);
    });
    for (const key in groups) {
      const list = groups[key];
      const i = parseInt(key, 10), jailed = key.endsWith('j');
      const [ax, ay] = anchor(i, jailed);
      list.forEach((p, k) => {
        let ox = 0, oy = 0;
        if (list.length > 1) {
          const ang = (k / list.length) * Math.PI * 2 - Math.PI / 2;
          const r = list.length > 3 ? 0.42 : 0.36;
          ox = Math.cos(ang) * r; oy = Math.sin(ang) * r;
        }
        placeToken(p.id, ax + ox, ay + oy, animate, 300);
        tokEls[p.id].classList.toggle('crowd', list.length > 1);
      });
    }
  }

  function hop(id, h = 0.55) {
    const body = tokEls[id].querySelector('.tok-body');
    const sh = tokEls[id].querySelector('.tok-shadow');
    const d = 230 * speedF();
    body.animate([
      { transform: 'translateY(0) scale(1,1)' },
      { transform: `translateY(-${h * u}px) scale(1.05,.95)`, offset: 0.45 },
      { transform: 'translateY(0) scale(1.12,.86)', offset: 0.85 },
      { transform: 'translateY(0) scale(1,1)' },
    ], { duration: d, easing: 'ease-out' });
    sh.animate([{ transform: 'scale(1)', opacity: 0.5 }, { transform: 'scale(.6)', opacity: 0.25, offset: 0.45 }, { transform: 'scale(1)', opacity: 0.5 }], { duration: d });
  }

  async function moveToken(p, path) {
    const ms = (path.length > 12 ? 120 : 220) * speedF();
    const t = tokEls[p.id];
    t.classList.add('moving');
    for (const pos of path) {
      const [x, y] = anchor(pos, false);
      placeToken(p.id, x, y, true, ms);
      t.style.zIndex = 900;
      hop(p.id);
      focusOn(pos, 1.75, ms);
      SFX.step();
      await sleep(ms + 15);
    }
    t.classList.remove('moving');
    SFX.land();
    p.pos = path[path.length - 1];
    layoutTokens(true);
  }

  async function toJail(p) {
    const t = tokEls[p.id];
    focusOn(10, 1.6, 500 * speedF());
    const [x, y] = anchor(10, true);
    placeToken(p.id, x, y, true, 650 * speedF());
    t.querySelector('.tok-body').animate([
      { transform: 'translateY(0) rotate(0)' },
      { transform: `translateY(-${1.6 * u}px) rotate(360deg) scale(1.3)` , offset: 0.5 },
      { transform: 'translateY(0) rotate(720deg)' },
    ], { duration: 650 * speedF(), easing: 'ease-in-out' });
    await sleep(700 * speedF());
    layoutTokens(true);
    tileEls[10].classList.add('slam');
    setTimeout(() => tileEls[10].classList.remove('slam'), 500);
    await wait(300);
  }

  function removeToken(p) { tokEls[p.id].classList.add('gone'); layoutTokens(true); }

  // ---------- camera ----------
  function applyCam(animate, ms = 400) {
    const c = $('#cam');
    c.style.transition = animate ? `transform ${ms}ms ease-out` : 'none';
    c.style.transform = `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.z})`;
  }
  function focusOn(i, z = 1.75, ms = 450) {
    const [x, y] = geom(i).c ? [geom(i).x, geom(i).y] : anchor(i, false);
    cam.z = z;
    const px = x * u * z, py = y * u * z;
    cam.tx = Math.min(0, Math.max(B - B * z, B / 2 - px));
    cam.ty = Math.min(0, Math.max(B - B * z, B / 2 - py));
    applyCam(true, ms);
  }
  function camReset(ms = 450) { cam = { tx: 0, ty: 0, z: 1 }; applyCam(true, ms * speedF()); }

  // ---------- dice ----------
  const FACE = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  async function rollDice(a, b) {
    camReset(300);
    await sleep(120 * speedF());
    const dice = $('#dice');
    dice.classList.add('show');
    $('#diceTotal').classList.remove('show');
    SFX.dice();
    const dur = 950 * sf(0.45);
    [['#d1', a, -1], ['#d2', b, 1]].forEach(([sel, v, side]) => {
      const die = $(sel), cube = die.querySelector('.cube');
      const [fx, fy] = FACE[v];
      const sx = (side * 1.5 + (Math.random() - 0.5)) * u, sy = 3.2 * u;
      die.animate([
        { transform: `translate(${sx}px, ${sy}px) scale(.6)` },
        { transform: `translate(${sx * 0.4}px, ${-0.9 * u}px) scale(1.15)`, offset: 0.45 },
        { transform: 'translate(0, 0) scale(1)', offset: 0.75 },
        { transform: `translate(0, ${-0.25 * u}px) scale(1.02)`, offset: 0.87 },
        { transform: 'translate(0,0) scale(1)' },
      ], { duration: dur, easing: 'ease-out', fill: 'forwards' });
      cube.animate([
        { transform: `rotateX(${fx + 720 + side * 90}deg) rotateY(${fy + 540}deg) rotateZ(${side * 180}deg)` },
        { transform: `rotateX(${fx}deg) rotateY(${fy}deg) rotateZ(0deg)` },
      ], { duration: dur * 0.85, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
    });
    await sleep(dur + 60);
    const tot = $('#diceTotal');
    tot.textContent = a === b ? `${a + b} · DOUBLES!` : `${a + b}`;
    tot.classList.add('show');
    await wait(380);
  }

  // ---------- chips / refresh ----------
  function tweenCash(id) {
    const p = S.players[id];
    const chip = chipEls[id];
    if (!chip) return;
    const elc = chip.querySelector('.chip-cash');
    const from = shownCash[id], to = p.cash;
    if (from === to) { elc.textContent = money(to); fitEl(elc); return; }
    shownCash[id] = to;
    elc.textContent = money(Math.abs(to) > Math.abs(from) ? to : from);
    fitEl(elc);
    const fs = elc.style.fontSize;
    const t0 = performance.now(), d = 500;
    const step = now => {
      const k = Math.min(1, (now - t0) / d);
      const v = from + (to - from) * (1 - Math.pow(1 - k, 3));
      elc.textContent = money(v);
      elc.style.fontSize = fs;
      if (k < 1) requestAnimationFrame(step); else fitEl(elc);
    };
    requestAnimationFrame(step);
  }

  function refresh() {
    if (!S) return;
    potFx();
    S.players.forEach(p => {
      const c = chipEls[p.id];
      if (!c) return;
      tweenCash(p.id);
      c.classList.toggle('out', p.out);
      const b = [];
      if (p.jail) b.push('<span class="badge jail" title="In jail">&#x1F512;</span>');
      if (p.water) b.push('<span class="badge fx" title="Water shut off">&#x1F6B1;</span>');
      if (p.raise) b.push('<span class="badge fx" title="Rent raised">&#x1F4C8;</span>');
      if (p.skip) b.push('<span class="badge fx" title="Loses next turn">&#x1F4C4;</span>');
      const sets = monopolies(p.id).length;
      if (sets) b.push(`<span class="badge sets" title="Whole sets">&#x2605;${sets}</span>`);
      if (p.moves && p.moves.length) b.push(`<span class="badge moves" title="Slumlord move cards"><i class="bcard"></i>${p.moves.length}</span>`);
      if (p.gojf.length) b.push(`<span class="badge card" title="Get Out of Jail Free">&#x1F39F;${p.gojf.length > 1 ? p.gojf.length : ''}</span>`);
      const bx = c.querySelector('.chip-badges');
      // Show as many badges as fit; fold the rest into a +N badge.
      let shown = b.length;
      bx.innerHTML = b.join('');
      while (shown > 0 && bx.scrollWidth > bx.clientWidth + 1) {
        shown--;
        bx.innerHTML = b.slice(0, shown).join('') + `<span class="badge more">+${b.length - shown}</span>`;
      }
    });
    SPACES.forEach(sp => {
      const hz = tileEls[sp.i] && tileEls[sp.i].querySelector('.hz');
      if (!hz) return;
      const kind = (S.hazards || {})[sp.i] || '';
      if (hz.dataset.k !== kind) {
        hz.dataset.k = kind;
        hz.innerHTML = kind ? ART.hazard[kind] : '';
        if (kind) hz.animate([{ transform: 'translate(-50%,-50%) scale(0) rotate(-30deg)' }, { transform: 'translate(-50%,-50%) scale(1.3)' }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: 450 });
      }
    });
    const rp = $('#roundPill');
    const ev = S.event ? ` <span class="evpill">${EVENTS[S.event.id].name}</span>` : '';
    if (rp) rp.innerHTML = S.game === 'go' ? `Chapter ${S.ch + 1}: ${GO_CHAPTERS[S.ch].name}${ev}` : `Round ${S.round}${S.mode === 'short' ? ' of 20' : ''}${ev}`;
    buildGoHud();
    OWNABLE.forEach(i => {
      const o = S.own[i], t = tileEls[i];
      const ownEl = t.querySelector('.own');
      if (o.owner >= 0) {
        ownEl.style.background = S.players[o.owner].color; t.classList.add('owned');
        if (ownEl.dataset.o !== String(o.owner)) { ownEl.dataset.o = o.owner; ownEl.innerHTML = ART.markWhite(o.owner); }
      } else { ownEl.style.background = 'transparent'; t.classList.remove('owned'); ownEl.dataset.o = ''; ownEl.innerHTML = ''; }
      t.classList.toggle('mort', o.m);
      const bld = t.querySelector('.bld');
      if (bld) {
        const key = String(o.h);
        if (bld.dataset.h !== key) {
          bld.dataset.h = key;
          bld.innerHTML = o.h === 5 ? `<span class="b apt">${ART.apt}</span>` : Array(o.h).fill(`<span class="b">${ART.house}</span>`).join('');
          bld.querySelectorAll('.b').forEach(x => x.animate([{ transform: 'scale(0) translateY(-10px)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 350 }));
        }
      }
    });
  }

  let shownPot = 0;
  function potFx() {
    const v = (S && S.pot) || 0;
    const pill = document.querySelector('.potpill'), amt = document.querySelector('.potamt');
    if (!pill) return;
    pill.querySelector('b').textContent = '$' + v.toLocaleString();
    pill.classList.toggle('empty', v === 0);
    if (amt) amt.textContent = v ? '$' + v.toLocaleString() : '';
    if (v !== shownPot) {
      pill.animate([{ transform: 'translateX(-50%) scale(1)' }, { transform: 'translateX(-50%) scale(1.18)' }, { transform: 'translateX(-50%) scale(1)' }], { duration: 400, easing: 'ease-out' });
      if (v > shownPot) flashSpace(20, '#ffd84a');
      shownPot = v;
    }
  }

  function setActive(p) {
    if (S.game === 'go' && p.offboard) return;
    logLine(`${ART.mark(p.id)}<b>${p.cpu ? p.name + "'s" : 'Your'} turn</b>`);
    Object.values(chipEls).forEach(c => c.classList.remove('active'));
    chipEls[p.id].classList.add('active');
    Object.entries(tokEls).forEach(([id, t]) => t.classList.toggle('active', +id === p.id));
    if (p.cpu) setActions(cpuBar(p));
  }

  function moneyFx(p, delta) {
    const c = chipEls[p.id];
    if (!c) return;
    const f = el('div', 'float ' + (delta > 0 ? 'plus' : 'minus'), (delta > 0 ? '+' : '-') + '$' + Math.abs(delta));
    c.appendChild(f);
    f.animate([{ transform: 'translate(-50%, 0) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-14px) scale(1.15)', opacity: 1, offset: 0.25 }, { transform: 'translate(-50%,-40px) scale(1)', opacity: 0 }],
      { duration: 1300, easing: 'ease-out' }).onfinish = () => f.remove();
    c.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 300 });
    if (delta > 0 && p.id === 0) coinBurst(c);
  }

  function coinBurst(target) {
    const r = target.getBoundingClientRect(), ar = $('#app').getBoundingClientRect();
    for (let k = 0; k < 6; k++) {
      const c = el('div', 'coin');
      c.style.left = (r.left - ar.left + r.width / 2) + 'px';
      c.style.top = (r.top - ar.top + r.height / 2) + 'px';
      $('#fx').appendChild(c);
      const dx = (Math.random() - 0.5) * 80, dy = -30 - Math.random() * 40;
      c.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1) rotateY(360deg)`, opacity: 1, offset: 0.5 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 50}px)) scale(.8) rotateY(720deg)`, opacity: 0 }],
        { duration: 800 + k * 60, easing: 'ease-out' }).onfinish = () => c.remove();
    }
  }

  function flashSpace(i, color) {
    const t = tileEls[i];
    if (!t) return;
    t.style.setProperty('--flash', color);
    t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
  }

  // ---------- host speech ----------
  function logLine(text, held) {
    const lg = $('#log');
    if (!lg) return;
    const row = el('div', 'lrow', text);
    // A held row is what the hippo is saying right now. It stays hidden while it's in his bubble,
    // and shows up in the log (in its proper place) once he moves on to his next line.
    if (held) row.classList.add('held');
    lg.appendChild(row);
    while (lg.children.length > 8) lg.firstChild.remove();
    if (!held) row.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 250 });
  }
  function releaseHeld() {
    document.querySelectorAll('#log .lrow.held').forEach(r => {
      r.classList.remove('held');
      r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    });
  }
  const NOLOG = /^(You're up|Your roll|Shake|Roll it|Let's see what|Home sweet|Your own|Just visiting|.*'s turn\.|.* is rolling\.)/;

  async function say(text, opt = {}) {
    const bt = $('#bubbleText'), hip = $('#hostHippo');
    // The hippo's lines live only in his bubble. The log is just turns, rival trash talk and rival notes.
    const bubble = $('#bubble');
    bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
    let skip = false;
    skipSay = () => { skip = true; };
    hip.classList.add('talking');
    const cps = 55 / Math.max(speedF(), 0.35);
    if (AUTO) { bt.textContent = text; hip.classList.remove('talking'); skipSay = null; await sleep(1); return; }
    bt.textContent = '';
    for (let k = 0; k <= text.length; k++) {
      if (skip) { bt.textContent = text; break; }
      bt.textContent = text.slice(0, k);
      if (k % 3 === 0) SFX.blip();
      await sleep(1000 / cps);
    }
    hip.classList.remove('talking');
    if (opt.react !== false) hippoReact();
    const hold = opt.hold != null ? opt.hold : (opt.quick ? 380 : 850);
    const t0 = performance.now();
    while (!skip && performance.now() - t0 < hold * speedF()) await sleep(30);
    skipSay = null;
  }
  function sayNow(text) { $('#bubbleText').textContent = text; }
  function hippoReact() {
    const h = $('#hostHippo');
    h.animate([{ transform: 'translateY(0) scale(1,1)' }, { transform: 'translateY(-6px) scale(.97,1.03)' }, { transform: 'translateY(0) scale(1,1)' }], { duration: 260, easing: 'ease-out' });
  }

  // ---------- action bar ----------
  function setActions(nodes) {
    const a = $('#actions');
    a.innerHTML = '';
    nodes.forEach(n => a.appendChild(n));
  }
  function btn(label, cls, fn, disabled) {
    const b = el('button', 'btn ' + (cls || ''), label);
    if (disabled) b.disabled = true;
    b.addEventListener('click', e => { e.stopPropagation(); SFX.init(); SFX.click(); fn(); });
    return b;
  }
  function cpuBar(p) {
    const w = el('div', 'cpu-bar', `${ART.mark(p.id)}<span>${p.name} is playing</span>`);
    const sp = btn(speedLabel(), 'small ghost', () => { cycleSpeed(); sp.innerHTML = speedLabel(); });
    w.appendChild(sp);
    return [w];
  }
  const speedLabel = () => ({ normal: '&#9654; Normal', fast: '&#9654;&#9654; Fast', turbo: '&#9654;&#9654;&#9654; Turbo' }[S.speed]);
  function cycleSpeed() { S.speed = { normal: 'fast', fast: 'turbo', turbo: 'normal' }[S.speed]; saveGame(); }

  function movesBtn(p, draw) {
    const n = p.moves.filter(m => m !== 'bribe').length;
    return btn(`<span class="ico">&#x1F0CF;</span>Moves${p.moves.length ? ' (' + p.moves.length + ')' : ''}`, 'side moves-btn' + (n ? ' has' : ''), () => openHand(p, draw));
  }
  function humanPreRoll(p) {
    camReset();
    return new Promise(res => {
      const draw = () => setActions([
        btn('<span class="ico">&#x1F3E0;</span>Property', 'side', () => openManage(draw)),
        movesBtn(p, draw),
        btn('<span class="dice-ico"></span>ROLL', 'primary roll', () => { setActions([]); res(); }),
        btn('<span class="ico">&#x1F91D;</span>Trade', 'side', () => openTrade(draw)),
      ]);
      draw();
    });
  }
  function humanEndTurn(p) {
    return new Promise(res => {
      sayNow(S.dbl ? 'Your turn is over.' : 'Build, trade, or end your turn.');
      const draw = () => setActions([
        btn('<span class="ico">&#x1F3E0;</span>Property', 'side', () => openManage(draw)),
        movesBtn(p, draw),
        btn('END TURN', 'primary end', () => { setActions([]); camReset(); res(); }),
        btn('<span class="ico">&#x1F91D;</span>Trade', 'side', () => openTrade(draw)),
      ]);
      draw();
    });
  }
  function humanJailChoice(p) {
    return new Promise(res => {
      focusOn(10, 1.5);
      if (AUTO) { res('roll'); return; }
      sayNow(`You're in jail (try ${p.jailTurns} of 3). Pay $${mx(50)}, use a card, or roll for doubles.`);
      setActions([
        btn(`Pay $${mx(50)}`, 'side', () => { setActions([]); res('pay'); }),
        btn('ROLL FOR DOUBLES', 'primary', () => { setActions([]); res('roll'); }),
        btn(`Use Card${p.gojf.length ? ' (' + p.gojf.length + ')' : ''}`, 'side', () => { setActions([]); res('card'); }, !p.gojf.length),
      ]);
    });
  }

  // ---------- modals ----------
  function openModal(node, opts = {}) {
    const ov = el('div', 'overlay' + (opts.sheet ? ' sheet-ov' : ''));
    ov.appendChild(node);
    $('#modals').appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('in'));
    if (opts.dismiss) ov.addEventListener('click', e => { if (e.target === ov) close(); });
    function close() { ov.classList.remove('in'); ov.classList.add('outx'); setTimeout(() => ov.remove(), 220); if (opts.onClose) opts.onClose(); }
    return close;
  }

  function deedNode(i) {
    const sp = SPACES[i], o = S.own[i];
    const color = sp.type === 'street' ? GROUPS[sp.group].color : (sp.type === 'park' ? '#2c9a48' : '#6a3fc4');
    const ownerTxt = o.owner >= 0 ? `<div class="deed-owner">${ART.mark(o.owner, 14)}Owned by ${S.players[o.owner].cpu ? S.players[o.owner].name : 'you'}${o.m ? ' (mortgaged)' : ''}</div>` : `<div class="deed-owner">For sale</div>`;
    let rows = '';
    if (sp.type === 'street') {
      const r = sp.rents;
      const cur = o.owner >= 0 && !o.m ? (o.h ? o.h : (ownsGroup(o.owner, sp.group) ? 'm' : 0)) : -1;
      const row = (k, label, v) => `<tr class="${cur === k ? 'cur' : ''}"><td>${label}</td><td>$${v}</td></tr>`;
      rows = row(0, 'Rent', r[0]) + row('m', 'Whole group owned', r[0] * 2) + row(1, 'With 1 rental', r[1]) + row(2, 'With 2 rentals', r[2]) +
        row(3, 'With 3 rentals', r[3]) + row(4, 'With 4 rentals', r[4]) + row(5, 'With apartment building', r[5]);
      rows += `<tr class="sub"><td>Rentals cost</td><td>$${GROUPS[sp.group].house} each</td></tr><tr class="sub"><td>Apartment building</td><td>$${GROUPS[sp.group].house} + 4 rentals</td></tr>`;
    } else if (sp.type === 'park') {
      rows = [1, 2, 3, 4].map(k => `<tr><td>Own ${k} park${k > 1 ? 's' : ''}</td><td>$${25 * Math.pow(2, k - 1)}</td></tr>`).join('');
    } else {
      rows = `<tr><td>Own 1 amenity</td><td>4 &times; dice</td></tr><tr><td>Own both</td><td>10 &times; dice</td></tr>`;
    }
    rows += `<tr class="sub"><td>Mortgage value</td><td>$${sp.price / 2}</td></tr>`;
    const icon = sp.type === 'park' ? ART.icon.park : sp.type === 'amenity' ? (i === 12 ? ART.icon.bsu : ART.icon.minnetrista) : '';
    const n = el('div', 'deed');
    const light = sp.type === 'street' && ['yellow', 'lblue'].includes(sp.group);
    const scene = sp.type === 'street' && STREET_INFO[i] ? `<div class="deed-scene">${ART.scene(STREET_INFO[i].art, sp.name)}<div class="deed-cap">${STREET_INFO[i].cap}</div></div>` : '';
    n.innerHTML = `${scene}<div class="deed-head${light ? ' light' : ''}" style="--gc:${color}">${icon ? `<div class="deed-ic">${icon}</div>` : ''}<div class="deed-kind">${sp.type === 'street' ? 'TITLE DEED' : sp.type === 'park' ? 'PARK' : 'CULTURAL AMENITY'}</div><div class="deed-name">${sp.name}</div></div>
      <table class="deed-rents">${rows}</table>${ownerTxt}<div class="deed-price">Price $${sp.price}</div><div class="deed-btns"></div>`;
    return n;
  }

  function showDeed(i) {
    if (S && S.game === 'go') { showGoDeed(i); return; }
    const n = deedNode(i);
    const close = openModal(n, { dismiss: true });
    n.querySelector('.deed-btns').appendChild(btn('Close', 'ghost', () => close()));
  }

  function askBuy(p, i) {
    const sp = SPACES[i];
    sayNow(line('buyAsk', { name: sp.name, price: sp.price }));
    return new Promise(res => {
      const n = deedNode(i);
      n.classList.add('pop-in');
      const close = openModal(n);
      const bx = n.querySelector('.deed-btns');
      bx.appendChild(btn('Pass', 'ghost', () => { close(); res(false); }));
      bx.appendChild(btn(`Buy for $${sp.price}`, 'primary', () => { close(); res(true); }, p.cash < sp.price));
      n.querySelector('.deed-price').innerHTML = `Price $${sp.price} &middot; You have ${money(p.cash)}`;
    });
  }

  async function showCard(deck, card, p) {
    const n = el('div', 'gcard ' + deck);
    n.innerHTML = `<div class="gcard-in"><div class="gcard-head">${deck === 'bb' ? ART.icon.card_bb : ART.icon.card_so}<span>${DECKS[deck].name.toUpperCase()}</span></div>
      <div class="gcard-text">${card.text}</div><div class="gcard-btns"></div></div>`;
    const close = openModal(n);
    const deckEl = document.querySelector(deck === 'bb' ? '.deck-bb' : '.deck-so');
    const dr = deckEl.getBoundingClientRect(), nr = n.getBoundingClientRect();
    const dx = dr.left + dr.width / 2 - (nr.left + nr.width / 2), dy = dr.top + dr.height / 2 - (nr.top + nr.height / 2);
    n.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(.18) rotateY(180deg)`, opacity: 0.6 },
      { transform: 'translate(0,0) scale(1.06) rotateY(20deg)', opacity: 1, offset: 0.7 },
      { transform: 'translate(0,0) scale(1) rotateY(0deg)', opacity: 1 },
    ], { duration: 650, easing: 'cubic-bezier(.2,.8,.3,1)' });
    sayNow(p.cpu ? `${p.name} drew a ${DECKS[deck].name} card.` : `${DECKS[deck].name}! Let's see...`);
    if (p.cpu || AUTO) { await sleep(2100 * sf(0.45)); close(); await sleep(150); return; }
    await new Promise(res => n.querySelector('.gcard-btns').appendChild(btn('OK', 'primary', () => { close(); res(); })));
    await sleep(120);
  }

  function offerTrade(cpu, gives, gets, cash) {
    return new Promise(res => {
      const n = el('div', 'panel offer');
      const giveTxt = [...gives.map(i => propPill(i)), cash ? `<span class="pill cash">$${cash}</span>` : ''].join('');
      n.innerHTML = `<div class="panel-title">${ART.mark(cpu.id, 16)}${cpu.name} wants a deal</div>
        <div class="offer-row"><div class="lbl">You get</div><div class="pills">${giveTxt}</div></div>
        <div class="offer-row"><div class="lbl">You give</div><div class="pills">${gets.map(i => propPill(i)).join('')}</div></div>
        <div class="offer-note">You have ${money(S.players[0].cash)}.</div><div class="deed-btns"></div>`;
      const close = openModal(n);
      const bx = n.querySelector('.deed-btns');
      bx.appendChild(btn('Decline', 'ghost', () => { close(); res(false); }));
      bx.appendChild(btn('Accept', 'primary', () => { close(); res(true); }));
    });
  }

  function propPill(i) {
    const sp = SPACES[i];
    const c = sp.type === 'street' ? GROUPS[sp.group].color : sp.type === 'park' ? '#2c9a48' : '#6a3fc4';
    return `<span class="pill" style="--gc:${c}">${sp.name}${S.own[i].m ? ' (M)' : ''}</span>`;
  }

  // Properties panel: manage (human) or view (any player). debt = {amt, resolve}
  function openManage(onClose, debt) {
    const n = el('div', 'panel manage');
    let close;
    const render = (msg) => {
      const p = S.players[0];
      const mine = ownedBy(0);
      let h = `<div class="panel-title">${debt ? `<span class="owe">You owe ${money(debt.amt)}</span>` : 'Your Properties'}<span class="cashtag">Cash ${money(p.cash)}</span></div>`;
      if (msg) h += `<div class="panel-msg">${msg}</div>`;
      if (debt) h += `<div class="panel-msg warn">Sell rentals or mortgage properties to raise cash.</div>`;
      if (!mine.length) h += `<div class="empty">You don't own anything yet. Land on a street and buy it!</div>`;
      const groups = {};
      mine.forEach(i => { const k = SPACES[i].group || SPACES[i].type; (groups[k] = groups[k] || []).push(i); });
      const order = [...Object.keys(GROUPS), 'park', 'amenity'];
      h += '<div class="plist">';
      order.forEach(k => {
        if (!groups[k]) return;
        const full = GROUPS[k] ? ownsGroup(0, k) : false;
        h += `<div class="pgroup">${GROUPS[k] ? `<div class="pg-head" style="--gc:${GROUPS[k].color}">${GROUPS[k].name}${full ? ' <b>WHOLE SET</b>' : ` <i>${groups[k].length}/${GROUPS[k].members.length}</i>`}</div>` : `<div class="pg-head" style="--gc:${k === 'park' ? '#2c9a48' : '#6a3fc4'}">${k === 'park' ? 'Parks' : 'Cultural Amenities'}</div>`}`;
        groups[k].forEach(i => {
          const sp = SPACES[i], o = S.own[i];
          const bl = o.h === 5 ? 'Apartment bldg' : o.h ? `${o.h} rental${o.h > 1 ? 's' : ''}` : '';
          const rentNow = o.m ? 'Mortgaged' : sp.type === 'amenity' ? (countType(0, AMENITIES) === 2 ? '10x dice' : '4x dice') : `Rent $${rentFor(i, 7)}`;
          h += `<div class="prow${o.m ? ' m' : ''}" data-i="${i}"><div class="pn">${sp.name}<small>${rentNow}${bl ? ' &middot; ' + bl : ''}</small></div><div class="pa">`;
          if (sp.type === 'street' && full) {
            h += `<button class="mini" data-a="sell" ${canSell(0, i) ? '' : 'disabled'}>&minus;</button>`;
            h += `<button class="mini build" data-a="build" ${canBuild(0, i) && !debt ? '' : 'disabled'}>+${o.h === 4 ? '&#x1F3E2;' : '&#x1F3E0;'} $${GROUPS[sp.group].house}</button>`;
          }
          h += o.m ? `<button class="mini" data-a="unmortgage" ${canUnmortgage(0, i) && !debt ? '' : 'disabled'}>Unmortgage $${unmortgageCost(i)}</button>`
            : `<button class="mini" data-a="mortgage" ${canMortgage(0, i) ? '' : 'disabled'}>Mortgage +$${sp.price / 2}</button>`;
          h += `</div></div>`;
        });
        h += '</div>';
      });
      h += '</div><div class="deed-btns"></div>';
      n.innerHTML = h;
      n.querySelectorAll('button.mini').forEach(b => b.addEventListener('click', () => {
        SFX.init();
        const i = +b.closest('.prow').dataset.i;
        const m = ACT[b.dataset.a](i);
        render(m);
      }));
      const bx = n.querySelector('.deed-btns');
      if (debt) {
        bx.appendChild(btn('Declare Bankruptcy', 'ghost danger', () => {
          if (liquidValue(0) >= debt.amt && !confirm('You could still raise enough cash. Declare bankruptcy anyway?')) return;
          close(); debt.resolve();
        }));
        bx.appendChild(btn(`Pay ${money(debt.amt)}`, 'primary', () => { close(); debt.resolve(); }, p.cash < debt.amt));
      } else {
        bx.appendChild(btn('Done', 'primary', () => close()));
      }
    };
    render();
    close = openModal(n, { sheet: true, dismiss: !debt, onClose: () => { if (onClose) onClose(); } });
  }

  function raiseFunds(p, amt) {
    return new Promise(res => {
      sayNow(`You owe ${money(amt)} but only have ${money(p.cash)}. Raise some cash!`);
      openManage(null, { amt, resolve: res });
    });
  }

  function showHoldings(pid) {
    if (!S) return;
    const p = S.players[pid];
    if (S.game === 'go' && p.cpu) { showGoRival(p); return; }
    if (pid === 0 && !S.over && $('#actions .roll, #actions .end')) { openManage(null); return; }
    const n = el('div', 'panel manage');
    const mine = ownedBy(pid);
    let h = `<div class="panel-title">${ART.mark(p.id)}${p.cpu ? p.name : 'You'}<span class="cashtag">Cash ${money(p.cash)}</span></div>`;
    h += `<div class="panel-msg">Net worth ${money(netWorth(pid))}${p.jail ? ' &middot; In jail' : ''}${p.gojf.length ? ' &middot; Get Out of Jail Free card' : ''}</div>`;
    if (!mine.length) h += '<div class="empty">No properties yet.</div>';
    h += '<div class="pills wrap">' + mine.map(i => propPill(i) .replace('</span>', `${S.own[i].h ? ' ' + (S.own[i].h === 5 ? '&#x1F3E2;' : '&#x1F3E0;'.repeat(S.own[i].h)) : ''}</span>`)).join('') + '</div><div class="deed-btns"></div>';
    n.innerHTML = h;
    const close = openModal(n, { sheet: true, dismiss: true });
    n.querySelector('.deed-btns').appendChild(btn('Close', 'primary', () => close()));
  }

  // GO: a rival's side of town, so you can see whether you're out-slumlording them.
  function showGoRival(p) {
    const g = p.g || { own: [], lm: [0, 0, 0] };
    const rank = S.players.filter(q => !q.out).sort((a, b) => b.cash - a.cash).findIndex(q => q.id === p.id) + 1;
    const ch = GO_CHAPTERS[S.ch];
    const n = el('div', 'panel manage');
    let h = `<div class="panel-title">${ART.mark(p.id)}${p.name}<span class="cashtag">Cash ${money(p.cash)}</span></div>`;
    h += `<div class="panel-msg">Number ${rank} of ${S.players.filter(q => !q.out).length} slumlords in town by cash. ${p.name} plays the same game you do on their own side of town.</div>`;
    h += `<div class="go-rival-lm">${ch.landmarks.map((l, k) => `<div class="gr-lm"><div class="gr-art">${ART.landmark(l.kind, g.lm[k])}</div><div class="gr-name">${l.name}</div><div class="gr-lv">${GO_LEVELS[g.lm[k]]}</div></div>`).join('')}</div>`;
    h += `<div class="panel-msg">${g.own.length} of ${OWNABLE.length} spots claimed${g.water > 0 ? ' &middot; Water shut off' : ''}</div>`;
    if (g.own.length) h += '<div class="pills wrap">' + g.own.slice().sort((a, b) => a - b).map(i => propPill(i)).join('') + '</div>';
    h += '<div class="deed-btns"></div>';
    n.innerHTML = h;
    const close = openModal(n, { sheet: true, dismiss: true });
    n.querySelector('.deed-btns').appendChild(btn('Close', 'primary', () => close()));
  }

  // Trade builder for the human.
  function openTrade(onClose) {
    const others = S.players.filter(q => q.cpu && !q.out);
    if (!others.length) return;
    let q = others[0], mySel = new Set(), theirSel = new Set(), giveCash = 0, getCash = 0;
    let holdDelay = null, holdTmr = null, holdTicks = 0;
    const stopHold = () => { clearTimeout(holdDelay); clearInterval(holdTmr); holdDelay = holdTmr = null; };
    ['pointerup', 'pointercancel', 'blur'].forEach(ev => window.addEventListener(ev, stopHold));
    const n = el('div', 'panel trade');
    let close;
    const render = (msg) => {
      const me = S.players[0];
      giveCash = Math.min(giveCash, me.cash); getCash = Math.min(getCash, q.cash);
      const mine = ownedBy(0).filter(tradable), theirs = ownedBy(q.id).filter(tradable);
      let h = `<div class="panel-title">Make a Deal</div><div class="tabs">${others.map(o => `<button class="tab${o.id === q.id ? ' on' : ''}" data-q="${o.id}">${ART.mark(o.id)}${o.name}</button>`).join('')}</div>`;
      if (msg) h += `<div class="panel-msg">${msg}</div>`;
      const pills = (list, sel, side) => list.length ? list.map(i => `<button class="pill sel${sel.has(i) ? ' on' : ''}" data-s="${side}" data-i="${i}" style="--gc:${SPACES[i].type === 'street' ? GROUPS[SPACES[i].group].color : SPACES[i].type === 'park' ? '#2c9a48' : '#6a3fc4'}">${SPACES[i].name}${S.own[i].m ? ' (M)' : ''}</button>`).join('') : '<div class="empty sm">Nothing tradable</div>';
      h += `<div class="tcol"><div class="lbl">You give</div><div class="pills wrap">${pills(mine, mySel, 'me')}</div>
        <div class="cashrow"><span>Cash</span><button class="mini" data-c="g-">&minus;</button><b class="cash-g">$${giveCash}</b><button class="mini" data-c="g+">+</button></div></div>`;
      h += `<div class="tcol"><div class="lbl">You get from ${q.name}</div><div class="pills wrap">${pills(theirs, theirSel, 'them')}</div>
        <div class="cashrow"><span>Cash</span><button class="mini" data-c="t-">&minus;</button><b class="cash-t">$${getCash}</b><button class="mini" data-c="t+">+</button></div></div>`;
      h += `<div class="offer-note">Properties in a group with rentals can't be traded.</div><div class="deed-btns"></div>`;
      n.innerHTML = h;
      n.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => { q = S.players[+b.dataset.q]; theirSel = new Set(); getCash = 0; render(); }));
      n.querySelectorAll('.pill.sel').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.i, set = b.dataset.s === 'me' ? mySel : theirSel;
        set.has(i) ? set.delete(i) : set.add(i); SFX.click(); render();
      }));
      // Cash steppers: update in place (no re-render), hold to repeat, speed up after a second.
      const bump = c => {
        const step = holdTicks > 8 ? 50 : 10;
        if (c === 'g+') giveCash = Math.min(me.cash, giveCash + step);
        if (c === 'g-') giveCash = Math.max(0, giveCash - step);
        if (c === 't+') getCash = Math.min(q.cash, getCash + step);
        if (c === 't-') getCash = Math.max(0, getCash - step);
        n.querySelector('.cash-g').textContent = '$' + giveCash;
        n.querySelector('.cash-t').textContent = '$' + getCash;
        const pb = n.querySelector('.propose');
        if (pb) pb.disabled = !mySel.size && !theirSel.size && !giveCash && !getCash;
        SFX.blip();
      };
      n.querySelectorAll('[data-c]').forEach(b => {
        b.addEventListener('pointerdown', ev => {
          ev.preventDefault();
          stopHold();
          holdTicks = 0;
          bump(b.dataset.c);
          holdDelay = setTimeout(() => { holdTmr = setInterval(() => { holdTicks++; bump(b.dataset.c); }, 90); }, 380);
        });
        b.addEventListener('contextmenu', ev => ev.preventDefault());
      });
      const bx = n.querySelector('.deed-btns');
      bx.appendChild(btn('Cancel', 'ghost', () => close()));
      const empty = !mySel.size && !theirSel.size && !giveCash && !getCash;
      bx.appendChild(btn('Propose', 'primary propose', async () => {
        const qGives = [...theirSel], qGets = [...mySel];
        const cashToQ = giveCash - getCash;
        const ok = AI.evaluate(q, S.players[0], qGives, qGets, cashToQ);
        if (ok) {
          executeTrade(S.players[0], q, qGets, qGives, cashToQ);
          close();
          await say(line('tradeYes', { who: q.name }));
          await AI.announceSets(S.players[0], q);
          sayNow('Build, trade, or keep going.');
        } else {
          SFX.pay();
          render(`${q.name} says no. Sweeten the deal?`);
          n.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 250 });
        }
      }, empty));
    };
    render();
    close = openModal(n, { sheet: true, dismiss: true, onClose: () => {
      stopHold();
      ['pointerup', 'pointercancel', 'blur'].forEach(ev => window.removeEventListener(ev, stopHold));
      if (onClose) onClose();
    } });
  }

  // ---------- slumlord move hand ----------
  function openHand(p, redraw) {
    const n = el('div', 'panel hand');
    let close;
    const render = () => {
      let h = `<div class="panel-title">Slumlord Moves<span class="cashtag">${p.moves.length}/5</span></div>`;
      if (!p.moves.length) h += `<div class="empty">No move cards yet. Own parks to get one per park every time you pass GO.</div>`;
      h += '<div class="mcards">' + p.moves.map((id, k) => `<button class="mcard${MOVES[id].passive ? ' passive' : ''}" data-k="${k}"><span class="mi">${ART.moveIcon[MOVES[id].icon]}</span><b>${MOVES[id].name}</b><small>${MOVES[id].desc}</small>${MOVES[id].passive ? '<em>Works automatically</em>' : ''}</button>`).join('') + '</div>';
      h += '<div class="deed-btns"></div>';
      n.innerHTML = h;
      n.querySelectorAll('.mcard:not(.passive)').forEach(b => b.addEventListener('click', () => {
        const k = +b.dataset.k, mv = MOVES[p.moves[k]];
        SFX.click();
        if (!mv.target) { close(); fire(k, null); return; }
        const rivals = active().filter(q => q.cpu);
        n.innerHTML = `<div class="panel-title">${mv.name}: pick a rival</div><div class="targets">${rivals.map(q => `<button class="target" data-q="${q.id}"><div class="tface">${ART.face[q.face] || ''}</div><b>${q.name}</b><small>${money(q.cash)}</small></button>`).join('')}</div><div class="deed-btns"></div>`;
        n.querySelectorAll('.target').forEach(t => t.addEventListener('click', () => { close(); fire(k, S.players[+t.dataset.q]); }));
        n.querySelector('.deed-btns').appendChild(btn('Back', 'ghost', () => render()));
      }));
      n.querySelector('.deed-btns').appendChild(btn('Close', 'primary', () => close()));
    };
    const fire = async (k, target) => {
      setActions([]);
      await playMove(p, k, target);
      refresh();
      if (redraw) redraw();
    };
    render();
    close = openModal(n, { sheet: true, dismiss: true });
  }

  async function moveCard(p, id, target) {
    if (AUTO) return;
    const mv = MOVES[id];
    const n = el('div', 'mplay');
    n.innerHTML = `<div class="mplay-in"><div class="mplay-head">SLUMLORD MOVE</div><div class="mi big">${ART.moveIcon[mv.icon]}</div><div class="mplay-name">${mv.name}</div>
      <div class="mplay-who">${p.cpu ? p.name : 'You'}${target ? ' &#x2192; ' + (target.cpu ? target.name : 'you') : ''}</div></div>`;
    const close = openModal(n);
    n.animate([{ transform: 'scale(.3) rotate(-25deg)', opacity: 0 }, { transform: 'scale(1.08) rotate(4deg)', opacity: 1, offset: 0.6 }, { transform: 'scale(1) rotate(0)', opacity: 1 }], { duration: 500, easing: 'ease-out' });
    await sleep(1500 * sf(0.5));
    close();
    await sleep(200);
  }

  // ---------- auctions ----------
  let auc = null;
  function auctionOpen(i, order) {
    if (AUTO) return;
    const sp = SPACES[i];
    const n = el('div', 'panel auction');
    n.innerHTML = `<div class="panel-title">&#x1F528; Auction</div>${STREET_INFO[i] ? `<div class="auc-scene">${ART.scene(STREET_INFO[i].art, sp.name)}</div>` : `<div class="auc-name">${sp.name}</div>`}
      <div class="auc-row"><div><div class="lbl">Price</div><b>$${sp.price}</b></div><div class="auc-bid"><div class="lbl">High bid</div><b class="bidv">No bids</b><small class="leadv"></small></div></div>
      <div class="auc-bidders">${order.map(q => `<span class="abid" data-q="${q.id}">${ART.mark(q.id)}${q.cpu ? q.short || q.name : 'You'}</span>`).join('')}</div>
      <div class="auc-log"></div><div class="deed-btns"></div>`;
    auc = { n, close: openModal(n) };
  }
  function auctionUpdate(bid, leader, msg, inn) {
    if (!auc) return;
    const n = auc.n;
    n.querySelector('.bidv').textContent = leader ? '$' + bid : 'No bids';
    n.querySelector('.leadv').textContent = leader ? (leader.cpu ? leader.name : 'You') : '';
    n.querySelector('.bidv').animate([{ transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 250 });
    n.querySelectorAll('.abid').forEach(a => { a.classList.toggle('outb', !inn.has(+a.dataset.q)); a.classList.toggle('lead', leader && +a.dataset.q === leader.id); });
    const lg = n.querySelector('.auc-log');
    lg.innerHTML = `<div>${msg}</div>` + lg.innerHTML;
  }
  function auctionAsk(q, bid, leader, min) {
    if (!auc) return Promise.resolve(null);
    const bx = auc.n.querySelector('.deed-btns');
    return new Promise(res => {
      const go = v => { bx.innerHTML = ''; res(v); };
      bx.innerHTML = '';
      bx.appendChild(btn('Drop out', 'ghost', () => go(null)));
      [10, 50, 100].forEach(step => {
        const v = bid + step;
        if (v >= min && v <= q.cash) bx.appendChild(btn(`$${v}`, step === 10 ? 'primary' : '', () => go(v)));
      });
    });
  }
  function auctionClose() { if (auc) { auc.close(); auc = null; } }

  // ---------- events ----------
  async function showEvent(id, text) {
    if (AUTO) return;
    const n = el('div', 'gcard event');
    n.innerHTML = `<div class="gcard-in"><div class="gcard-head">&#x1F4E2;<span>LOCAL EVENT</span></div><div class="ev-name">${EVENTS[id].name}</div><div class="gcard-text sm">${text}</div><div class="gcard-btns"></div></div>`;
    const close = openModal(n);
    n.animate([{ transform: 'translateY(-60px) scale(.7)', opacity: 0 }, { transform: 'translateY(6px) scale(1.04)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], { duration: 550, easing: 'ease-out' });
    sayNow(`Local event: ${EVENTS[id].name}!`);
    await new Promise(res => {
      const t = setTimeout(done, 4200 * sf(0.5));
      function done() { clearTimeout(t); close(); res(); }
      n.querySelector('.gcard-btns').appendChild(btn('OK', 'primary', done));
    });
    await sleep(150);
  }

  // ---------- scratch-off tickets ----------
  async function showScratch(card, p) {
    if (AUTO) return;
    const n = el('div', 'ticket');
    n.innerHTML = `<div class="ticket-in"><div class="ticket-head"><span>SCRATCH-OFF</span><small>STATE LOTTO</small></div>
      <div class="scratch"><div class="scratch-under">${card.text}</div><canvas></canvas></div>
      <div class="ticket-foot">${p.cpu ? p.name + ' is scratching...' : 'Scratch with your finger!'}</div><div class="gcard-btns"></div></div>`;
    const close = openModal(n);
    n.animate([{ transform: 'rotate(-20deg) scale(.4)', opacity: 0 }, { transform: 'rotate(3deg) scale(1.05)', opacity: 1, offset: 0.7 }, { transform: 'none' }], { duration: 550, easing: 'ease-out' });
    await sleep(60);
    const box = n.querySelector('.scratch'), cv = box.querySelector('canvas');
    const r = box.getBoundingClientRect();
    const dpr = devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, '#d9dde3'); g.addColorStop(0.5, '#f5f7fa'); g.addColorStop(1, '#aab2bd');
    ctx.fillStyle = g; ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = 'rgba(80,90,110,.55)';
    ctx.font = `900 ${Math.round(r.height * 0.2)}px Arial Black, Arial`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH HERE', r.width / 2, r.height / 2);
    for (let k = 0; k < 90; k++) { ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.5})`; ctx.fillRect(Math.random() * r.width, Math.random() * r.height, 2, 2); }
    ctx.globalCompositeOperation = 'destination-out';
    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      cv.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
      SFX.coin();
    };
    const scratchAt = (x, y) => {
      ctx.beginPath(); ctx.arc(x, y, Math.max(14, r.height * 0.16), 0, Math.PI * 2); ctx.fill();
      if (Math.random() < 0.3) SFX.blip();
    };
    const cleared = () => {
      const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let c = 0, t = 0;
      for (let k = 3; k < d.length; k += 64) { t++; if (d[k] === 0) c++; }
      return c / t;
    };
    let last = null;
    if (p.cpu) {
      for (let k = 0; k < 26; k++) {
        const x = (k % 2 ? 0.1 : 0.9) * r.width + (Math.random() - 0.5) * 20;
        const y = (k / 26) * r.height;
        scratchAt(x, y); scratchAt(r.width / 2, y); scratchAt((x + r.width / 2) / 2, y);
        await sleep(40 * sf(0.4));
      }
      reveal();
      await sleep(1700 * sf(0.45));
      close(); await sleep(150);
      return;
    }
    const pos = ev => { const b = cv.getBoundingClientRect(); return [ev.clientX - b.left, ev.clientY - b.top]; };
    let down = false, checks = 0;
    cv.addEventListener('pointerdown', ev => { down = true; last = pos(ev); scratchAt(...last); cv.setPointerCapture(ev.pointerId); });
    cv.addEventListener('pointermove', ev => {
      if (!down) return;
      const [x, y] = pos(ev);
      const [lx, ly] = last;
      const steps = Math.ceil(Math.hypot(x - lx, y - ly) / 6);
      for (let s = 1; s <= steps; s++) scratchAt(lx + (x - lx) * s / steps, ly + (y - ly) * s / steps);
      last = [x, y];
      if (++checks % 8 === 0 && cleared() > 0.45) reveal();
    });
    cv.addEventListener('pointerup', () => { down = false; if (cleared() > 0.45) reveal(); });
    await new Promise(res => {
      const bx = n.querySelector('.gcard-btns');
      bx.appendChild(btn('Reveal', 'ghost', () => reveal()));
      bx.appendChild(btn('OK', 'primary', () => { reveal(); close(); res(); }));
    });
    await sleep(120);
  }

  // ---------- hazards, postcards, taunts, moods ----------
  function hazardHit(i, kind) {
    const t = tileEls[i];
    if (!t) return;
    const hz = t.querySelector('.hz');
    if (hz) hz.animate([{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(1.6)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(0)', opacity: 0 }], { duration: 600 });
    $('#boardWrap').animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-4px,3px)' }, { transform: 'translate(4px,-2px)' }, { transform: 'translate(0,0)' }], { duration: 250 });
    SFX.land();
  }

  let pcTimer = null;
  function postcard(i) {
    if (AUTO || !STREET_INFO[i]) return;
    let pc = $('#postcard');
    if (!pc) { pc = el('div', ''); pc.id = 'postcard'; $('#boardWrap').appendChild(pc); }
    pc.innerHTML = `${ART.scene(STREET_INFO[i].art, SPACES[i].name)}<div class="pc-cap">${STREET_INFO[i].cap}</div>`;
    pc.classList.remove('show'); void pc.offsetWidth; pc.classList.add('show');
    clearTimeout(pcTimer);
    pcTimer = setTimeout(() => pc.classList.remove('show'), 2600 * sf(0.6));
  }

  let tauntT = null;
  function taunt(p, key) {
    if (AUTO || !p || !p.cpu || !TAUNTS[p.face]) return;
    const list = TAUNTS[p.face][key];
    if (!list) return;
    const text = list[rnd(list.length)];
    let t = $('#taunt');
    if (!t) { t = el('div', ''); t.id = 'taunt'; $('#app').appendChild(t); }
    t.innerHTML = `<div class="t-face">${ART.face[p.face]}</div><div class="t-bub"><b style="color:${p.color}">${p.name}</b><span>${text}</span></div>`;
    t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
    logLine(`<b>${p.short || p.name}:</b>&nbsp;"${text}"`);
    clearTimeout(tauntT);
    tauntT = setTimeout(() => t.classList.remove('show'), 2800);
  }

  let moodT = null;
  function mood(m) {
    if (AUTO) return;
    const h = $('#hostHippo');
    h.classList.remove('happy', 'shock', 'sad', 'laugh');
    void h.offsetWidth;
    h.classList.add(m);
    clearTimeout(moodT);
    moodT = setTimeout(() => h.classList.remove(m), 1900);
  }

  // ---------- GO mode screens ----------
  function goCanBuild() { return S.lm.some((v, k) => v < 3 && S.players[0].cash >= goCost(k)); }

  function goPreRoll(p) {
    camReset();
    return new Promise(res => {
      if (AUTO) { autoGoTurn(p).then(res); return; }
      const draw = () => setActions([
        btn('<span class="ico">&#x1F4B8;</span>Ruin', 'side build-btn' + (goCanBuild() ? ' has' : ''), () => openBuild(draw)),
        movesBtn(p, draw),
        btn('<span class="dice-ico"></span>ROLL', 'primary roll', () => { setActions([]); res(); }),
        btn('<span class="ico">&#x1F5FA;&#xFE0F;</span>Streets', 'side', () => openStreets(draw)),
      ]);
      draw();
      if (goCanBuild() && !p._nudged) { p._nudged = true; sayNow('You can afford to make something worse! Tap Ruin.'); }
    });
  }

  function openBuild(redraw) {
    const n = el('div', 'panel build');
    let close;
    const ch = GO_CHAPTERS[S.ch];
    const render = (flashK) => {
      const me = S.players[0];
      const total = S.lm.reduce((t, v) => t + v, 0);
      let h = `<div class="panel-title">Ruin ${ch.name}<span class="cashtag">Cash ${money(me.cash)}</span></div>
        <div class="gprog"><div style="width:${total / 9 * 100}%"></div><span>${total} of 9 enshittified</span></div>
        <div class="panel-msg">Squeezing ${money(goIncome())} every roll. Each step makes it worse and pays more.</div>`;
      h += ch.landmarks.map((l, k) => {
        const lv = S.lm[k], cost = goCost(k);
        return `<div class="lmcard${flashK === k ? ' upg' : ''}"><div class="lm-art">${ART.landmark(l.kind, lv)}</div><div class="lm-info">
          <b>${l.name}</b><div class="lm-lv">${GO_LEVELS[lv]} <span class="pips">${[1, 2, 3].map(v => `<i class="${lv >= v ? 'on' : ''}"></i>`).join('')}</span></div>
          <small>${l.caps[lv]}</small>
          <div class="lm-inc">${lv ? `Pays ${money(mx(GO_INCOME[lv]))} per roll` : 'Pays nothing yet'}${lv < 3 ? ` &rarr; ${money(mx(GO_INCOME[lv + 1]))}` : ''}</div>
          ${lv >= 3 ? '<div class="lm-done">&#x1F4A9; Peak squeeze</div>' : `<button class="btn primary small upg-btn" data-k="${k}" ${me.cash < cost ? 'disabled' : ''}>Enshittify $${cost.toLocaleString()}</button>`}
        </div></div>`;
      }).join('');
      h += '<div class="deed-btns"></div>';
      n.innerHTML = h;
      n.querySelectorAll('.upg-btn').forEach(b => b.addEventListener('click', () => {
        const k = +b.dataset.k;
        if (!goUpgrade(k)) return;
        SFX.build(); setTimeout(() => SFX.buy(), 150);
        mood('happy'); refresh();
        render(k);
        const card = n.querySelectorAll('.lmcard')[k];
        if (card) { puff(card.querySelector('.lm-art')); card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        if (S.lm[k] === 3) celebrate();
        saveGame();
        if (goDone()) setTimeout(() => close(), 900);
      }));
      n.querySelector('.deed-btns').appendChild(btn('Done', 'primary', () => close()));
    };
    render();
    close = openModal(n, { sheet: true, dismiss: true, onClose: async () => {
      if (goDone() && !S.over) {
        setActions([]);
        await goNextChapter();
      }
      if (redraw && !S.over) redraw();
    } });
  }

  function puff(target) {
    if (!target) return;
    for (let k = 0; k < 10; k++) {
      const d = el('div', 'dust');
      d.style.left = (20 + Math.random() * 60) + '%'; d.style.top = (55 + Math.random() * 30) + '%';
      target.appendChild(d);
      const dx = (Math.random() - 0.5) * 60, dy = -20 - Math.random() * 30;
      d.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 0.9 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.6)`, opacity: 0 }], { duration: 700 + k * 30, easing: 'ease-out' }).onfinish = () => d.remove();
    }
    target.animate([{ transform: 'scale(.9)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 400, easing: 'ease-out' });
  }

  function openStreets(redraw) {
    const n = el('div', 'panel streets');
    let h = `<div class="panel-title">Your Streets</div><div class="panel-msg">Land on a street once to claim it. After that it pays you every time. Own a whole color set for double pay.</div><div class="plist">`;
    const row = i => {
      const sp = SPACES[i], mine = S.own[i].owner === 0;
      const pay = sp.type === 'amenity' ? (countType(0, AMENITIES) === 2 ? '20x dice' : '8x dice') : '$' + goPayout(i, 7).toLocaleString();
      return `<div class="prow${mine ? '' : ' m'}"><div class="pn">${sp.name}<small>${mine ? 'Pays ' + pay : 'Not claimed yet'}</small></div><div class="pa">${mine ? '<span class="claimed">&#x2714;</span>' : ''}</div></div>`;
    };
    Object.keys(GROUPS).forEach(g => {
      const full = ownsGroup(0, g), c = GROUPS[g].members.filter(i => S.own[i].owner === 0).length;
      h += `<div class="pgroup"><div class="pg-head" style="--gc:${GROUPS[g].color}">${GROUPS[g].name}${full ? ' <b>WHOLE SET</b>' : ` <i>${c}/${GROUPS[g].members.length}</i>`}</div>${GROUPS[g].members.map(row).join('')}</div>`;
    });
    h += `<div class="pgroup"><div class="pg-head" style="--gc:#2c9a48">Parks</div>${PARKS.map(row).join('')}</div>`;
    h += `<div class="pgroup"><div class="pg-head" style="--gc:#6a3fc4">Cultural Amenities</div>${AMENITIES.map(row).join('')}</div></div><div class="deed-btns"></div>`;
    n.innerHTML = h;
    const close = openModal(n, { sheet: true, dismiss: true, onClose: () => { if (redraw) redraw(); } });
    n.querySelector('.deed-btns').appendChild(btn('Close', 'primary', () => close()));
  }

  function showGoDeed(i) {
    const sp = SPACES[i], mine = S.own[i].owner === 0;
    const n = el('div', 'deed');
    const scene = sp.type === 'street' && STREET_INFO[i] ? `<div class="deed-scene">${ART.scene(STREET_INFO[i].art, sp.name)}<div class="deed-cap">${STREET_INFO[i].cap}</div></div>` : '';
    const color = sp.type === 'street' ? GROUPS[sp.group].color : (sp.type === 'park' ? '#2c9a48' : '#6a3fc4');
    const light = sp.type === 'street' && ['yellow', 'lblue'].includes(sp.group);
    const pay = sp.type === 'amenity' ? `${countType(0, AMENITIES) === 2 ? 20 : 8} times the dice` : '$' + goPayout(i, 7).toLocaleString();
    n.innerHTML = `${scene}<div class="deed-head${light ? ' light' : ''}" style="--gc:${color}"><div class="deed-kind">${sp.type === 'street' ? GROUPS[sp.group].name.toUpperCase() + ' SET' : sp.type === 'park' ? 'PARK' : 'CULTURAL AMENITY'}</div><div class="deed-name">${sp.name}</div></div>
      <div class="go-deed">${mine ? `<p>&#x2714; You claimed it.</p><p>Pays <b>${pay}</b> every time you land here${sp.type === 'street' && !ownsGroup(0, sp.group) ? ', double with the whole set' : ''}.</p>` : `<p>Not claimed yet.</p><p>Land here to claim it. After that it pays you every time.</p>`}
      ${sp.type === 'park' ? '<p>Parks also hand you a slumlord move card.</p>' : ''}</div><div class="deed-btns"></div>`;
    const close = openModal(n, { dismiss: true });
    n.querySelector('.deed-btns').appendChild(btn('Close', 'primary', () => close()));
  }

  async function goChapterIntro(finished) {
    if (AUTO) return;
    SFX.win(); celebrate(true); mood('happy');
    const ch = GO_CHAPTERS[S.ch];
    const n = el('div', 'panel chapter');
    n.innerHTML = `<div class="ch-done">&#x1F4A9; ${finished} is fully enshittified! &#x1F4A9;</div><div class="ch-title">Chapter ${S.ch + 1}</div><div class="ch-name">${ch.name}</div>
      <div class="ch-row">${ch.landmarks.map(l => `<div class="ch-lm">${ART.landmark(l.kind, 0)}<span>${l.name}</span></div>`).join('')}</div>
      <div class="ch-note">Look how nice it all is. Let's fix that. The board resets, so claim your streets again. Everything pays more now, and costs more too.</div><div class="deed-btns"></div>`;
    sayNow(`${ch.name} looks way too nice. Let's ruin it!`);
    await new Promise(res => { const close = openModal(n); n.querySelector('.deed-btns').appendChild(btn("Let's go!", 'primary', () => { close(); res(); })); });
    buildPlayers(); layout();
  }

  async function goFinale() {
    if (AUTO) { autoGoFinished(); return; }
    SFX.win(); celebrate(true); mood('happy');
    const n = el('div', 'panel over');
    n.innerHTML = `<div class="over-hippo">${ART.hippo()}</div><div class="over-title">You enshittified the whole town!</div>
      <div class="over-sub">All 8 chapters ruined in ${S.rolls} rolls. Every fee, every shortcut, every dollar. Top slumlord in town. The town will never recover.</div><div class="deed-btns"></div>`;
    openModal(n);
    n.querySelector('.deed-btns').appendChild(btn('Play Again', 'primary', () => location.reload()));
    sayNow('Congratulations! The whole town is worse, and you are rich.');
  }

  function showGoHelp() {
    const n = el('div', 'panel help');
    n.innerHTML = `<div class="panel-title">How to Play GO</div><div class="help-body">
      <p><b>Roll as much as you like.</b> There's no losing in GO mode.</p>
      <p><b>Claim streets:</b> landing on a street, park or amenity the first time claims it. Every time you land there after that, it pays you. Claim a whole color set for a bonus and double pay.</p>
      <p><b>Ruin:</b> each chapter has three nice landmarks. Spend your cash to enshittify them: Under New Management, then Cutting Corners, then Fully Enshittified. Every level pays you more on every roll. Ruin all three to unlock the next chapter. There are 8 chapters.</p>
      <p><b>Rivals</b> play the same game on their own side of town. Every time you roll, they roll too: claiming streets, collecting rent and ruining their own copy of the landmarks. Tap a rival up top to see how badly they're ruining their side.</p>
      <p><b>They also come after you</b> with slumlord moves. Their Code Inspector forces repairs, undoing a level. Parks give you move cards to hit back, and a Bribe the Inspector card blocks their next attack.</p>
      <p><b>The Free Parking pot is shared.</b> Everyone's taxes, card bills, bail and fines go in, and the pot carries over between chapters. Whoever lands on Free Parking first, you or a rival, scoops it all.</p>
      <p><b>Watch out</b> for potholes, couches, taxes and jail.</p></div><div class="deed-btns"></div>`;
    const close = openModal(n, { sheet: true, dismiss: true });
    n.querySelector('.deed-btns').appendChild(btn('Got it', 'primary', () => close()));
  }

  // Test bot for GO mode (?auto=go): builds whenever it can and plays moves.
  async function autoGoTurn(p) {
    for (let k = 0; k < 20; k++) {
      const opts = S.lm.map((v, i) => ({ i, c: goCost(i) })).filter(o => o.c && p.cash >= o.c).sort((a, b) => a.c - b.c);
      if (!opts.length) break;
      goUpgrade(opts[0].i);
      if (goDone()) {
        window.__go.push({ ch: S.ch, rolls: S.rolls - (window.__goStart || 0) });
        window.__goStart = S.rolls;
        await goNextChapter();
        if (S.over) return;
      }
    }
    const playable = p.moves.map((id, k) => ({ id, k })).filter(m => m.id !== 'bribe');
    if (playable.length && Math.random() < 0.3) {
      const m = playable[0], rv = goRivals();
      await playMove(p, m.k, MOVES[m.id].target ? rv[rnd(rv.length)] : null);
    }
  }
  function autoGoFinished() {
    window.__goRuns = (window.__goRuns || 0) + 1;
    setTimeout(() => { window.__goStart = 0; newGoGame({ token: 'jar', rivals: 3 }); start(); }, 10);
  }

  // ---------- celebration ----------
  function celebrate(big) {
    const cv = $('#confetti');
    const ctx = cv.getContext('2d');
    const r = $('#app').getBoundingClientRect();
    cv.width = r.width * devicePixelRatio; cv.height = r.height * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    const cols = ['#ffd84a', '#9b5cf0', '#e8412f', '#21b35a', '#1f8fe8', '#ff8fb8'];
    const parts = Array.from({ length: big ? 220 : 110 }, () => ({
      x: r.width / 2 + (Math.random() - 0.5) * 60, y: r.height * 0.45,
      vx: (Math.random() - 0.5) * 9, vy: -6 - Math.random() * 8,
      s: 4 + Math.random() * 5, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: cols[rnd(cols.length)],
    }));
    const t0 = performance.now(), dur = big ? 3200 : 1800;
    const step = now => {
      const k = (now - t0) / dur;
      ctx.clearRect(0, 0, r.width, r.height);
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.vx *= 0.99; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = Math.max(0, 1 - k * k);
        ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      });
      if (k < 1) requestAnimationFrame(step); else ctx.clearRect(0, 0, r.width, r.height);
    };
    requestAnimationFrame(step);
  }

  function toast(text) {
    const t = el('div', 'toast', text);
    $('#fx').appendChild(t);
    t.animate([{ opacity: 0, transform: 'translate(-50%, 10px)' }, { opacity: 1, transform: 'translate(-50%,0)', offset: 0.15 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 2000 }).onfinish = () => t.remove();
  }

  // ---------- game over ----------
  function gameOver(res) {
    setActions([]);
    if (AUTO) {
      window.__results.push({ rounds: S.round, mode: S.mode, winner: res[0].p.name, players: S.players.length,
        worth: res.map(r => r.worth), houses: S.houses, hotels: S.hotels, sets: S.players.map(p => monopolies(p.id).length) });
      document.querySelectorAll('.overlay').forEach(o => o.remove());
      setTimeout(autoGame, 10);
      return;
    }
    const humanWon = res[0].p.id === 0;
    if (humanWon) { SFX.win(); celebrate(true); } else SFX.lose();
    const n = el('div', 'panel over');
    n.innerHTML = `<div class="over-hippo">${ART.hippo()}</div><div class="over-title">${humanWon ? 'You win!' : res[0].p.name + ' wins!'}</div>
      <div class="over-sub">${humanWon ? 'Top slumlord in town. The town is worse for it.' : 'Evicted. Now you know how it feels.'}</div>
      <div class="standings">${res.map((r, k) => `<div class="srow${r.p.id === 0 ? ' me' : ''}"><span class="rank">${k + 1}</span><div class="fig sm">${ART.figurine(r.p.token, r.p.id)}</div><span class="sn">${r.p.cpu ? r.p.name : 'You'}</span><span class="sw">${r.p.out ? 'Bankrupt' : money(r.worth)}</span></div>`).join('')}</div>
      <div class="deed-btns"></div>`;
    openModal(n);
    n.querySelector('.deed-btns').appendChild(btn('Play Again', 'primary', () => location.reload()));
    $('#bubbleText').textContent = humanWon ? 'Congratulations! The town is yours, and so is every dollar in it.' : 'Game over!';
  }

  // ---------- menu ----------
  function openMenu() {
    const n = el('div', 'panel menu');
    const render = () => {
      n.innerHTML = `<div class="panel-title">Menu</div><div class="menu-list"></div><div class="deed-btns"></div>`;
      const ml = n.querySelector('.menu-list');
      ml.appendChild(btn(`Sound: ${SFX.on ? 'On' : 'Off'}`, 'wide', () => { SFX.toggle(); render(); }));
      if (S) ml.appendChild(btn(`Rival speed: ${speedLabel()}`, 'wide', () => { cycleSpeed(); render(); }));
      ml.appendChild(btn('How to Play', 'wide', () => { close(); (S && S.game === 'go') ? showGoHelp() : showHelp(); }));
      if (document.fullscreenEnabled) ml.appendChild(btn('Full Screen', 'wide', () => { close(); goFull(); }));
      if (S) ml.appendChild(btn('Quit to Title', 'wide danger', () => { if (confirm('Quit to the title screen? Your game is saved at the start of the current turn.')) location.reload(); }));
      n.querySelector('.deed-btns').appendChild(btn('Close', 'primary', () => close()));
    };
    render();
    const close = openModal(n, { sheet: true, dismiss: true });
  }

  function showHelp() {
    const n = el('div', 'panel help');
    n.innerHTML = `<div class="panel-title">How to Play</div><div class="help-body">
      <p><b>Goal:</b> squeeze the town until every other slumlord goes broke. The tenants went broke a long time ago.</p>
      <p><b>Your turn:</b> tap ROLL. Land on an unowned street, park or amenity and you can buy it. Land on someone else's and you pay rent.</p>
      <p><b>Whole sets:</b> own every street in a color group to double its rent and put up <b>rentals</b> (houses). Four rentals become an <b>apartment building</b> (hotel). Build evenly across the group.</p>
      <p><b>Parks</b> charge more the more you own. <b>University Campus</b> and <b>Cultural Center</b> charge 4 times the dice, or 10 times if you own both.</p>
      <p><b>Blessing Box</b> and <b>Scratch-Off</b> cards can help or hurt. Doubles roll again, but three doubles sends you to jail.</p>
      <p><b>Low on cash?</b> Sell rentals back at half price or mortgage property from the Properties button. Make deals with the Trade button.</p>
      <p><b>Auctions:</b> if anyone passes on a property, everybody bids on it.</p>
      <p><b>Slumlord moves:</b> each park you own deals you a move card every time you pass GO. Play them from the Moves button to mess with your rivals.</p>
      <p><b>Hazards and events:</b> potholes and dumped couches cost you when you land on them, and a random local event shakes things up every other round.</p>
      <p><b>Free Parking pot:</b> taxes, card bills and jail bail go into a pot in the middle of the board. Land on Free Parking to win it all.</p>
      <p><b>Short game:</b> ends at the first bankruptcy or after 20 rounds. Richest net worth wins.</p>
      <p>Tap any space on the board to see its deed. Tap a player at the top to see what they own.</p></div><div class="deed-btns"></div>`;
    const close = openModal(n, { sheet: true, dismiss: true });
    n.querySelector('.deed-btns').appendChild(btn('Got it', 'primary', () => close()));
  }

  function goFull() {
    const d = document.documentElement;
    if (!document.fullscreenElement && d.requestFullscreen) d.requestFullscreen({ navigationUI: 'hide' }).then(() => {
      try { screen.orientation && screen.orientation.lock && screen.orientation.lock('portrait').catch(() => {}); } catch (e) {}
    }).catch(() => {});
  }

  // ---------- title ----------
  // Safety net: if the title page is taller than the visible screen, scale it down to fit.
  function fitTitle() {
    const t = $('#title'), inner = t && t.querySelector('.title-in');
    if (!inner || !t.classList.contains('show')) return;
    inner.style.transform = ''; inner.style.marginBottom = ''; inner.classList.remove('squeeze');
    const avail = t.clientHeight, need = inner.scrollHeight;
    if (need > avail + 1) {
      const s = avail / need;
      inner.classList.add('squeeze');
      inner.style.transform = `scale(${s})`;
      inner.style.marginBottom = `${-(need - avail)}px`;
    }
  }

  function showTitle() {
    let token = 'jar', cpus = 3, mode = 'classic', speed = 'normal', game = 'traditional';
    try { const pref = JSON.parse(localStorage.getItem('slumopoly_prefs') || '{}'); token = pref.token || token; cpus = pref.cpus || cpus; mode = pref.mode || mode; speed = pref.speed || speed; game = pref.game || game; } catch (e) {}
    const t = $('#title');
    const render = () => {
      const go = game === 'go';
      const saved = loadGame(go ? 'go' : 'traditional');
      t.innerHTML = `<div class="title-in">
        <div class="t-logo-wrap"><div class="t-hippo">${ART.hippo()}</div><div class="t-presents">PURPLE HIPPO ARCADE&#8217;S</div><div class="logo big">SLUMOPOLY</div><div class="tag">BUY LOW. NEGLECT HIGH.</div></div>
        <div class="seg modeseg">${[['traditional', 'Traditional'], ['go', 'GO']].map(([k, l]) => `<button data-game="${k}" class="${k === game ? 'on' : ''}">${l}</button>`).join('')}</div>
        <div class="t-mode-note">${go ? 'Claim streets, squeeze rent and ruin the town one neighborhood at a time. No losing.' : 'Classic rules against rival slumlords. Squeeze them all out of town.'}</div>
        ${saved ? `<button class="btn primary wide" id="contBtn">Continue ${go ? 'GO' : 'Game'} <small>${go ? 'Chapter ' + (saved.ch + 1) + ': ' + GO_CHAPTERS[saved.ch].name : 'Round ' + saved.round}</small></button>` : ''}
        <div class="t-sec"><div class="t-lbl">Pick your token</div><div class="tok-grid">${TOKENS.map(k => `<button class="tok-pick${k.id === token ? ' on' : ''}" data-t="${k.id}"><div class="fig">${ART.figurine(k.id, 0)}</div><span>${k.name}</span></button>`).join('')}</div></div>
        <div class="t-sec t-settings"><div class="t-row"><div class="t-lbl">Rivals</div><div class="seg">${[2, 3, 4].map(k => `<button data-cpus="${k}" class="${k === cpus ? 'on' : ''}">${k}</button>`).join('')}</div></div>
        ${go ? '' : `<div class="t-row"><div class="t-lbl">Game length</div><div class="seg">${[['classic', 'Classic'], ['short', 'Short']].map(([k, l]) => `<button data-mode="${k}" class="${k === mode ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        <div class="t-row"><div class="t-lbl">Rival speed</div><div class="seg">${[['normal', 'Normal'], ['fast', 'Fast'], ['turbo', 'Turbo']].map(([k, l]) => `<button data-speed="${k}" class="${k === speed ? 'on' : ''}">${l}</button>`).join('')}</div></div>`}</div>
        <button class="btn primary wide big" id="startBtn">${saved ? 'New Game' : 'Start Game'}</button>
        <div class="t-links"><button class="link" id="helpBtn">How to Play</button><button class="link" id="soundBtn">Sound: ${SFX.on ? 'On' : 'Off'}</button></div>
      </div>`;
      requestAnimationFrame(() => { t.querySelectorAll('.tok-pick span').forEach(s => fitEl(s, 7)); fitTitle(); });
      const pick = (sel, fn) => t.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => { fn(b); SFX.init(); SFX.click(); render(); }));
      pick('[data-t]', b => { token = b.dataset.t; });
      pick('[data-cpus]', b => { cpus = +b.dataset.cpus; });
      pick('[data-mode]', b => { mode = b.dataset.mode; });
      pick('[data-speed]', b => { speed = b.dataset.speed; });
      pick('[data-game]', b => { game = b.dataset.game; });
      $('#helpBtn').addEventListener('click', () => (go ? showGoHelp() : showHelp()));
      $('#soundBtn').addEventListener('click', () => { SFX.toggle(); render(); });
      $('#startBtn').addEventListener('click', () => {
        SFX.init(); SFX.buy();
        try { localStorage.setItem('slumopoly_prefs', JSON.stringify({ token, cpus, mode, speed, game })); } catch (e) {}
        clearSave(go ? 'go' : 'traditional');
        if (go) newGoGame({ token, rivals: cpus }); else newGame({ token, cpus, mode, speed, name: 'You' });
        start();
      });
      const cb = $('#contBtn');
      if (cb) cb.addEventListener('click', () => { SFX.init(); S = migrate(saved); start(); });
    };
    render();
    t.classList.add('show');
    requestAnimationFrame(() => { t.querySelectorAll('.tok-pick span').forEach(s => fitEl(s, 7)); fitTitle(); });
    [150, 500, 1200].forEach(ms => setTimeout(fitTitle, ms));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);
  }

  function start() {
    if (window.matchMedia('(pointer: coarse)').matches) goFull();
    const t = $('#title');
    t.classList.remove('show');
    t.classList.add('hide');
    buildBoard();
    buildPlayers();
    layout();
    refresh();
    setTimeout(() => { layout(); }, 60);
    runGame().catch(e => { console.error(e); sayNow('Oops, something broke: ' + e.message); });
  }

  function init() {
    document.body.insertAdjacentHTML('afterbegin', ART.defs);
    $('#hostHippo').innerHTML = ART.hippo();
    $('#bubble').addEventListener('click', () => { if (skipSay) skipSay(); });
    $('#menuBtn').addEventListener('click', () => { SFX.init(); openMenu(); });
    window.addEventListener('resize', () => { layout(); fitTitle(); });
    window.addEventListener('orientationchange', () => setTimeout(() => { layout(); fitTitle(); }, 300));
    window.addEventListener('pageshow', () => { layout(); fitTitle(); });
    watchViewport();
    fitHippo = watchHippo() || fitHippo;
    // Keyboard: Enter or Space presses the main button, Esc closes a panel.
    document.addEventListener('keydown', e => {
      if (e.repeat) return;
      if (e.key === 'Enter' || e.key === ' ') {
        const ov = [...document.querySelectorAll('.overlay.in')].pop();
        const b = ov ? ov.querySelector('.btn.primary:not(:disabled)') : (document.querySelector('#title.show #startBtn') || document.querySelector('#actions .btn.primary:not(:disabled)'));
        if (b) { e.preventDefault(); b.click(); }
      } else if (e.key === 'Escape') {
        const ov = [...document.querySelectorAll('.overlay.in')].pop();
        if (ov) ov.click();
      } else if (e.key === 'm' || e.key === 'M') { SFX.toggle(); toast(`Sound ${SFX.on ? 'on' : 'off'}`); }
    });
    document.addEventListener('pointerdown', () => SFX.init(), { once: true });
    buildBoard();
    layout();
    if (AUTO && new URLSearchParams(location.search).get('auto') === 'go') { window.__go = []; newGoGame({ token: 'jar', rivals: 3 }); start(); return; }
    if (AUTO) { autoGame(); return; }
    showTitle();
  }

  // Test mode: every seat is a CPU, games run back to back as fast as possible.
  function autoGame() {
    window.__results = window.__results || [];
    newGame({ token: TOKENS[rnd(8)].id, cpus: 2 + rnd(3), mode: Math.random() < 0.5 ? 'classic' : 'short', speed: 'turbo' });
    S.players[0].cpu = true; S.players[0].style = 'balanced'; S.players[0].name = 'Bot';
    start();
  }

  // Debug hooks used by automated layout checks.
  window.__UI = { showDeed, openManage, openTrade, openHand, showHelp, openMenu, gameOver, showCard, showScratch, showEvent, offerTrade, auctionOpen, auctionUpdate, auctionClose, moveCard, postcard, taunt, layout, camReset };

  return {
    init, wait, say, sayNow, refresh, setActive, focusOn, camReset, rollDice, moveToken, toJail, removeToken,
    money: moneyFx, pot: potFx, note: logLine, flashSpace, askBuy, showCard, humanPreRoll, humanEndTurn, humanJailChoice, raiseFunds,
    offerTrade, celebrate, gameOver, toast,
    goPreRoll, goChapterIntro, goFinale,
    auctionOpen, auctionUpdate, auctionAsk, auctionClose, showEvent, showScratch, moveCard, hazardHit, postcard, taunt, mood,
  };
})();

window.addEventListener('DOMContentLoaded', () => UI.init());
