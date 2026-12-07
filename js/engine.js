// Slumopoly rules engine and CPU players.
'use strict';

let S = null; // game state (JSON-safe)

const SAVE_KEY = 'slumopoly_save_v1';
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const round10 = v => Math.round(v / 10) * 10;

function newGame(opts) {
  const tokensLeft = TOKENS.map(t => t.id).filter(t => t !== opts.token);
  shuffle(tokensLeft);
  const people = shuffle(CPU_PEOPLE.slice());
  const players = [{
    id: 0, name: opts.name || 'You', token: opts.token, color: PLAYER_COLORS[0], cash: 1500, pos: 0,
    jail: false, jailTurns: 0, gojf: [], out: false, cpu: false, style: 'human', outRound: 0,
  }];
  for (let i = 0; i < opts.cpus; i++) {
    players.push({
      id: i + 1, name: people[i].name, short: people[i].short, token: tokensLeft[i], color: PLAYER_COLORS[i + 1], cash: 1500, pos: 0,
      jail: false, jailTurns: 0, gojf: [], out: false, cpu: true, style: people[i].style, outRound: 0,
    });
  }
  const own = {};
  OWNABLE.forEach(i => { own[i] = { owner: -1, h: 0, m: false }; });
  S = {
    v: 1, players, own,
    turn: rnd(players.length), round: 1, dbl: 0, lastDice: [1, 1],
    houses: 32, hotels: 12, pot: 0,
    decks: { bb: shuffle([...Array(16).keys()]), so: shuffle([...Array(16).keys()]) },
    mode: opts.mode || 'classic', speed: opts.speed || 'normal',
    declined: {}, tradeCool: {}, over: false, firstTurn: true,
  };
  return S;
}

function saveGame() { try { if (S && !S.over) localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
function loadGame() { try { const t = localStorage.getItem(SAVE_KEY); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }

// ---------- property helpers ----------
const P = id => S.players[id];
const active = () => S.players.filter(p => !p.out);
const ownerOf = i => (S.own[i] ? S.own[i].owner : -1);
const groupOf = i => SPACES[i].group;
const ownsGroup = (pid, g) => GROUPS[g].members.every(i => S.own[i].owner === pid);
const groupBuildings = g => GROUPS[g].members.reduce((n, i) => n + S.own[i].h, 0);
const ownedBy = pid => OWNABLE.filter(i => S.own[i].owner === pid);
const countType = (pid, list) => list.filter(i => S.own[i].owner === pid).length;
const unmortgageCost = i => Math.ceil(SPACES[i].price / 2 * 1.1);

function monopolies(pid) { return Object.keys(GROUPS).filter(g => ownsGroup(pid, g)); }

function rentFor(i, dice, opt = {}) {
  const sp = SPACES[i], o = S.own[i];
  if (o.owner < 0 || o.m) return 0;
  if (sp.type === 'street') {
    if (o.h > 0) return sp.rents[o.h];
    return sp.rents[0] * (ownsGroup(o.owner, sp.group) ? 2 : 1);
  }
  if (sp.type === 'park') {
    const c = countType(o.owner, PARKS);
    return 25 * Math.pow(2, c - 1) * (opt.double ? 2 : 1);
  }
  if (sp.type === 'amenity') {
    const c = countType(o.owner, AMENITIES);
    return dice * (opt.amenity10 || c === 2 ? 10 : 4);
  }
  return 0;
}

function canBuild(pid, i) {
  const sp = SPACES[i], o = S.own[i];
  if (sp.type !== 'street' || o.owner !== pid || o.h >= 5) return false;
  const g = GROUPS[sp.group];
  if (!ownsGroup(pid, sp.group) || g.members.some(j => S.own[j].m)) return false;
  const min = Math.min(...g.members.map(j => S.own[j].h));
  if (o.h > min) return false;
  if (o.h === 4 ? S.hotels < 1 : S.houses < 1) return false;
  return P(pid).cash >= g.house;
}
function canSell(pid, i) {
  const sp = SPACES[i], o = S.own[i];
  if (sp.type !== 'street' || o.owner !== pid || o.h === 0) return false;
  const max = Math.max(...GROUPS[sp.group].members.map(j => S.own[j].h));
  return o.h >= max;
}
function doBuild(i) {
  const o = S.own[i], cost = GROUPS[SPACES[i].group].house;
  if (o.h === 4) { S.hotels--; S.houses += 4; } else S.houses--;
  o.h++;
  P(o.owner).cash -= cost;
  return cost;
}
function doSell(i) {
  const o = S.own[i], half = GROUPS[SPACES[i].group].house / 2;
  let refund;
  if (o.h === 5) {
    const k = Math.min(4, S.houses);
    S.houses -= k; S.hotels++;
    refund = half * (5 - k);
    o.h = k;
  } else { o.h--; S.houses++; refund = half; }
  P(o.owner).cash += refund;
  return refund;
}
function canMortgage(pid, i) {
  const o = S.own[i];
  if (o.owner !== pid || o.m) return false;
  const sp = SPACES[i];
  return sp.type !== 'street' || groupBuildings(sp.group) === 0;
}
function doMortgage(i) { const o = S.own[i]; o.m = true; const v = SPACES[i].price / 2; P(o.owner).cash += v; return v; }
function canUnmortgage(pid, i) { const o = S.own[i]; return o.owner === pid && o.m && P(pid).cash >= unmortgageCost(i); }
function doUnmortgage(i) { const o = S.own[i]; const c = unmortgageCost(i); o.m = false; P(o.owner).cash -= c; return c; }

function liquidValue(pid) {
  let v = P(pid).cash;
  ownedBy(pid).forEach(i => {
    const o = S.own[i], sp = SPACES[i];
    if (sp.type === 'street') v += o.h * GROUPS[sp.group].house / 2;
    if (!o.m) v += sp.price / 2;
  });
  return v;
}
function netWorth(pid) {
  let v = P(pid).cash;
  ownedBy(pid).forEach(i => {
    const o = S.own[i], sp = SPACES[i];
    v += o.m ? sp.price / 2 : sp.price;
    if (sp.type === 'street') v += o.h * GROUPS[sp.group].house;
  });
  return v;
}
function tradable(i) {
  const sp = SPACES[i];
  return sp.type !== 'street' || groupBuildings(sp.group) === 0;
}

// ---------- turn flow ----------
async function runGame() {
  UI.refresh();
  if (S.firstTurn) {
    S.firstTurn = false;
    await UI.say(line('welcome'), { hold: 1400 });
    await UI.say(`${P(S.turn).cpu ? P(S.turn).name + ' goes' : 'You go'} first.`, { hold: 700 });
  }
  while (!S.over) {
    const p = S.players[S.turn];
    if (!p.out) {
      await playTurn(p);
      if (checkOver()) break;
    }
    S.turn = (S.turn + 1) % S.players.length;
    if (S.turn === 0) S.round++;
    if (S.mode === 'short' && S.round > 20) { S.over = true; break; }
    saveGame();
  }
  clearSave();
  UI.gameOver(results());
}

function checkOver() {
  const act = active();
  if (act.length <= 1) S.over = true;
  if (S.mode === 'short' && act.length < S.players.length) S.over = true;
  if (P(0).out) S.over = true;
  return S.over;
}

function results() {
  return S.players.map(p => ({ p, worth: p.out ? 0 : netWorth(p.id) }))
    .sort((a, b) => (a.p.out - b.p.out) || (b.worth - a.worth) || (b.p.outRound - a.p.outRound));
}

function rollDice() { const d = [1 + rnd(6), 1 + rnd(6)]; S.lastDice = d; return d; }

async function playTurn(p) {
  S.dbl = 0;
  UI.setActive(p);
  if (p.cpu) {
    await UI.say(line('cpuTurn', { who: p.name }), { quick: true });
    await AI.beforeRoll(p);
  } else {
    UI.camReset();
    await UI.say(line('yourTurn'), { quick: true });
  }
  if (p.out) return;
  if (p.jail) {
    const res = await jailTurn(p);
    if (res !== 'free') { if (!p.out && !S.over) await endPhase(p); return; }
  }
  let again = true;
  while (again && !p.out && !S.over) {
    again = false;
    if (!p.cpu) await UI.humanPreRoll(p);
    else await UI.wait(250);
    const [a, b] = rollDice();
    await UI.rollDice(a, b);
    const dbl = a === b;
    if (dbl && ++S.dbl === 3) {
      await UI.say('Three doubles in a row? Suspicious. Go to jail!');
      await sendToJail(p);
      break;
    }
    await moveSteps(p, a + b);
    await landOn(p, a + b);
    if (p.out || p.jail || S.over) break;
    if (dbl) { again = true; await UI.say(line('doubles'), { quick: true }); }
  }
  if (!p.out && !S.over) await endPhase(p);
}

async function endPhase(p) {
  if (p.cpu) await AI.afterTurn(p);
  else await UI.humanEndTurn(p);
}

async function jailTurn(p) {
  p.jailTurns++;
  const choice = p.cpu ? AI.jailChoice(p) : await UI.humanJailChoice(p);
  if (choice === 'card' && p.gojf.length) {
    const c = p.gojf.pop();
    S.decks[c.deck].push(c.ci);
    p.jail = false; p.jailTurns = 0;
    await UI.say(`${p.cpu ? p.name + ' uses' : 'You use'} a Get Out of Jail Free card.`);
    UI.refresh();
    return 'free';
  }
  if (choice === 'pay') {
    await UI.say(`${p.cpu ? p.name + ' pays' : 'You pay'} $50 bail.`, { quick: true });
    if (!(await charge(p, 50, null, true))) return 'out';
    p.jail = false; p.jailTurns = 0;
    UI.refresh();
    return 'free';
  }
  const [a, b] = rollDice();
  await UI.rollDice(a, b);
  if (a === b) {
    p.jail = false; p.jailTurns = 0;
    await UI.say(line('jailOut'), { quick: true });
    await moveSteps(p, a + b);
    await landOn(p, a + b);
    return 'moved';
  }
  if (p.jailTurns >= 3) {
    await UI.say('Third strike. Pay $50 bail and go.');
    if (!(await charge(p, 50, null, true))) return 'out';
    p.jail = false; p.jailTurns = 0;
    await moveSteps(p, a + b);
    await landOn(p, a + b);
    return 'moved';
  }
  await UI.say(line('jailStay'), { quick: true });
  return 'stay';
}

async function moveSteps(p, n) {
  const path = [];
  let pos = p.pos;
  for (let k = 0; k < n; k++) { pos = (pos + 1) % 40; path.push(pos); }
  await UI.moveToken(p, path);
  p.pos = pos;
  if (path.includes(0)) await collectGo(p);
}
async function moveTo(p, target) {
  const n = (target - p.pos + 40) % 40;
  if (n === 0) return;
  await moveSteps(p, n);
}
async function collectGo(p) {
  p.cash += 200;
  UI.money(p, 200);
  SFX.coin();
  await UI.say(line('go'), { quick: true });
}

async function sendToJail(p) {
  p.pos = JAIL; p.jail = true; p.jailTurns = 0;
  SFX.jail();
  await UI.toJail(p);
  UI.refresh();
}

async function landOn(p, dice, opt = {}) {
  const sp = SPACES[p.pos];
  UI.focusOn(p.pos);
  switch (sp.type) {
    case 'street': case 'park': case 'amenity':
      await landOwnable(p, sp.i, dice, opt); break;
    case 'card':
      await drawCard(p, sp.deck); break;
    case 'tax':
      await UI.say(sp.amount === 200 ? line('sewer') : line('payday'));
      await charge(p, sp.amount, null, true); break;
    case 'gotojail':
      await UI.say(line('jail'));
      await sendToJail(p); break;
    case 'free':
      if (S.pot > 0) {
        const amt = S.pot;
        S.pot = 0;
        p.cash += amt;
        UI.money(p, amt); UI.pot(); SFX.win();
        UI.celebrate();
        await UI.say(`Free Parking jackpot! ${p.cpu ? p.name + ' scoops' : 'You scoop'} up $${amt}.`, { hold: 1100 });
      } else await UI.say(line('free'), { quick: true });
      break;
    case 'jail':
      await UI.say(line('visit'), { quick: true }); break;
  }
  UI.refresh();
}

async function landOwnable(p, i, dice, opt) {
  const sp = SPACES[i], o = S.own[i];
  if (i === 16) await UI.say(line('dicks'), { quick: true });
  if (o.owner < 0) {
    if (p.cash < sp.price && !p.cpu) {
      await UI.say(`${sp.name} costs $${sp.price}. You can't afford it right now.`);
      return;
    }
    const want = p.cpu ? AI.wantBuy(p, i) : await UI.askBuy(p, i);
    if (want && p.cash >= sp.price) {
      p.cash -= sp.price; o.owner = p.id;
      UI.money(p, -sp.price);
      SFX.buy();
      UI.refresh(); UI.flashSpace(i, p.color);
      await UI.say(p.cpu ? line('cpuBought', { who: p.name, name: sp.name }) : line('bought'), { quick: p.cpu });
      await AI.announceSets(p);
    } else if (p.cpu) {
      await UI.say(line('passed', { name: sp.name }), { quick: true });
    }
    return;
  }
  if (o.owner === p.id) { await UI.say(line('own'), { quick: true }); return; }
  if (o.m) { await UI.say(`${sp.name} is mortgaged. No rent due.`, { quick: true }); return; }
  let d = dice;
  if (sp.type === 'amenity' && opt.amenity10) {
    await UI.say('Roll for the bill!', { quick: true });
    const r = rollDice(); await UI.rollDice(r[0], r[1]); d = r[0] + r[1];
  }
  const owner = P(o.owner);
  const amt = rentFor(i, d, opt);
  await UI.say(line('rent', { who: p.cpu ? p.name : 'You', to: owner.cpu ? owner.name : 'you', amt }));
  await charge(p, amt, owner);
}

// toPot: money paid to the bank for taxes, fines, card bills and bail goes into the Free Parking pot.
async function charge(p, amt, creditor, toPot) {
  if (amt <= 0) return true;
  if (p.cash < amt) {
    if (p.cpu) { AI.raise(p, amt); UI.refresh(); }
    else await UI.raiseFunds(p, amt, creditor);
  }
  if (p.cash < amt) {
    if (toPot && !creditor && p.cash > 0) { S.pot = (S.pot || 0) + p.cash; p.cash = 0; UI.pot(); }
    await goBankrupt(p, creditor);
    return false;
  }
  p.cash -= amt; UI.money(p, -amt);
  if (creditor) { creditor.cash += amt; UI.money(creditor, amt); }
  else if (toPot) { S.pot = (S.pot || 0) + amt; UI.pot(); }
  SFX.pay();
  UI.refresh();
  return true;
}

async function goBankrupt(p, creditor) {
  ownedBy(p.id).forEach(i => {
    const o = S.own[i], sp = SPACES[i];
    if (sp.type === 'street' && o.h) {
      const half = GROUPS[sp.group].house / 2;
      p.cash += half * o.h;
      if (o.h === 5) S.hotels++; else S.houses += o.h;
      o.h = 0;
    }
  });
  if (creditor) {
    creditor.cash += p.cash;
    if (p.cash > 0) UI.money(creditor, p.cash);
    ownedBy(p.id).forEach(i => { S.own[i].owner = creditor.id; });
    creditor.gojf.push(...p.gojf);
  } else {
    ownedBy(p.id).forEach(i => { S.own[i].owner = -1; S.own[i].m = false; });
    p.gojf.forEach(c => S.decks[c.deck].push(c.ci));
  }
  p.gojf = []; p.cash = 0; p.out = true; p.jail = false; p.outRound = S.round;
  SFX.lose();
  UI.refresh();
  await UI.say(line('bankrupt', { who: p.cpu ? p.name : 'You' }), { hold: 1200 });
  UI.removeToken(p);
}

async function drawCard(p, deck) {
  const d = S.decks[deck];
  if (!d.length) return;
  const ci = d.shift();
  const card = DECKS[deck].cards[ci];
  SFX.card();
  await UI.showCard(deck, card, p);
  if (card.a !== 'gojf') d.push(ci);
  await applyCard(p, card, deck, ci);
}

async function applyCard(p, c, deck, ci) {
  switch (c.a) {
    case 'advance':
      await moveTo(p, c.to);
      if (c.to !== 0) await landOn(p, S.lastDice[0] + S.lastDice[1]);
      break;
    case 'collect':
      p.cash += c.amt; UI.money(p, c.amt); SFX.coin(); break;
    case 'pay':
      await charge(p, c.amt, null, true); break;
    case 'gojf':
      p.gojf.push({ deck, ci }); break;
    case 'jail':
      await sendToJail(p); break;
    case 'birthday':
      for (const q of active()) { if (q.id !== p.id) await charge(q, c.amt, p); }
      break;
    case 'payeach':
      for (const q of active()) { if (q.id !== p.id && !p.out) await charge(p, c.amt, q); }
      break;
    case 'repairs': {
      let n = 0, h = 0;
      ownedBy(p.id).forEach(i => { const v = S.own[i].h; if (v === 5) h++; else n += v; });
      const amt = n * c.house + h * c.hotel;
      if (amt === 0) await UI.say('No buildings, no bill. Lucky you.', { quick: true });
      else await charge(p, amt, null, true);
      break;
    }
    case 'nearest': {
      const list = c.kind === 'park' ? PARKS : AMENITIES;
      let t = list.find(i => i > p.pos);
      if (t === undefined) t = list[0];
      await moveTo(p, t);
      const dice = S.lastDice[0] + S.lastDice[1];
      await landOwnable(p, t, dice, c.kind === 'park' ? { double: true } : { amenity10: true });
      break;
    }
    case 'back': {
      const path = [];
      let pos = p.pos;
      for (let k = 0; k < c.n; k++) { pos = (pos + 39) % 40; path.push(pos); }
      await UI.moveToken(p, path);
      p.pos = pos;
      await landOn(p, S.lastDice[0] + S.lastDice[1]);
      break;
    }
  }
  UI.refresh();
}

// Human actions from the Properties panel. Return a message or null.
const ACT = {
  build(i) {
    if (!canBuild(0, i)) return null;
    const was = S.own[i].h;
    doBuild(i); SFX.build(); UI.refresh(); UI.flashSpace(i, '#5fe07f');
    return was === 4 ? line('hotel', { name: SPACES[i].name }) : line('build', { name: SPACES[i].name });
  },
  sell(i) { if (!canSell(0, i)) return null; const r = doSell(i); SFX.coin(); UI.refresh(); return `Sold for $${r}.`; },
  mortgage(i) { if (!canMortgage(0, i)) return null; const v = doMortgage(i); SFX.coin(); UI.refresh(); return `Mortgaged ${SPACES[i].name} for $${v}.`; },
  unmortgage(i) { if (!canUnmortgage(0, i)) return null; const c = doUnmortgage(i); SFX.pay(); UI.refresh(); return `Paid $${c} to lift the mortgage.`; },
};

function executeTrade(a, b, aGives, bGives, cashAtoB) {
  aGives.forEach(i => { S.own[i].owner = b.id; });
  bGives.forEach(i => { S.own[i].owner = a.id; });
  a.cash -= cashAtoB; b.cash += cashAtoB;
  if (cashAtoB) { UI.money(a, -cashAtoB); UI.money(b, cashAtoB); }
  SFX.buy();
  UI.refresh();
  [...aGives, ...bGives].forEach(i => UI.flashSpace(i, P(S.own[i].owner).color));
}

// ---------- CPU brains ----------
const AI = {
  base(p) { return { cautious: 260, balanced: 160, aggressive: 80 }[p.style] || 160; },
  danger(p) {
    let worst = 0;
    S.players.forEach(q => {
      if (q.id === p.id || q.out) return;
      ownedBy(q.id).forEach(i => { if (SPACES[i].type === 'street') worst = Math.max(worst, rentFor(i, 7)); });
    });
    return worst;
  },
  reserve(p) { return this.base(p) + Math.min(this.danger(p) * 0.6, 700); },

  completes(pid, i) {
    const sp = SPACES[i];
    if (sp.type !== 'street') return false;
    return GROUPS[sp.group].members.every(j => j === i || S.own[j].owner === pid);
  },
  blocks(pid, i) {
    const sp = SPACES[i];
    if (sp.type !== 'street') return false;
    const others = GROUPS[sp.group].members.filter(j => j !== i).map(j => S.own[j].owner);
    return others.length > 0 && others[0] >= 0 && others[0] !== pid && others.every(o => o === others[0]);
  },
  wantBuy(p, i) {
    const price = SPACES[i].price, after = p.cash - price;
    if (after < 0) return false;
    if (this.completes(p.id, i) || this.blocks(p.id, i)) return after >= 10;
    const need = S.round < 8 ? this.base(p) * 0.45 : this.reserve(p);
    return after >= need;
  },

  async beforeRoll(p) {
    this.unmortgage(p);
    await this.build(p);
    if (!p.out) await this.considerTrade(p);
  },
  async afterTurn(p) {
    await this.build(p);
    await UI.wait(250);
  },

  unmortgage(p) {
    const list = ownedBy(p.id).filter(i => S.own[i].m)
      .sort((a, b) => (this.inSet(p.id, b) - this.inSet(p.id, a)) || (SPACES[a].price - SPACES[b].price));
    for (const i of list) {
      if (p.cash - unmortgageCost(i) > this.reserve(p) * 1.3) { doUnmortgage(i); UI.refresh(); }
    }
  },
  inSet(pid, i) { const sp = SPACES[i]; return sp.type === 'street' && ownsGroup(pid, sp.group) ? 1 : 0; },

  async build(p) {
    let built = 0;
    for (let guard = 0; guard < 40; guard++) {
      const cands = ownedBy(p.id).filter(i => canBuild(p.id, i));
      if (!cands.length) break;
      cands.sort((a, b) => (S.own[a].h - S.own[b].h) || (SPACES[b].rents[3] - SPACES[a].rents[3]));
      const i = cands[0];
      const cost = GROUPS[SPACES[i].group].house;
      if (p.cash - cost < this.base(p) * 0.8) break;
      const was = S.own[i].h;
      doBuild(i);
      built++;
      SFX.build(); UI.refresh(); UI.flashSpace(i, '#5fe07f');
      if (was === 4) await UI.say(line('hotel', { name: SPACES[i].name }), { quick: true });
      else await UI.wait(180);
    }
    if (built) await UI.say(`${p.name} put up ${built} building${built > 1 ? 's' : ''}.`, { quick: true });
  },

  raise(p, amt) {
    for (let guard = 0; guard < 80 && p.cash < amt; guard++) {
      const loose = ownedBy(p.id).filter(i => canMortgage(p.id, i) && !this.inSet(p.id, i))
        .sort((a, b) => SPACES[a].price - SPACES[b].price);
      if (loose.length) { doMortgage(loose[0]); continue; }
      const sell = ownedBy(p.id).filter(i => canSell(p.id, i))
        .sort((a, b) => GROUPS[SPACES[a].group].house - GROUPS[SPACES[b].group].house);
      if (sell.length) { doSell(sell[0]); continue; }
      const any = ownedBy(p.id).filter(i => canMortgage(p.id, i)).sort((a, b) => SPACES[a].price - SPACES[b].price);
      if (any.length) { doMortgage(any[0]); continue; }
      break;
    }
  },

  jailChoice(p) {
    let oppBuildings = 0;
    S.players.forEach(q => { if (q.id !== p.id && !q.out) ownedBy(q.id).forEach(i => { oppBuildings += S.own[i].h; }); });
    const lateGame = oppBuildings >= 8;
    if (lateGame && p.jailTurns < 3) return 'roll';
    if (p.gojf.length) return 'card';
    if (p.cash >= 50 + this.base(p)) return 'pay';
    return 'roll';
  },

  // Higher means better holdings for pid in a hypothetical ownership map.
  strength(pid, map) {
    let s = 0;
    for (const g in GROUPS) {
      const m = GROUPS[g].members;
      const c = m.filter(i => map[i] === pid).length;
      const gv = m.reduce((t, i) => t + SPACES[i].price, 0);
      s += m.filter(i => map[i] === pid).reduce((t, i) => t + SPACES[i].price, 0);
      if (c === m.length) s += gv * 1.2;
      else if (c === m.length - 1 && c > 0) s += gv * 0.15;
    }
    const pc = PARKS.filter(i => map[i] === pid).length;
    s += pc * 200 * (1 + 0.15 * Math.max(0, pc - 1));
    const ac = AMENITIES.filter(i => map[i] === pid).length;
    s += ac * 150 * (ac === 2 ? 1.3 : 1);
    return s;
  },
  // Should `ai` accept giving `gives` and getting `gets` plus `cashIn` (may be negative) from `other`?
  evaluate(ai, other, gives, gets, cashIn) {
    if (ai.cash + cashIn < 0 || other.cash - cashIn < 0) return false;
    if ([...gives, ...gets].some(i => !tradable(i))) return false;
    const before = {}; OWNABLE.forEach(i => { before[i] = S.own[i].owner; });
    const after = Object.assign({}, before);
    gives.forEach(i => { after[i] = other.id; });
    gets.forEach(i => { after[i] = ai.id; });
    const mine = this.strength(ai.id, after) - this.strength(ai.id, before) + cashIn;
    const theirs = this.strength(other.id, after) - this.strength(other.id, before);
    const mortgagedIn = gets.filter(i => S.own[i].m).reduce((t, i) => t + SPACES[i].price * 0.05, 0);
    return mine - mortgagedIn - Math.max(0, theirs) * 0.4 > 15;
  },

  async considerTrade(p) {
    const cool = S.tradeCool[p.id] || 0;
    if (S.round - cool < 2 || Math.random() > 0.6) return;
    for (const g in GROUPS) {
      const m = GROUPS[g].members;
      const mine = m.filter(i => S.own[i].owner === p.id);
      if (mine.length !== m.length - 1) continue;
      const i = m.find(j => S.own[j].owner !== p.id);
      const qid = S.own[i].owner;
      if (qid < 0 || groupBuildings(g) > 0) continue;
      const q = P(qid);
      if (q.out) continue;
      // Look for a swap that helps both sides first.
      const helps = j => { const g2 = SPACES[j].group; return g2 && g2 !== g && GROUPS[g2].members.some(k => k !== j && S.own[k].owner === q.id); };
      const swap = ownedBy(p.id).find(j => tradable(j) && !mine.includes(j) && AI.completes(q.id, j))
        ?? ownedBy(p.id).find(j => tradable(j) && !mine.includes(j) && helps(j) && !AI.completes(p.id, j) && q.cpu);
      const gv = m.reduce((t, k) => t + SPACES[k].price, 0);
      let cash = 0;
      if (!swap) {
        const budget = p.cash - this.base(p);
        cash = round10(Math.min(budget, SPACES[i].price + gv * (p.style === 'aggressive' ? 1.0 : 0.75)));
        if (cash < SPACES[i].price * 1.3) continue;
      }
      const gives = swap !== undefined ? [swap] : [];
      S.tradeCool[p.id] = S.round;
      if (!q.cpu) {
        const key = `${p.id}-${i}-${gives.join(',')}`;
        if (S.declined[key] && S.round - S.declined[key] < 6) continue;
        await UI.say(line('trade', { who: p.name }));
        const ok = await UI.offerTrade(p, gives, [i], cash);
        if (ok) {
          executeTrade(p, q, gives, [i], cash);
          await UI.say(`Deal! ${p.name} gets ${SPACES[i].name}.`);
          await this.announceSets(p, q);
        } else {
          S.declined[key] = S.round;
          await UI.say(`${p.name} walks away grumbling.`, { quick: true });
        }
        return;
      }
      if (q.cpu && gives.length && !this.evaluate(q, p, [i], gives, cash)) {
        for (const add of [50, 100, 200, 300]) {
          if (p.cash - add < this.base(p)) break;
          if (this.evaluate(q, p, [i], gives, add)) { cash = add; break; }
        }
      }
      if (this.evaluate(q, p, [i], gives, cash)) {
        executeTrade(p, q, gives, [i], cash);
        const what = gives.length ? `${SPACES[gives[0]].name}` : `$${cash}`;
        await UI.say(`${p.name} traded ${what} to ${q.name} for ${SPACES[i].name}.`);
        await this.announceSets(p, q);
        return;
      }
    }
  },
  async announceSets(...ps) {
    for (const p of ps) {
      for (const g of monopolies(p.id)) {
        if (!S.announced) S.announced = {};
        const key = `${p.id}-${g}`;
        if (S.announced[key]) continue;
        S.announced[key] = 1;
        await UI.say(line('monopoly', { who: p.cpu ? p.name : 'You', group: GROUPS[g].name }));
        UI.celebrate();
      }
    }
  },
};
