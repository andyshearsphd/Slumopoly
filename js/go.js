// Slumopoly GO mode: claim streets, collect rent, fix up landmarks, chapter by chapter.
'use strict';

function newGoGame(opts) {
  newGame({ token: opts.token, cpus: opts.rivals, mode: 'go', speed: 'normal', name: 'You' });
  S.game = 'go';
  S.ch = 0; S.m = 1; S.lm = [0, 0, 0];
  S.rolls = 0; S.nextRival = 4 + rnd(3); S.nextEvent = 10 + rnd(5);
  S.raiseRolls = 0; S.waterRolls = 0; S.evictNext = false;
  S.turn = 0;
  S.players.forEach(p => { if (p.cpu) { p.offboard = true; p.quiet = 0; goShadowReset(p); } });
  return S;
}

const goChapter = () => GO_CHAPTERS[S.ch];

// ---------- Rival shadow games ----------
// Every rival plays its own private copy of GO by the same rules you do: it rolls when you roll,
// claims streets on its own copy of the board, collects rent, ruins its own copy of the landmarks,
// and pays taxes, card bills and bail into the one shared Free Parking pot. Land on Free Parking and
// it scoops the pot, just like you.
function goShadowReset(r) { r.g = { pos: 0, own: [], lm: [0, 0, 0], water: 0 }; }
const goRivalHasGroup = (r, gid) => GROUPS[gid].members.every(k => r.g.own.includes(k));
const goRivalCount = (r, list) => list.filter(i => r.g.own.includes(i)).length;

function goRivalPayout(r, i, dice, opt = {}) {
  const sp = SPACES[i];
  if (r.g.water > 0) return 0;
  if (S.event && S.event.id === 'water' && S.event.street === i) return 0;
  let amt = 0;
  if (sp.type === 'street') amt = round10(sp.price * 0.6) * (goRivalHasGroup(r, sp.group) ? 2 : 1);
  else if (sp.type === 'park') amt = 50 * goRivalCount(r, PARKS) * (opt.double ? 2 : 1);
  else if (sp.type === 'amenity') amt = dice * (opt.amenity10 || goRivalCount(r, AMENITIES) === 2 ? 20 : 8);
  return Math.round(amt * eventMult(i) * S.m);
}

// A rival pays into the shared pot. GO never bankrupts anyone, so they pay what they have.
function goRivalToPot(r, amt, why) {
  amt = Math.min(amt, Math.max(0, r.cash));
  if (amt <= 0) return;
  r.cash -= amt;
  S.pot = (S.pot || 0) + amt;
  UI.money(r, -amt); UI.pot();
  UI.note(`${ART.mark(r.id)}${r.short || r.name} paid $${amt} to the pot: ${why}.`);
}

function goRivalMove(r, to) {
  if (to < r.g.pos) r.cash += mx(S.event && S.event.id === 'fair' ? 300 : 200);
  r.g.pos = to;
}

async function goRivalLand(r, dice, opt = {}, depth = 0) {
  const i = r.g.pos, sp = SPACES[i];
  const hz = S.hazards[i];
  if (hz) goRivalToPot(r, mx(hz === 'couch' ? 75 : 50), hz === 'couch' ? 'hauled off a dumped couch' : 'hit a pothole');
  if (OWNABLE.includes(i)) {
    if (!r.g.own.includes(i)) {
      r.g.own.push(i);
      if (sp.type === 'street' && goRivalHasGroup(r, sp.group)) {
        r.cash += round10(mx(GROUPS[sp.group].members.reduce((t, k) => t + SPACES[k].price, 0) * 0.5));
        UI.note(`${ART.mark(r.id)}${r.short || r.name} owns the whole ${GROUPS[sp.group].name} set on their side of town.`);
      }
    } else r.cash += goRivalPayout(r, i, dice, opt);
    return;
  }
  switch (sp.type) {
    case 'tax': goRivalToPot(r, mx(sp.amount), sp.name); break;
    case 'gotojail': r.g.pos = 10; goRivalToPot(r, mx(50), 'jail bail'); break;
    case 'free':
      if (S.pot > 0) await goRivalScoop(r);
      break;
    case 'card': {
      if (depth > 1) break;
      const cards = DECKS[sp.deck].cards, c = cards[rnd(cards.length)];
      const why = sp.deck === 'bb' ? 'a Blessing Box bill' : 'a bad scratch-off';
      switch (c.a) {
        case 'collect': r.cash += mx(c.amt); break;
        case 'pay': goRivalToPot(r, mx(c.amt), why); break;
        case 'payeach': goRivalToPot(r, mx(c.amt) * 2, why); break;
        case 'birthday': r.cash += mx(c.amt) * 2; break;
        case 'jail': r.g.pos = 10; goRivalToPot(r, mx(50), 'jail bail'); break;
        case 'repairs': {
          const n = r.g.lm.reduce((t, v) => t + v, 0);
          if (n) goRivalToPot(r, mx(n * c.house), 'forced repairs');
          break;
        }
        case 'advance':
          goRivalMove(r, c.to);
          if (c.to !== 0) await goRivalLand(r, dice, {}, depth + 1);
          break;
        case 'nearest': {
          const list = c.kind === 'park' ? PARKS : AMENITIES;
          let t = list.find(k => k > i); if (t === undefined) t = list[0];
          goRivalMove(r, t);
          await goRivalLand(r, dice, c.kind === 'park' ? { double: true } : { amenity10: true }, depth + 1);
          break;
        }
        case 'back':
          r.g.pos = (i + 40 - c.n) % 40;
          await goRivalLand(r, dice, {}, depth + 1);
          break;
      }
      break;
    }
  }
}

async function goRivalScoop(r) {
  const amt = S.pot;
  S.pot = 0;
  r.cash += amt;
  UI.money(r, amt); UI.pot(); SFX.pay();
  UI.mood('sad');
  UI.taunt(r, 'potWin');
  await UI.say(`${r.name} landed on Free Parking across town and scooped the $${amt} pot!`, { hold: 900 });
}

// Rivals ruin their own copy of the landmarks whenever they can spare the cash.
function goRivalRuin(r) {
  const reserve = mx(r.style === 'cautious' ? 300 : r.style === 'aggressive' ? 100 : 200);
  for (let n = 0; n < 3; n++) {
    let k = -1;
    r.g.lm.forEach((v, j) => { if (v < 3 && (k < 0 || v < r.g.lm[k])) k = j; });
    if (k < 0) return;
    const cost = mx(GO_COSTS[r.g.lm[k]]);
    if (r.cash - cost < reserve) return;
    r.cash -= cost; r.g.lm[k]++;
  }
}

async function goRivalRoll(r) {
  if (!r.g) goShadowReset(r);
  const a = 1 + rnd(6), b = 1 + rnd(6);
  r.cash += mx(r.g.lm.reduce((t, v) => t + GO_INCOME[v], 0));
  goRivalMove(r, (r.g.pos + trainSteps(a + b)) % 40);
  await goRivalLand(r, a + b);
  if (a === b) r.cash += mx(25);
  if (r.g.water > 0) r.g.water--;
  goRivalRuin(r);
}
const goCost = k => (S.lm[k] >= 3 ? 0 : mx(GO_COSTS[S.lm[k]]));
const goDone = () => S.lm.every(v => v >= 3);
const goRivals = () => S.players.filter(p => p.cpu && !p.out);
// Passive income from enshittified landmarks, paid every roll.
const goIncome = () => mx(S.lm.reduce((t, v) => t + GO_INCOME[v], 0));

// What a claimed space pays you when you land on it.
function goPayout(i, dice, opt = {}) {
  const sp = SPACES[i];
  let amt = 0;
  if (sp.type === 'street') amt = round10(sp.price * 0.6) * (ownsGroup(0, sp.group) ? 2 : 1);
  else if (sp.type === 'park') amt = 50 * countType(0, PARKS) * (opt.double ? 2 : 1);
  else if (sp.type === 'amenity') amt = dice * (opt.amenity10 || countType(0, AMENITIES) === 2 ? 20 : 8);
  return Math.round(amt * eventMult(i) * (S.raiseRolls > 0 ? 2 : 1) * S.m);
}

async function goLand(p, i, dice, opt) {
  const sp = SPACES[i], o = S.own[i];
  if (i === 16) await UI.say(line('dicks'), { quick: true });
  if (o.owner < 0) {
    o.owner = 0;
    SFX.buy(); UI.flashSpace(i, p.color); UI.refresh();
    UI.mood('happy');
    await UI.say(line('claim', { name: sp.name }), { quick: true });
    if (sp.type === 'street' && ownsGroup(0, sp.group)) {
      const bonus = round10(mx(GROUPS[sp.group].members.reduce((t, k) => t + SPACES[k].price, 0) * 0.5));
      p.cash += bonus; UI.money(p, bonus); UI.celebrate(); SFX.win();
      await UI.say(`Whole ${GROUPS[sp.group].name} set! Bonus $${bonus}, and those streets now pay double. Tenants, start packing.`, { hold: 1100 });
    }
  } else if (S.waterRolls > 0) {
    await UI.say(`Your water is shut off. ${sp.name} pays nothing.`, { quick: true });
  } else if (S.event && S.event.id === 'water' && S.event.street === i) {
    await UI.say(`Water main break on ${sp.name}. No rent!`, { quick: true });
  } else {
    let d = dice;
    if (sp.type === 'amenity' && opt.amenity10) {
      await UI.say('Roll for the payout!', { quick: true });
      const r = rollDice(); await UI.rollDice(r[0], r[1]); d = r[0] + r[1];
    }
    const amt = goPayout(i, d, opt);
    const mlt = eventMult(i);
    if (mlt > 1) await UI.say(`${EVENTS[S.event.id].name}: times ${mlt}!`, { quick: true });
    p.cash += amt; UI.money(p, amt); SFX.coin();
    if (amt >= mx(300)) UI.mood('happy');
    await UI.say(line('payout', { name: sp.name, amt }), { quick: true });
  }
  if (sp.type === 'park') {
    if (p.moves.length < 5) {
      const mv = MOVE_IDS[rnd(MOVE_IDS.length)];
      p.moves.push(mv);
      UI.refresh();
      await UI.say(`The park gave you a ${MOVES[mv].name} card.`, { quick: true });
    }
  }
}

// Slumlord move effects in GO, where rivals play their own shadow boards. Return true if handled.
async function goMoveEffect(p, id, target, who, tn) {
  if (p.cpu) {
    // A rival hitting you.
    switch (id) {
      case 'inspector': {
        const built = S.lm.map((v, k) => ({ v, k })).filter(x => x.v > 0 && x.v < 3);
        const any = S.lm.map((v, k) => ({ v, k })).filter(x => x.v > 0);
        const pick = (built.length ? built : any)[0];
        if (pick) {
          S.lm[pick.k]--;
          UI.refresh();
          UI.mood('sad');
          await UI.say(`The code inspector forced repairs on ${goChapter().landmarks[pick.k].name}. It's back to ${GO_LEVELS[S.lm[pick.k]]}, and you're making less.`);
        } else {
          await UI.say(`Nothing to inspect yet, so you pay a $${mx(100)} paperwork fine.`);
          await charge(P(0), mx(100), null, true);
        }
        return true;
      }
      case 'water':
        S.waterRolls = 3; UI.refresh();
        await UI.say(`${who} shut off your water. Your streets pay nothing for 3 rolls.`);
        return true;
      case 'evict':
        S.evictNext = true; UI.refresh();
        await UI.say(`${who} served you a fake eviction notice. Your next roll is wasted.`);
        return true;
    }
    return false; // poach and couch use the shared effects
  }
  // You hitting a rival.
  switch (id) {
    case 'inspector': {
      if (!target.g) goShadowReset(target);
      let k = -1;
      target.g.lm.forEach((v, j) => { if (v > 0 && (k < 0 || v > target.g.lm[k])) k = j; });
      if (k >= 0) {
        target.g.lm[k]--; SFX.coin();
        await UI.say(`The inspector forced repairs on ${tn}'s ${goChapter().landmarks[k].name}. It's back to ${GO_LEVELS[target.g.lm[k]]}, and they're making less.`);
      } else {
        await UI.say(`Nothing of ${tn}'s to inspect, so they pay a paperwork fine to the pot.`);
        goRivalToPot(target, mx(100), 'a code inspector fine');
      }
      return true;
    }
    case 'water':
      if (!target.g) goShadowReset(target);
      target.quiet = 8; target.g.water = 6; UI.refresh();
      await UI.say(`${who} shut off ${tn}'s water. Their streets pay nothing for a while, and they'll leave you alone.`);
      return true;
    case 'couch':
      await UI.say(`${who} dumped a couch on ${tn}'s lawn. They have to pay to haul it off.`);
      goRivalToPot(target, mx(75), 'hauled off a dumped couch');
      return true;
    case 'evict':
      target.skip = true; UI.refresh();
      await UI.say(`${tn} is buried in a fake eviction notice. Their next attack is cancelled.`);
      return true;
    case 'raise':
      S.raiseRolls = 5; UI.refresh();
      await UI.say('You raised the rent. Nothing else changed. Double payouts for your next 5 rolls!');
      return true;
  }
  return false;
}

async function goRivalVisit() {
  const rivals = goRivals().filter(r => !(r.quiet > 0));
  if (!rivals.length) return;
  const r = rivals[rnd(rivals.length)];
  if (r.skip) {
    r.skip = false;
    await UI.say(`${r.name} wanted to mess with you, but is stuck dealing with an eviction notice.`, { quick: true });
    return;
  }
  if (Math.random() < 0.4) { UI.taunt(r, 'idle'); return; }
  const attacks = ['inspector', 'poach', 'water', 'couch', 'evict'];
  r.moves.push(attacks[rnd(attacks.length)]);
  await playMove(r, r.moves.length - 1, P(0));
}

function goPickEvent() {
  const pool = EVENT_IDS.filter(id => id !== S.lastEvent);
  const id = pool[rnd(pool.length)];
  const ev = { id, untilRoll: S.rolls + (id === 'water' ? 10 : 6) };
  if (id === 'water') {
    const owned = SPACES.filter(sp => sp.type === 'street' && S.own[sp.i].owner >= 0).map(sp => sp.i);
    const all = SPACES.filter(sp => sp.type === 'street').map(sp => sp.i);
    const list = owned.length ? owned : all;
    ev.street = list[rnd(list.length)];
  }
  return ev;
}

// Things that happen after every roll.
async function goTick() {
  S.rolls++;
  const inc = goIncome();
  if (inc > 0) { P(0).cash += inc; UI.money(P(0), inc); }
  for (const r of goRivals()) { await goRivalRoll(r); if (r.quiet > 0) r.quiet--; }
  if (S.raiseRolls > 0) S.raiseRolls--;
  if (S.waterRolls > 0) S.waterRolls--;
  if (S.event && S.rolls >= S.event.untilRoll) {
    await UI.say(`${EVENTS[S.event.id].name} is over.`, { quick: true });
    S.event = null;
  }
  if (!S.event && S.rolls >= S.nextEvent) {
    S.nextEvent = S.rolls + 14 + rnd(6);
    await startEvent(goPickEvent());
  }
  if (S.rolls >= S.nextRival) {
    S.nextRival = S.rolls + 5 + rnd(5);
    await goRivalVisit();
  }
  UI.refresh();
}

function goUpgrade(k) {
  const cost = goCost(k);
  if (!cost || P(0).cash < cost) return false;
  P(0).cash -= cost;
  S.lm[k]++;
  UI.money(P(0), -cost);
  return true;
}

async function goNextChapter() {
  const finished = goChapter().name;
  if (S.ch >= GO_CHAPTERS.length - 1) {
    S.over = true;
    clearSave('go');
    await UI.goFinale();
    return;
  }
  S.ch++;
  S.m = 1 + 0.5 * S.ch;
  S.lm = [0, 0, 0];
  OWNABLE.forEach(i => { S.own[i].owner = -1; S.own[i].m = false; S.own[i].h = 0; });
  S.hazards = {}; addPotholes(2);
  S.event = null; S.raiseRolls = 0; S.waterRolls = 0;
  const me = P(0);
  me.pos = 0; me.jail = false;
  goRivals().forEach(goShadowReset);
  saveGame();
  await UI.goChapterIntro(finished);
  UI.refresh();
}

async function runGo() {
  goRivals().forEach(r => { if (!r.g) goShadowReset(r); });
  UI.refresh();
  UI.setActive(P(0));
  if (S.firstTurn) {
    S.firstTurn = false;
    await UI.say('Welcome to GO mode! Land on streets to claim them. Land again to bleed them dry.', { hold: 1300 });
    await UI.say(`Now let's ruin ${goChapter().name}. Every landmark you enshittify squeezes out more cash every roll.`, { hold: 1300 });
  }
  const p = P(0);
  while (!S.over) {
    UI.setActive(p);
    if (p.jail) {
      const res = await jailTurn(p);
      if (res !== 'free') { await goTick(); saveGame(); continue; }
    }
    await UI.goPreRoll(p);
    if (S.over) break;
    if (S.evictNext) {
      S.evictNext = false;
      UI.mood('sad');
      await UI.say('You spend this roll dealing with that eviction notice.');
      await goTick(); saveGame();
      continue;
    }
    const [a, b] = rollDice();
    await UI.rollDice(a, b);
    const steps = trainSteps(a + b);
    if (steps !== a + b) await UI.say(`Train at the crossing! The overpass money went to a stadium. Only ${steps} spaces.`, { quick: true });
    await moveSteps(p, steps);
    await landOn(p, a + b);
    if (a === b && !p.jail) {
      const bonus = mx(25);
      p.cash += bonus; UI.money(p, bonus); SFX.coin();
      await UI.say(`Doubles bonus: $${bonus}! Straight into your pocket.`, { quick: true });
    }
    await goTick();
    saveGame();
  }
}
