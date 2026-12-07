// Tiny Web Audio synth for sound effects. No files needed.
'use strict';

const SFX = (() => {
  let ctx = null, master = null, on = true;
  try { on = localStorage.getItem('slumopoly_sound') !== 'off'; } catch (e) {}

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);
  }

  function tone(freq, dur, type = 'sine', vol = 0.5, delay = 0, slide = 0) {
    if (!on || !ctx) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function noise(dur, vol = 0.3, delay = 0, hp = 800) {
    if (!on || !ctx) return;
    const t = ctx.currentTime + delay;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t);
  }

  return {
    init,
    get on() { return on; },
    toggle() { on = !on; try { localStorage.setItem('slumopoly_sound', on ? 'on' : 'off'); } catch (e) {} return on; },
    dice() { for (let i = 0; i < 7; i++) noise(0.04, 0.35, i * 0.06 + Math.random() * 0.02, 1500); },
    land() { noise(0.05, 0.4, 0, 400); tone(140, 0.08, 'sine', 0.4); },
    step() { tone(520 + Math.random() * 60, 0.05, 'triangle', 0.18); },
    coin() { tone(988, 0.08, 'square', 0.12); tone(1319, 0.25, 'square', 0.12, 0.07); },
    pay() { tone(440, 0.1, 'triangle', 0.25); tone(330, 0.18, 'triangle', 0.25, 0.09); },
    buy() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, 'triangle', 0.25, i * 0.07)); },
    build() { noise(0.06, 0.3, 0, 600); tone(392, 0.1, 'square', 0.12, 0.05); tone(523, 0.14, 'square', 0.12, 0.12); },
    jail() { tone(220, 0.25, 'sawtooth', 0.18); tone(165, 0.4, 'sawtooth', 0.18, 0.2); },
    card() { noise(0.12, 0.25, 0, 2500); tone(880, 0.08, 'sine', 0.15, 0.08); },
    click() { tone(700, 0.04, 'triangle', 0.15); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.2, 'triangle', 0.25, i * 0.11)); },
    lose() { [392, 349, 311, 262].forEach((f, i) => tone(f, 0.3, 'triangle', 0.25, i * 0.18)); },
    blip() { tone(300 + Math.random() * 200, 0.03, 'square', 0.04); },
  };
})();
