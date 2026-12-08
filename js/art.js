// Slumopoly vector art, all drawn in code.
'use strict';

const ART = {};

// Shared gradient definitions, injected once into the page.
ART.defs = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <radialGradient id="gHead" cx="40%" cy="35%" r="75%">
    <stop offset="0" stop-color="#c79bff"/><stop offset=".6" stop-color="#9b5cf0"/><stop offset="1" stop-color="#6c2fc4"/>
  </radialGradient>
  <radialGradient id="gSnout" cx="45%" cy="30%" r="80%">
    <stop offset="0" stop-color="#ead9ff"/><stop offset="1" stop-color="#b98ff2"/>
  </radialGradient>
  <radialGradient id="gBody" cx="45%" cy="25%" r="80%">
    <stop offset="0" stop-color="#b78af9"/><stop offset="1" stop-color="#6a2dc2"/>
  </radialGradient>
  <radialGradient id="gCheek" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#ff8fb8" stop-opacity=".9"/><stop offset="1" stop-color="#ff8fb8" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffe680"/><stop offset=".5" stop-color="#f5b800"/><stop offset="1" stop-color="#c77d00"/>
  </linearGradient>
  <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#7fc4e8"/><stop offset=".35" stop-color="#d9f2ff"/><stop offset=".6" stop-color="#9fd6f2"/><stop offset="1" stop-color="#4a98c4"/>
  </linearGradient>
  <linearGradient id="gSilver" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b9c2cc"/><stop offset="1" stop-color="#7a8591"/>
  </linearGradient>
  <radialGradient id="gRed" cx="40%" cy="30%" r="80%">
    <stop offset="0" stop-color="#ff6a5c"/><stop offset="1" stop-color="#b3150d"/>
  </radialGradient>
  <radialGradient id="gOrangeBall" cx="35%" cy="30%" r="80%">
    <stop offset="0" stop-color="#ffb066"/><stop offset=".7" stop-color="#f07a12"/><stop offset="1" stop-color="#b5520a"/>
  </radialGradient>
  <linearGradient id="gBox" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f3dfb5"/><stop offset="1" stop-color="#c99f5c"/>
  </linearGradient>
  <linearGradient id="gTruck" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#4fa3ff"/><stop offset="1" stop-color="#1650a8"/>
  </linearGradient>
  <linearGradient id="gCorn" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ffe45c"/><stop offset=".5" stop-color="#ffd000"/><stop offset="1" stop-color="#d9a400"/>
  </linearGradient>
  <linearGradient id="gHusk" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#8fe06a"/><stop offset="1" stop-color="#2f8a2a"/>
  </linearGradient>
  <linearGradient id="gTrain" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#4a4f5a"/><stop offset="1" stop-color="#16181d"/>
  </linearGradient>
  <linearGradient id="gHouse" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#5fe07f"/><stop offset="1" stop-color="#16903a"/>
  </linearGradient>
  <linearGradient id="gApt" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ff6b5e"/><stop offset="1" stop-color="#b3150d"/>
  </linearGradient>
</defs></svg>`;

// The host: the purple hippo, in a smooth vector style.
ART.hippo = () => `
<svg class="hippo" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="224" rx="70" ry="7" fill="rgba(0,0,0,.25)"/>
  <g class="hippo-body">
    <path d="M30 230 C30 175 60 158 100 158 C140 158 170 175 170 230 Z" fill="url(#gBody)"/>
    <path d="M62 230 C62 192 80 182 100 182 C120 182 138 192 138 230 Z" fill="#d9c0ff" opacity=".85"/>
    <g class="bowtie" transform="translate(100 168)">
      <path d="M0 0 L-24 -12 L-24 12 Z" fill="url(#gGold)" stroke="#9a6200" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0 0 L24 -12 L24 12 Z" fill="url(#gGold)" stroke="#9a6200" stroke-width="2" stroke-linejoin="round"/>
      <circle r="6" fill="#ffd84a" stroke="#9a6200" stroke-width="2"/>
    </g>
  </g>
  <g class="hippo-head">
    <g class="ear ear-l"><circle cx="48" cy="38" r="20" fill="url(#gHead)" stroke="#4b1a95" stroke-width="3"/><circle cx="48" cy="38" r="10" fill="#ff9fc4"/></g>
    <g class="ear ear-r"><circle cx="152" cy="38" r="20" fill="url(#gHead)" stroke="#4b1a95" stroke-width="3"/><circle cx="152" cy="38" r="10" fill="#ff9fc4"/></g>
    <ellipse cx="100" cy="88" rx="74" ry="64" fill="url(#gHead)" stroke="#4b1a95" stroke-width="3"/>
    <ellipse cx="80" cy="44" rx="26" ry="10" fill="#fff" opacity=".25" transform="rotate(-18 80 44)"/>
    <ellipse cx="44" cy="112" rx="18" ry="11" fill="url(#gCheek)"/>
    <ellipse cx="156" cy="112" rx="18" ry="11" fill="url(#gCheek)"/>
    <g class="eyes">
      <g class="eyeballs">
        <ellipse cx="72" cy="72" rx="17" ry="20" fill="#fff" stroke="#4b1a95" stroke-width="3"/>
        <ellipse cx="128" cy="72" rx="17" ry="20" fill="#fff" stroke="#4b1a95" stroke-width="3"/>
        <g class="pupils">
          <circle cx="75" cy="76" r="9" fill="#1c0d33"/><circle cx="131" cy="76" r="9" fill="#1c0d33"/>
          <circle cx="78" cy="72" r="3.2" fill="#fff"/><circle cx="134" cy="72" r="3.2" fill="#fff"/>
        </g>
        <g class="lids">
          <ellipse cx="72" cy="72" rx="18.5" ry="21.5" fill="#9b5cf0" stroke="#4b1a95" stroke-width="3"/>
          <ellipse cx="128" cy="72" rx="18.5" ry="21.5" fill="#9b5cf0" stroke="#4b1a95" stroke-width="3"/>
        </g>
      </g>
      <g class="eyes-happy" fill="none" stroke="#1c0d33" stroke-width="6" stroke-linecap="round">
        <path d="M58 78 Q72 60 86 78"/><path d="M114 78 Q128 60 142 78"/>
      </g>
      <g class="brows">
        <path d="M54 46 Q72 36 88 46" stroke="#4b1a95" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M112 46 Q128 36 146 46" stroke="#4b1a95" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>
      <g class="brows-sad" stroke="#4b1a95" stroke-width="5" fill="none" stroke-linecap="round">
        <path d="M54 52 Q70 40 88 38"/><path d="M112 38 Q130 40 146 52"/>
      </g>
      <g class="brows-up" stroke="#4b1a95" stroke-width="5" fill="none" stroke-linecap="round">
        <path d="M54 38 Q72 24 88 36"/><path d="M112 36 Q128 24 146 38"/>
      </g>
      <path class="sweat" d="M160 40 C166 50 168 56 163 60 C158 62 154 57 156 52 Z" fill="#8fd3ff" stroke="#3a8fd0" stroke-width="2"/>
    </g>
    <ellipse cx="100" cy="124" rx="60" ry="38" fill="url(#gSnout)" stroke="#4b1a95" stroke-width="3"/>
    <ellipse cx="80" cy="112" rx="6.5" ry="9" fill="#5a2a9c"/>
    <ellipse cx="120" cy="112" rx="6.5" ry="9" fill="#5a2a9c"/>
    <path class="mouth-closed" d="M72 138 Q100 156 128 138" stroke="#4b1a95" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path class="mouth-frown" d="M76 150 Q100 134 124 150" stroke="#4b1a95" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <g class="mouth-o"><ellipse cx="100" cy="148" rx="13" ry="15" fill="#5c1240" stroke="#4b1a95" stroke-width="4"/><ellipse cx="100" cy="155" rx="7" ry="4" fill="#ff7aa8"/></g>
    <g class="mouth-open">
      <path d="M72 136 Q100 170 128 136 Q100 144 72 136 Z" fill="#5c1240" stroke="#4b1a95" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="100" cy="152" rx="12" ry="5" fill="#ff7aa8"/>
    </g>
  </g>
</svg>`;

// Player tokens. Each one sits on a colored base disc drawn by CSS.
ART.token = {
  jar: `<svg viewBox="0 0 64 64">
    <rect x="18" y="8" width="28" height="9" rx="3" fill="url(#gSilver)" stroke="#55606b" stroke-width="1.5"/>
    <line x1="19" y1="12.5" x2="45" y2="12.5" stroke="#7a8591" stroke-width="1"/>
    <path d="M20 17 h24 v4 c6 3 8 7 8 14 v15 c0 6 -4 9 -10 9 h-20 c-6 0 -10 -3 -10 -9 v-15 c0 -7 2 -11 8 -14 Z" fill="url(#gGlass)" stroke="#2f6f96" stroke-width="2" opacity=".95"/>
    <path d="M17 33 c0 -5 2 -8 5 -10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    <rect x="22" y="38" width="20" height="13" rx="4" fill="#ffffff" opacity=".22"/>
  </svg>`,
  cardinal: `<svg viewBox="0 0 64 64">
    <path d="M14 40 L4 52 L18 46 Z" fill="#9e1208"/>
    <path d="M12 40 C12 26 22 18 34 18 L38 8 L44 18 C52 22 54 30 52 36 C50 48 38 54 26 52 C18 51 12 47 12 40 Z" fill="url(#gRed)" stroke="#7a0d06" stroke-width="2"/>
    <path d="M40 24 C44 24 48 27 48 31 L40 32 Z" fill="#1d1d1d"/>
    <path d="M47 27 L59 31 L47 35 Z" fill="#ffb020" stroke="#b86e00" stroke-width="1.5"/>
    <circle cx="42" cy="27" r="2.6" fill="#fff"/><circle cx="42.5" cy="27.4" r="1.4" fill="#000"/>
    <path d="M20 36 C26 32 34 34 36 42 C30 46 22 44 20 36 Z" fill="#c81d12" stroke="#7a0d06" stroke-width="1.5"/>
    <path d="M24 52 L22 59 M30 52 L30 59" stroke="#7a4a2a" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  cart: `<svg viewBox="0 0 64 64">
    <path d="M4 12 L12 12 L18 42 L50 42" stroke="#4d5560" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M14 18 L58 18 L52 36 L18 36 Z" fill="url(#gSilver)" stroke="#4d5560" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M24 18 L25 36 M34 18 L34 36 M44 18 L43 36 M15 27 L55 27" stroke="#6b747f" stroke-width="2"/>
    <rect x="16" y="20" width="10" height="7" rx="1" fill="#e8412f"/>
    <circle cx="22" cy="51" r="5" fill="#2a2e34" stroke="#9aa3ad" stroke-width="2"/>
    <circle cx="46" cy="51" r="5" fill="#2a2e34" stroke="#9aa3ad" stroke-width="2"/>
  </svg>`,
  ball: `<svg viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="25" fill="url(#gOrangeBall)" stroke="#7a3500" stroke-width="2.5"/>
    <path d="M7 32 H57 M32 7 V57" stroke="#3a1a00" stroke-width="2.2"/>
    <path d="M14 14 C24 24 24 40 14 50 M50 14 C40 24 40 40 50 50" stroke="#3a1a00" stroke-width="2.2" fill="none"/>
    <ellipse cx="22" cy="19" rx="7" ry="4" fill="#fff" opacity=".35" transform="rotate(-35 22 19)"/>
  </svg>`,
  pizza: `<svg viewBox="0 0 64 64">
    <path d="M10 22 L18 6 L54 6 L54 22 Z" fill="url(#gBox)" stroke="#8a6227" stroke-width="2" stroke-linejoin="round"/>
    <rect x="6" y="22" width="52" height="30" rx="3" fill="url(#gBox)" stroke="#8a6227" stroke-width="2"/>
    <rect x="6" y="22" width="52" height="7" fill="#e5c78d" stroke="#8a6227" stroke-width="2"/>
    <path d="M16 36 L48 36 L32 50 Z" fill="#ffcf5a" stroke="#c97a1b" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="27" cy="40" r="3" fill="#d1321f"/><circle cx="37" cy="40" r="3" fill="#d1321f"/><circle cx="32" cy="45" r="2.6" fill="#d1321f"/>
    <text x="32" y="17" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="8" fill="#b3150d">PIZZA</text>
  </svg>`,
  truck: `<svg viewBox="0 0 64 64">
    <path d="M4 40 L4 30 L30 30 L30 18 L44 18 L52 30 L60 31 L60 42 L4 42 Z" fill="url(#gTruck)" stroke="#0e3577" stroke-width="2" stroke-linejoin="round"/>
    <path d="M33 21 L42 21 L48 30 L33 30 Z" fill="#cfeaff" stroke="#0e3577" stroke-width="1.5"/>
    <rect x="4" y="34" width="56" height="3" fill="#0e3577" opacity=".35"/>
    <rect x="56" y="33" width="4" height="4" fill="#ffe680"/>
    <circle cx="16" cy="44" r="7" fill="#22252b" stroke="#a7b0ba" stroke-width="2.5"/>
    <circle cx="48" cy="44" r="7" fill="#22252b" stroke="#a7b0ba" stroke-width="2.5"/>
  </svg>`,
  corn: `<svg viewBox="0 0 64 64">
    <ellipse cx="32" cy="28" rx="12" ry="23" fill="url(#gCorn)" stroke="#a87700" stroke-width="2"/>
    <g stroke="#c99600" stroke-width="1.3" opacity=".8">
      <path d="M22 16 H42 M20 23 H44 M20 30 H44 M21 37 H43 M24 44 H40"/>
      <path d="M27 7 V50 M32 5 V51 M37 7 V50"/>
    </g>
    <path d="M32 60 C18 56 12 44 14 30 C20 40 26 46 32 48 Z" fill="url(#gHusk)" stroke="#226b1f" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 60 C46 56 52 44 50 30 C44 40 38 46 32 48 Z" fill="url(#gHusk)" stroke="#226b1f" stroke-width="2" stroke-linejoin="round"/>
  </svg>`,
  train: `<svg viewBox="0 0 64 64">
    <rect x="8" y="16" width="40" height="28" rx="4" fill="url(#gTrain)" stroke="#000" stroke-width="2"/>
    <rect x="34" y="8" width="18" height="36" rx="3" fill="url(#gTrain)" stroke="#000" stroke-width="2"/>
    <rect x="38" y="13" width="10" height="9" rx="1.5" fill="#ffe680" stroke="#000" stroke-width="1.5"/>
    <rect x="8" y="30" width="44" height="5" fill="#e8412f"/>
    <rect x="12" y="20" width="16" height="7" rx="1.5" fill="#6e7684"/>
    <path d="M52 44 L60 52 L4 52 L8 44 Z" fill="#30343c" stroke="#000" stroke-width="1.5"/>
    <circle cx="18" cy="49" r="5" fill="#1a1c20" stroke="#8b939e" stroke-width="2"/>
    <circle cx="34" cy="49" r="5" fill="#1a1c20" stroke="#8b939e" stroke-width="2"/>
    <circle cx="48" cy="49" r="5" fill="#1a1c20" stroke="#8b939e" stroke-width="2"/>
  </svg>`,
};

ART.house = `<svg viewBox="0 0 20 20"><path d="M2 10 L10 3 L18 10 L18 18 L2 18 Z" fill="url(#gHouse)" stroke="#0c5a22" stroke-width="1.6" stroke-linejoin="round"/><rect x="8" y="12" width="4" height="6" fill="#0c5a22"/></svg>`;
ART.apt = `<svg viewBox="0 0 28 20"><rect x="2" y="3" width="24" height="16" rx="1.5" fill="url(#gApt)" stroke="#6e0b05" stroke-width="1.6"/><g fill="#ffe9a8"><rect x="5" y="6" width="4" height="3"/><rect x="12" y="6" width="4" height="3"/><rect x="19" y="6" width="4" height="3"/><rect x="5" y="12" width="4" height="3"/><rect x="19" y="12" width="4" height="3"/></g><rect x="12" y="12" width="4" height="7" fill="#6e0b05"/></svg>`;

// Small icons for special spaces.
ART.icon = {
  park: `<svg viewBox="0 0 40 40"><rect x="18" y="24" width="4" height="12" fill="#7a4a2a"/><circle cx="20" cy="16" r="11" fill="#2fb34a" stroke="#1c6e2c" stroke-width="2"/><circle cx="13" cy="21" r="7" fill="#35c452" stroke="#1c6e2c" stroke-width="2"/><circle cx="27" cy="21" r="7" fill="#35c452" stroke="#1c6e2c" stroke-width="2"/><path d="M4 36 H36" stroke="#1c6e2c" stroke-width="3" stroke-linecap="round"/></svg>`,
  water: `<svg viewBox="0 0 40 40"><path d="M2 26 Q8 20 14 26 T26 26 T38 26 V38 H2 Z" fill="#3aa0e8"/><path d="M6 16 L20 6 L34 16" fill="none" stroke="#2f8a2a" stroke-width="3"/><rect x="14" y="14" width="12" height="10" fill="#7a4a2a"/></svg>`,
  bsu: `<svg viewBox="0 0 40 40"><path d="M4 16 L20 7 L36 16 Z" fill="#c8102e" stroke="#6e0b05" stroke-width="1.5"/><rect x="7" y="17" width="26" height="15" fill="#f3e2c8" stroke="#6e0b05" stroke-width="1.5"/><g fill="#c8102e"><rect x="10" y="19" width="3" height="11"/><rect x="18.5" y="19" width="3" height="11"/><rect x="27" y="19" width="3" height="11"/></g><rect x="4" y="32" width="32" height="4" fill="#6e0b05"/></svg>`,
  minnetrista: `<svg viewBox="0 0 40 40"><path d="M6 18 L20 8 L34 18 Z" fill="#7a3b1e" stroke="#3c1c0c" stroke-width="1.5"/><rect x="8" y="18" width="24" height="16" fill="#d8b58a" stroke="#3c1c0c" stroke-width="1.5"/><path d="M17 34 V26 a3 3 0 0 1 6 0 V34" fill="#3c1c0c"/><g fill="#5ea6d6"><rect x="11" y="21" width="4" height="4"/><rect x="25" y="21" width="4" height="4"/></g><path d="M2 36 H38" stroke="#2f8a2a" stroke-width="3"/></svg>`,
  card_bb: `<svg viewBox="0 0 40 40"><rect x="8" y="10" width="24" height="24" rx="2" fill="#d2a46a" stroke="#6b4421" stroke-width="2"/><path d="M5 12 L20 3 L35 12 Z" fill="#a0522d" stroke="#6b4421" stroke-width="2" stroke-linejoin="round"/><rect x="12" y="15" width="16" height="12" fill="#fff8e6" stroke="#6b4421" stroke-width="1.5"/><path d="M20 24 c-6 -4 -6 -8 -3 -8 c1.5 0 2.5 1 3 2 c.5 -1 1.5 -2 3 -2 c3 0 3 4 -3 8 z" fill="#e8412f"/></svg>`,
  card_so: `<svg viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="28" rx="3" fill="#ffd84a" stroke="#9a6200" stroke-width="2"/><circle cx="14" cy="15" r="4" fill="#b9c2cc"/><circle cx="26" cy="15" r="4" fill="#b9c2cc"/><circle cx="14" cy="26" r="4" fill="#e8412f"/><circle cx="26" cy="26" r="4" fill="#b9c2cc"/><text x="20" y="22" text-anchor="middle" font-size="7" font-family="Arial Black,Arial" fill="#9a6200">$</text></svg>`,
  sewer: `<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="14" fill="#5c636d" stroke="#2a2e34" stroke-width="2"/><g stroke="#2a2e34" stroke-width="2"><path d="M10 22 H30 M20 12 V32 M13 15 L27 29 M27 15 L13 29"/></g><path d="M8 8 q3 -4 6 0 t6 0" stroke="#6bbf59" stroke-width="2" fill="none"/></svg>`,
  payday: `<svg viewBox="0 0 40 40"><rect x="4" y="10" width="32" height="20" rx="3" fill="#7bd17b" stroke="#2f7a2f" stroke-width="2"/><circle cx="20" cy="20" r="6" fill="#a8e6a8" stroke="#2f7a2f" stroke-width="1.5"/><text x="20" y="23.5" text-anchor="middle" font-size="9" font-family="Arial Black,Arial" fill="#2f7a2f">$</text><path d="M30 4 L36 10 M36 4 L30 10" stroke="#e8412f" stroke-width="3" stroke-linecap="round"/></svg>`,
  free: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#1f8fe8" stroke="#0e4f8a" stroke-width="2"/><text x="20" y="27" text-anchor="middle" font-size="20" font-family="Arial Black,Arial" font-weight="900" fill="#fff">P</text></svg>`,
  cop: `<svg viewBox="0 0 40 40"><circle cx="20" cy="24" r="11" fill="#f2c9a0" stroke="#6b4421" stroke-width="2"/><path d="M7 16 Q20 4 33 16 L31 19 H9 Z" fill="#1d3b8a" stroke="#0b1f4d" stroke-width="2"/><circle cx="20" cy="12" r="2.5" fill="#ffd84a"/><circle cx="16" cy="24" r="1.6"/><circle cx="24" cy="24" r="1.6"/><path d="M15 29 Q20 26 25 29" stroke="#000" stroke-width="1.6" fill="none"/></svg>`,
};

// ---------- rival portraits ----------
ART.face = {
  sammy: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="49" fill="#1d2a4a"/>
    <path d="M14 100 C16 80 30 72 50 72 C70 72 84 80 86 100 Z" fill="#2b3550"/>
    <path d="M40 72 L50 92 L60 72 Z" fill="#fff"/><path d="M47 76 L53 76 L55 96 L50 100 L45 96 Z" fill="#d62b1e"/>
    <path d="M30 76 L44 72 L48 92 Z M70 76 L56 72 L52 92 Z" fill="#1c2236"/>
    <circle cx="35" cy="84" r="2.6" fill="#ffd84a"/>
    <ellipse cx="50" cy="45" rx="23" ry="27" fill="#f1c39a" stroke="#7a4a2a" stroke-width="2"/>
    <path d="M26 40 C24 18 44 12 54 14 C70 15 78 26 74 40 C70 30 58 24 44 26 C36 28 30 34 26 40 Z" fill="#14161c"/>
    <path d="M40 18 C50 14 62 16 68 22" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/>
    <path d="M34 42 Q41 38 47 42 M53 42 Q59 38 66 42" stroke="#3a2210" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M35 47 Q41 44 46 47 M54 47 Q59 44 65 47" stroke="#1c0d0d" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M50 48 Q53 55 49 57" stroke="#a8724a" stroke-width="2" fill="none"/>
    <path d="M38 61 Q44 58 50 60 Q56 58 62 61" stroke="#14161c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M42 65 Q52 69 60 63" stroke="#7a2a1a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </svg>`,
  bubba: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="49" fill="#3e5b2a"/>
    <path d="M10 100 C12 78 28 70 50 70 C72 70 88 78 90 100 Z" fill="#c0392b"/>
    <path d="M10 100 C12 78 28 70 50 70 C72 70 88 78 90 100 Z" fill="url(#gPlaid)" opacity=".55"/>
    <ellipse cx="50" cy="50" rx="27" ry="28" fill="#f0b48c" stroke="#7a4a2a" stroke-width="2"/>
    <circle cx="32" cy="56" r="6" fill="#ff8a7a" opacity=".55"/><circle cx="68" cy="56" r="6" fill="#ff8a7a" opacity=".55"/>
    <path d="M23 56 C24 82 36 90 50 90 C64 90 76 82 77 56 C70 66 60 68 50 66 C40 68 30 66 23 56 Z" fill="#7a4a24" stroke="#4a2a12" stroke-width="2"/>
    <path d="M40 64 Q50 72 60 64 Q50 68 40 64 Z" fill="#5c1a1a"/><rect x="47" y="64" width="5" height="3" fill="#fff"/>
    <circle cx="40" cy="46" r="3.4" fill="#1c0d0d"/><circle cx="60" cy="46" r="3.4" fill="#1c0d0d"/>
    <path d="M34 40 L45 41 M55 41 L66 40" stroke="#4a2a12" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="50" cy="54" rx="5" ry="4" fill="#e09a74"/>
    <path d="M20 36 C20 12 80 12 80 36 Z" fill="#6b7b3a" stroke="#2f3a16" stroke-width="2"/>
    <path d="M28 24 q6 -4 10 2 q-6 4 -10 -2 M50 18 q8 -2 9 4 q-7 2 -9 -4 M62 28 q6 -3 9 3 q-6 3 -9 -3 M36 32 q5 -2 8 2" fill="#3d4a1c"/>
    <path d="M40 22 q4 -3 7 1 q-4 3 -7 -1 M66 22 q4 -2 6 2" fill="#a08b4a"/>
    <path d="M16 36 H84 Q86 41 80 42 H20 Q14 41 16 36 Z" fill="#55632c" stroke="#2f3a16" stroke-width="2"/>
  </svg>`,
  dan: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="49" fill="#2a0a0a"/>
    <path d="M14 100 C16 80 30 72 50 72 C70 72 84 80 86 100 Z" fill="#111"/>
    <path d="M42 72 L50 90 L58 72 Z" fill="#eee"/><path d="M47 75 L53 75 L54 94 L50 98 L46 94 Z" fill="#ffd84a"/>
    <path d="M28 30 L20 6 L38 24 Z M72 30 L80 6 L62 24 Z" fill="#f2e6c8" stroke="#6b5a2a" stroke-width="2"/>
    <ellipse cx="50" cy="46" rx="24" ry="27" fill="#d9262b" stroke="#6e0b05" stroke-width="2"/>
    <path d="M27 36 C28 20 40 16 50 26 C60 16 72 20 73 36 C66 30 58 28 50 34 C42 28 34 30 27 36 Z" fill="#111"/>
    <path d="M34 42 L46 46 M66 42 L54 46" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="40" cy="49" rx="5" ry="3.5" fill="#ffd84a"/><ellipse cx="60" cy="49" rx="5" ry="3.5" fill="#ffd84a"/>
    <rect x="39" y="46" width="2" height="6" fill="#111"/><rect x="59" y="46" width="2" height="6" fill="#111"/>
    <path d="M36 60 Q50 72 64 60 Q50 66 36 60 Z" fill="#fff" stroke="#6e0b05" stroke-width="2"/>
    <path d="M44 72 L50 86 L56 72 Z" fill="#111"/>
  </svg>`,
  brenda: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="49" fill="#7a4fa8"/>
    <path d="M14 100 C16 80 30 72 50 72 C70 72 84 80 86 100 Z" fill="#e88aa8"/>
    <circle cx="20" cy="40" r="10" fill="#d8c8a8"/><circle cx="80" cy="40" r="10" fill="#d8c8a8"/>
    <circle cx="26" cy="24" r="11" fill="#d8c8a8"/><circle cx="74" cy="24" r="11" fill="#d8c8a8"/><circle cx="50" cy="16" r="13" fill="#d8c8a8"/>
    <circle cx="38" cy="16" r="10" fill="#e5d7bb"/><circle cx="62" cy="16" r="10" fill="#e5d7bb"/>
    <ellipse cx="50" cy="48" rx="23" ry="26" fill="#f3c7a3" stroke="#7a4a2a" stroke-width="2"/>
    <circle cx="27" cy="58" r="3.5" fill="#ffd84a"/><circle cx="73" cy="58" r="3.5" fill="#ffd84a"/>
    <circle cx="40" cy="46" r="7.5" fill="#fff" fill-opacity=".5" stroke="#6b2a8a" stroke-width="2.5"/><circle cx="60" cy="46" r="7.5" fill="#fff" fill-opacity=".5" stroke="#6b2a8a" stroke-width="2.5"/>
    <path d="M47.5 46 H52.5" stroke="#6b2a8a" stroke-width="2.5"/>
    <circle cx="40" cy="47" r="2.6" fill="#1c0d0d"/><circle cx="60" cy="47" r="2.6" fill="#1c0d0d"/>
    <path d="M42 62 Q50 67 58 62" stroke="#c0263b" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="56" r="4.5" fill="#ff8aa0" opacity=".5"/><circle cx="66" cy="56" r="4.5" fill="#ff8aa0" opacity=".5"/>
  </svg>`,
};
ART.defs = ART.defs.replace('</defs>', `<pattern id="gPlaid" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="none"/><rect width="10" height="3" fill="#1c1c1c"/><rect width="3" height="10" fill="#1c1c1c"/></pattern></defs>`);

// ---------- street scenes (postcards) ----------
(() => {
  const win = (x, y, w = 7, h = 8, c = '#ffe9a8') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#3a2a1a" stroke-width="1"/>`;
  const house = (x, base, w, h, body, roof, opt = {}) => {
    let s = `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${body}" stroke="#2a1a10" stroke-width="1.5"/>`;
    s += `<path d="M${x - 4} ${base - h} L${x + w / 2} ${base - h - w * 0.45} L${x + w + 4} ${base - h} Z" fill="${roof}" stroke="#2a1a10" stroke-width="1.5" stroke-linejoin="round"/>`;
    s += `<rect x="${x + w / 2 - 5}" y="${base - 16}" width="10" height="16" fill="#5a3a20" stroke="#2a1a10" stroke-width="1"/>`;
    s += win(x + 6, base - h + 8) + win(x + w - 13, base - h + 8);
    if (opt.board) s += `<path d="M${x + w - 14} ${base - h + 9} l9 8 M${x + w - 14} ${base - h + 15} l9 -5" stroke="#8a6a3a" stroke-width="2.5"/>`;
    if (opt.porch) s += `<rect x="${x - 2}" y="${base - 18}" width="${w + 4}" height="3" fill="#7a5a3a"/>`;
    return s;
  };
  const tree = (x, base, s = 1) => `<rect x="${x - 2 * s}" y="${base - 14 * s}" width="${4 * s}" height="${14 * s}" fill="#6b4421"/><circle cx="${x}" cy="${base - 22 * s}" r="${12 * s}" fill="#2f9a48" stroke="#1c6e2c" stroke-width="1.5"/><circle cx="${x - 7 * s}" cy="${base - 16 * s}" r="${7 * s}" fill="#38b252"/>`;
  const car = (x, base, c = '#c0392b') => `<path d="M${x} ${base - 6} l4 -7 h18 l5 7 h6 v6 h-37 z" fill="${c}" stroke="#2a1a10" stroke-width="1.2"/><circle cx="${x + 7}" cy="${base}" r="3.4" fill="#222"/><circle cx="${x + 27}" cy="${base}" r="3.4" fill="#222"/>`;
  const couch = (x, base) => `<rect x="${x}" y="${base - 10}" width="26" height="8" rx="2" fill="#8a6a3a" stroke="#3a2a1a"/><rect x="${x - 2}" y="${base - 14}" width="5" height="12" rx="2" fill="#7a5a2a"/><rect x="${x + 23}" y="${base - 14}" width="5" height="12" rx="2" fill="#7a5a2a"/>`;
  const sign = (x, y, w, txt, bg = '#e8412f', fg = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="2" fill="${bg}" stroke="#2a1a10" stroke-width="1"/><text x="${x + w / 2}" y="${y + 9}" text-anchor="middle" font-family="Arial Black,Arial" font-size="8" fill="${fg}">${txt}</text>`;
  const store = (x, base, w, h, body, awn) => `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${body}" stroke="#2a1a10" stroke-width="1.5"/>` +
    `<path d="M${x} ${base - 22} h${w} l-3 7 h-${w - 6} z" fill="${awn}" stroke="#2a1a10" stroke-width="1"/>` +
    `<rect x="${x + 4}" y="${base - 13}" width="${w - 8}" height="13" fill="#9fd6f2" stroke="#2a1a10" stroke-width="1"/>` +
    [...Array(Math.max(1, Math.floor((h - 30) / 14)))].map((_, r) => [...Array(Math.floor((w - 6) / 12))].map((__, c) => win(x + 5 + c * 12, base - h + 6 + r * 14, 7, 9)).join('')).join('');
  const tall = (x, base, w, h, body) => `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${body}" stroke="#2a1a10" stroke-width="1.5"/>` +
    [...Array(Math.floor((h - 10) / 12))].map((_, r) => [...Array(Math.floor((w - 4) / 10))].map((__, c) => win(x + 4 + c * 10, base - h + 6 + r * 12, 6, 7)).join('')).join('');
  const B = 112;
  const K = {
    shack: () => `<rect x="0" y="${B - 4}" width="320" height="22" fill="#8bbf5a"/>` +
      `<g transform="rotate(-3 120 ${B})">${house(90, B, 60, 34, '#a89a80', '#6b5a4a', { board: true, porch: true })}</g>` +
      couch(170, B) + `<path d="M210 ${B} l4 -14 M216 ${B} l2 -10 M60 ${B} l-2 -12 M66 ${B} l3 -10" stroke="#5a8a2a" stroke-width="2"/>` + car(230, B + 4, '#7a7a6a') + `<rect x="236" y="${B - 1}" width="4" height="6" fill="#999"/>`,
    pawn: () => `<rect x="0" y="${B}" width="320" height="22" fill="#6b6b6b"/>` + store(20, B, 90, 52, '#d8c8a8', '#2a7ad0') + sign(32, B - 48, 66, 'PAWN & GOLD', '#ffd84a', '#2a1a10') +
      store(118, B, 70, 44, '#c9a07a', '#e8412f') + sign(126, B - 40, 54, 'CASH NOW') +
      `<rect x="200" y="${B - 30}" width="110" height="3" fill="#ccc"/>` + car(204, B + 4, '#2a6ad0') + car(250, B + 4, '#e0a020') + sign(212, B - 26, 70, 'NO CREDIT? OK!', '#fff', '#e8412f'),
    cottage: () => `<rect x="0" y="${B - 4}" width="320" height="22" fill="#8bc95a"/>` + house(40, B, 56, 38, '#bfe0f0', '#5a7a9a') + house(150, B, 56, 36, '#f0e0c0', '#8a5a3a') + tree(260, B, 1.2) +
      `<path d="M0 ${B - 8} H320" stroke="#999" stroke-width="1"/>` + [...Array(32)].map((_, k) => `<path d="M${k * 10} ${B - 14} l5 6 l5 -6" stroke="#aaa" fill="none"/>`).join(''),
    bungalow: () => `<rect x="0" y="${B - 4}" width="320" height="22" fill="#82c252"/>` + house(70, B, 90, 40, '#e8c39a', '#8a3a2a', { porch: true }) + couch(98, B - 18) + tree(220, B, 1.3) + car(250, B + 4, '#8a2a8a'),
    oldhouse: () => `<rect x="0" y="${B - 4}" width="320" height="22" fill="#7cba4c"/>` + house(60, B, 70, 62, '#c9b98a', '#5a4a3a', { porch: true }) + win(72, B - 40) + win(110, B - 40) +
      house(170, B, 64, 56, '#a8c0c8', '#4a5a6a') + tree(270, B, 1.6) + tree(30, B, 1.1),
    downtown: () => `<rect x="0" y="${B}" width="320" height="22" fill="#777"/>` + tall(10, B, 50, 80, '#b5523a') + store(62, B, 70, 56, '#c9733a', '#2a7a4a') + store(134, B, 60, 64, '#a8402a', '#ffd84a') +
      tall(196, B, 46, 92, '#d8c8a8') + store(244, B, 72, 50, '#b5523a', '#2a5ad0') + `<path d="M0 ${B + 10} H320" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/><rect x="150" y="${B + 3}" width="18" height="6" rx="2" fill="#f39c12"/><path d="M152 ${B + 3} l4 -6 l4 6" fill="#f39c12"/>`,
    riverhouse: () => `<rect x="0" y="${B - 4}" width="320" height="10" fill="#7cba4c"/><rect x="0" y="${B + 6}" width="320" height="16" fill="#3a8fd0"/><path d="M0 ${B + 12} q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#9fd6f2" fill="none"/>` +
      house(50, B, 58, 40, '#f0d8a8', '#3a6a3a') + house(170, B, 58, 44, '#e0e0e0', '#8a3a2a') + tree(140, B, 1.2) + tree(270, B, 1.4),
    campus: () => `<rect x="0" y="${B - 4}" width="320" height="22" fill="#7cba4c"/>` + tall(20, B, 90, 64, '#a8402a') + `<path d="M18 ${B - 64} L65 ${B - 84} L112 ${B - 64} Z" fill="#7a2a1a"/>` +
      house(150, B, 60, 40, '#f0f0e0', '#c8102e', { porch: true }) + couch(160, B - 18) + `<rect x="240" y="${B - 60}" width="3" height="60" fill="#888"/><path d="M243 ${B - 60} h30 v16 h-30 z" fill="#c8102e"/>` + tree(295, B),
    village: () => `<rect x="0" y="${B}" width="320" height="22" fill="#777"/>` + store(10, B, 70, 50, '#b5523a', '#c8102e') + sign(18, B - 46, 54, 'PIZZA', '#ffd84a', '#c8102e') + store(82, B, 70, 56, '#8a5a3a', '#2a2a2a') + sign(90, B - 52, 54, 'BAR', '#c8102e') +
      store(154, B, 76, 50, '#c9a07a', '#2a7ad0') + sign(162, B - 46, 60, 'TACOS', '#2a7ad0') + store(232, B, 80, 54, '#a8402a', '#ffd84a') + sign(240, B - 50, 64, 'BOOKS', '#fff', '#c8102e') +
      `<circle cx="120" cy="${B + 8}" r="5" fill="none" stroke="#222" stroke-width="2"/><circle cx="136" cy="${B + 8}" r="5" fill="none" stroke="#222" stroke-width="2"/><path d="M120 ${B + 8} l6 -8 h8 l2 8 M126 ${B} l-2 -4" stroke="#c8102e" stroke-width="2" fill="none"/>`,
    mansion: () => `<rect x="0" y="${B - 4}" width="320" height="22" fill="#5fb84a"/>` + `<rect x="80" y="${B - 62}" width="160" height="62" fill="#b5523a" stroke="#2a1a10" stroke-width="1.5"/><path d="M72 ${B - 62} L160 ${B - 92} L248 ${B - 62} Z" fill="#3a3a4a" stroke="#2a1a10" stroke-width="1.5"/>` +
      [96, 120, 184, 208].map(x => win(x, B - 52, 10, 14) + win(x, B - 30, 10, 14)).join('') + `<rect x="138" y="${B - 56}" width="44" height="56" fill="#f0ebe0"/>` + [140, 152, 164, 176].map(x => `<rect x="${x}" y="${B - 56}" width="4" height="56" fill="#fff" stroke="#bbb"/>`).join('') +
      `<rect x="152" y="${B - 22}" width="16" height="22" fill="#2a4a2a"/>` + tree(40, B, 1.5) + tree(285, B, 1.5) + `<rect x="60" y="${B - 6}" width="200" height="6" fill="#3a8a3a" rx="3"/>`,
    strip: () => `<rect x="0" y="${B}" width="320" height="22" fill="#555"/><path d="M0 ${B + 11} H320" stroke="#ffd84a" stroke-width="2"/>` + store(6, B, 78, 44, '#e8d8b8', '#e8412f') + sign(14, B - 42, 62, 'BURGERS', '#e8412f') + store(86, B, 78, 44, '#e8d8b8', '#ffd84a') + sign(94, B - 42, 62, 'CHICKEN', '#ffd84a', '#c8102e') +
      store(166, B, 70, 48, '#d8d8e8', '#2a5ad0') + sign(172, B - 46, 58, 'MATTRESS', '#2a5ad0') + `<rect x="250" y="${B - 80}" width="5" height="80" fill="#888"/><rect x="236" y="${B - 96}" width="34" height="22" rx="3" fill="#c8102e" stroke="#2a1a10"/><text x="253" y="${B - 81}" text-anchor="middle" font-family="Arial Black,Arial" font-size="9" fill="#fff">EAT</text>` +
      car(20, B + 18, '#2a6ad0') + car(90, B + 18, '#e0a020') + car(160, B + 18, '#c0392b') + car(260, B + 18, '#f0f0f0'),
  };
  ART.scene = (kind, name) => `<svg viewBox="0 0 320 134" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky_${kind}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ff"/><stop offset="1" stop-color="#dff1ff"/></linearGradient></defs>
    <rect width="320" height="134" fill="url(#sky_${kind})"/><circle cx="285" cy="24" r="12" fill="#fff6b0"/>
    <ellipse cx="60" cy="26" rx="22" ry="7" fill="#fff" opacity=".85"/><ellipse cx="200" cy="18" rx="28" ry="8" fill="#fff" opacity=".7"/>
    ${(K[kind] || K.cottage)()}
    <g transform="translate(8 30)"><rect x="0" y="0" width="${Math.min(200, Math.max(60, name.length * 7 + 16))}" height="18" rx="3" fill="#1f7a3a" stroke="#fff" stroke-width="2"/><text x="${Math.min(200, Math.max(60, name.length * 7 + 16)) / 2}" y="13" text-anchor="middle" font-family="Arial,Helvetica" font-weight="bold" font-size="11" fill="#fff" textLength="${Math.min(200, Math.max(60, name.length * 7 + 16)) - 12}" lengthAdjust="spacingAndGlyphs">${name.toUpperCase()}</text></g>
  </svg>`;
})();

// Small icons drawn on street tiles.
ART.mini = {
  shack: `<svg viewBox="0 0 40 30"><g transform="rotate(-6 20 20)"><rect x="8" y="12" width="22" height="14" fill="#a89a80" stroke="#3a2a1a" stroke-width="1.5"/><path d="M5 13 L19 3 L33 13 Z" fill="#6b5a4a" stroke="#3a2a1a" stroke-width="1.5"/><path d="M11 15 l7 6 M11 21 l7 -6" stroke="#8a6a3a" stroke-width="2"/></g></svg>`,
  pawn: `<svg viewBox="0 0 40 30"><rect x="4" y="8" width="32" height="20" fill="#d8c8a8" stroke="#3a2a1a" stroke-width="1.5"/><rect x="6" y="3" width="28" height="8" rx="1" fill="#ffd84a" stroke="#3a2a1a"/><circle cx="14" cy="7" r="2" fill="#c99600"/><circle cx="20" cy="7" r="2" fill="#c99600"/><circle cx="26" cy="7" r="2" fill="#c99600"/><rect x="9" y="16" width="22" height="12" fill="#9fd6f2" stroke="#3a2a1a"/></svg>`,
  cottage: `<svg viewBox="0 0 40 30"><rect x="9" y="13" width="22" height="15" fill="#bfe0f0" stroke="#3a2a1a" stroke-width="1.5"/><path d="M6 14 L20 4 L34 14 Z" fill="#5a7a9a" stroke="#3a2a1a" stroke-width="1.5"/><rect x="17" y="19" width="6" height="9" fill="#5a3a20"/></svg>`,
  bungalow: `<svg viewBox="0 0 40 30"><rect x="5" y="14" width="30" height="14" fill="#e8c39a" stroke="#3a2a1a" stroke-width="1.5"/><path d="M2 15 L20 5 L38 15 Z" fill="#8a3a2a" stroke="#3a2a1a" stroke-width="1.5"/><rect x="10" y="21" width="12" height="5" rx="1" fill="#7a5a2a"/></svg>`,
  oldhouse: `<svg viewBox="0 0 40 30"><rect x="10" y="8" width="20" height="20" fill="#c9b98a" stroke="#3a2a1a" stroke-width="1.5"/><path d="M7 9 L20 1 L33 9 Z" fill="#5a4a3a" stroke="#3a2a1a" stroke-width="1.5"/><rect x="13" y="11" width="4" height="5" fill="#ffe9a8"/><rect x="23" y="11" width="4" height="5" fill="#ffe9a8"/><rect x="17" y="20" width="6" height="8" fill="#5a3a20"/></svg>`,
  downtown: `<svg viewBox="0 0 40 30"><rect x="3" y="10" width="12" height="18" fill="#b5523a" stroke="#3a2a1a"/><rect x="15" y="4" width="11" height="24" fill="#d8c8a8" stroke="#3a2a1a"/><rect x="26" y="12" width="11" height="16" fill="#a8402a" stroke="#3a2a1a"/><g fill="#ffe9a8"><rect x="17" y="7" width="3" height="3"/><rect x="22" y="7" width="3" height="3"/><rect x="17" y="13" width="3" height="3"/><rect x="22" y="13" width="3" height="3"/><rect x="5" y="13" width="3" height="3"/><rect x="10" y="13" width="3" height="3"/></g></svg>`,
  riverhouse: `<svg viewBox="0 0 40 30"><rect x="0" y="24" width="40" height="6" fill="#3a8fd0"/><rect x="8" y="11" width="18" height="13" fill="#f0d8a8" stroke="#3a2a1a" stroke-width="1.5"/><path d="M5 12 L17 3 L29 12 Z" fill="#3a6a3a" stroke="#3a2a1a" stroke-width="1.5"/><circle cx="33" cy="14" r="6" fill="#2f9a48"/></svg>`,
  campus: `<svg viewBox="0 0 40 30"><rect x="6" y="10" width="28" height="18" fill="#a8402a" stroke="#3a2a1a" stroke-width="1.5"/><path d="M4 10 L20 2 L36 10 Z" fill="#7a2a1a" stroke="#3a2a1a"/><g fill="#ffe9a8"><rect x="9" y="14" width="4" height="5"/><rect x="18" y="14" width="4" height="5"/><rect x="27" y="14" width="4" height="5"/></g></svg>`,
  village: `<svg viewBox="0 0 40 30"><rect x="3" y="9" width="34" height="19" fill="#b5523a" stroke="#3a2a1a" stroke-width="1.5"/><rect x="5" y="4" width="14" height="7" rx="1" fill="#ffd84a" stroke="#3a2a1a"/><rect x="21" y="4" width="14" height="7" rx="1" fill="#c8102e" stroke="#3a2a1a"/><rect x="6" y="17" width="28" height="11" fill="#9fd6f2" stroke="#3a2a1a"/></svg>`,
  mansion: `<svg viewBox="0 0 40 30"><rect x="4" y="11" width="32" height="17" fill="#b5523a" stroke="#3a2a1a" stroke-width="1.5"/><path d="M2 11 L20 2 L38 11 Z" fill="#3a3a4a" stroke="#3a2a1a"/><rect x="15" y="12" width="10" height="16" fill="#f0ebe0"/><path d="M17 12 v16 M20 12 v16 M23 12 v16" stroke="#bbb"/></svg>`,
  strip: `<svg viewBox="0 0 40 30"><rect x="2" y="14" width="36" height="14" fill="#e8d8b8" stroke="#3a2a1a" stroke-width="1.5"/><rect x="4" y="10" width="15" height="6" fill="#e8412f" stroke="#3a2a1a"/><rect x="21" y="10" width="15" height="6" fill="#ffd84a" stroke="#3a2a1a"/><rect x="30" y="0" width="3" height="12" fill="#888"/><rect x="26" y="0" width="11" height="6" rx="1" fill="#c8102e"/></svg>`,
};

ART.hazard = {
  pothole: `<svg viewBox="0 0 40 30"><ellipse cx="20" cy="17" rx="17" ry="10" fill="#3a3a3a" stroke="#1a1a1a" stroke-width="2"/><ellipse cx="20" cy="18" rx="11" ry="5.5" fill="#111"/><path d="M4 12 l-3 -3 M36 12 l3 -4 M30 25 l3 4 M8 24 l-3 4" stroke="#1a1a1a" stroke-width="2"/></svg>`,
  couch: `<svg viewBox="0 0 40 30"><rect x="5" y="12" width="30" height="11" rx="3" fill="#8a6a3a" stroke="#3a2a1a" stroke-width="1.8"/><rect x="2" y="9" width="7" height="16" rx="3" fill="#7a5a2a" stroke="#3a2a1a" stroke-width="1.8"/><rect x="31" y="9" width="7" height="16" rx="3" fill="#7a5a2a" stroke="#3a2a1a" stroke-width="1.8"/><path d="M12 15 l3 4 M24 14 l-2 5" stroke="#3a2a1a"/></svg>`,
};

ART.moveIcon = { clip: '&#x1F4CB;', tenant: '&#x1F3C3;', envelope: '&#x2709;&#xFE0F;', arrow: '&#x1F4C8;', drop: '&#x1F6B1;', couch: '&#x1F6CB;&#xFE0F;', wrench: '&#x1F527;', notice: '&#x1F4C4;' };

// ---------- GO mode landmarks ----------
// Landmark drawings for GO mode (see ART.landmark below).
ART.defs = ART.defs.replace('</defs>', `<filter id="fMeh" x="-5%" y="-5%" width="110%" height="110%"><feColorMatrix type="saturate" values="0.55"/><feComponentTransfer><feFuncR type="linear" slope=".92"/><feFuncG type="linear" slope=".9"/><feFuncB type="linear" slope=".88"/></feComponentTransfer></filter>
  <filter id="fDull" x="-5%" y="-5%" width="110%" height="110%"><feColorMatrix type="saturate" values="0.2"/><feComponentTransfer><feFuncR type="linear" slope=".78"/><feFuncG type="linear" slope=".76"/><feFuncB type="linear" slope=".72"/></feComponentTransfer></filter>
  <radialGradient id="gGlow" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#fff6b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6b0" stop-opacity="0"/></radialGradient></defs>`);
(() => {
  const G = 100; // ground line
  const w = (x, y, ww = 8, hh = 9, c = '#ffe9a8') => `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="${c}" stroke="#2a1a10" stroke-width="1"/>`;
  const rows = (x, y, cols, rws, dx, dy, ww, hh, c) => { let s = ''; for (let r = 0; r < rws; r++) for (let k = 0; k < cols; k++) s += w(x + k * dx, y + r * dy, ww, hh, c); return s; };
  const roof = (x, y, ww, hh, c) => `<path d="M${x - 4} ${y} L${x + ww / 2} ${y - hh} L${x + ww + 4} ${y} Z" fill="${c}" stroke="#2a1a10" stroke-width="1.5" stroke-linejoin="round"/>`;
  const box = (x, y, ww, hh, c) => `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="${c}" stroke="#2a1a10" stroke-width="1.5"/>`;
  const door = (x, hh = 16, c = '#5a3a20') => `<rect x="${x}" y="${G - hh}" width="10" height="${hh}" fill="${c}" stroke="#2a1a10" stroke-width="1"/>`;
  const sign = (x, y, ww, txt, bg, fg = '#fff', fs = 8) => `<rect x="${x}" y="${y}" width="${ww}" height="13" rx="2" fill="${bg}" stroke="#2a1a10" stroke-width="1"/><text x="${x + ww / 2}" y="${y + 9.5}" text-anchor="middle" font-family="Arial Black,Arial" font-size="${fs}" fill="${fg}" textLength="${ww - 6}" lengthAdjust="spacingAndGlyphs">${txt}</text>`;
  const truck = (x, c, lift = 0) => `<g transform="translate(${x} ${G - 18 - lift})"><path d="M0 8 V2 H18 V-6 H28 L34 2 H40 V10 H0 Z" fill="${c}" stroke="#2a1a10" stroke-width="1.3"/><rect x="21" y="-4" width="8" height="6" fill="#cfeaff"/>${lift ? `<rect x="6" y="10" width="3" height="${lift}" fill="#555"/><rect x="30" y="10" width="3" height="${lift}" fill="#555"/>` : ''}<circle cx="8" cy="${12 + lift}" r="${5 + lift / 4}" fill="#222" stroke="#999" stroke-width="1.5"/><circle cx="32" cy="${12 + lift}" r="${5 + lift / 4}" fill="#222" stroke="#999" stroke-width="1.5"/></g>`;
  const car = (x, c) => `<g transform="translate(${x} ${G - 10})"><path d="M0 6 l3 -6 h16 l5 6 h5 v5 h-29 z" fill="${c}" stroke="#2a1a10" stroke-width="1.2"/><circle cx="6" cy="11" r="3" fill="#222"/><circle cx="23" cy="11" r="3" fill="#222"/></g>`;
  const tree = (x, s = 1) => `<rect x="${x - 2 * s}" y="${G - 14 * s}" width="${4 * s}" height="${14 * s}" fill="#6b4421"/><circle cx="${x}" cy="${G - 22 * s}" r="${11 * s}" fill="#2f9a48" stroke="#1c6e2c" stroke-width="1.5"/>`;
  const B = {
    drivein: () => box(30, 72, 70, 28, '#f3e3c3') + `<path d="M26 72 h78 l-6 -8 h-66 z" fill="#e8412f" stroke="#2a1a10" stroke-width="1.5"/>` + rows(36, 78, 4, 1, 16, 0, 10, 10, '#9fd6f2') + door(84) +
      `<rect x="106" y="40" width="4" height="60" fill="#888"/>` + sign(96, 28, 44, 'EATS', '#e8412f') + `<path d="M100 78 h40 v4 h-40 z" fill="#ffd84a" stroke="#2a1a10"/><rect x="104" y="82" width="2" height="18" fill="#888"/><rect x="134" y="82" width="2" height="18" fill="#888"/>` + car(108, '#2a7ad0'),
    shacks: () => [0, 1, 2].map(k => { const x = 18 + k * 44, c = ['#a8b88a', '#c9a07a', '#9ab0c8'][k]; return box(x, 72, 34, 28, c) + roof(x, 72, 34, 14, '#6b5a4a') + w(x + 4, 78) + door(x + 20, 14); }).join(''),
    trucklot: () => sign(20, 40, 120, 'BIG TRUCKS', '#2f6b2a', '#ffd84a', 10) + `<rect x="24" y="53" width="3" height="47" fill="#888"/><rect x="133" y="53" width="3" height="47" fill="#888"/>` + truck(18, '#c0392b', 10) + truck(78, '#2a6ad0', 14) + `<path d="M10 100 h140" stroke="#666" stroke-width="2"/>`,
    cstore: () => box(26, 64, 80, 36, '#f0f0f0') + `<rect x="26" y="64" width="80" height="9" fill="#e8412f" stroke="#2a1a10" stroke-width="1.5"/>` + sign(38, 51, 56, 'QUICK STOP', '#2a7ad0') + `<rect x="32" y="78" width="46" height="22" fill="#9fd6f2" stroke="#2a1a10"/>` + door(88, 20) +
      `<rect x="112" y="60" width="38" height="5" fill="#e8412f" stroke="#2a1a10"/><rect x="118" y="65" width="3" height="35" fill="#aaa"/><rect x="141" y="65" width="3" height="35" fill="#aaa"/><rect x="126" y="80" width="10" height="20" rx="2" fill="#2a7ad0" stroke="#2a1a10"/>`,
    factory: () => box(16, 62, 112, 38, '#b5523a') + `<path d="M16 62 l18 -14 v14 l18 -14 v14 l18 -14 v14 l18 -14 v14 l18 -14 v14 l22 -14 v14" fill="#7a3a28" stroke="#2a1a10" stroke-width="1.5" stroke-linejoin="round"/>` + rows(24, 70, 6, 2, 17, 13, 10, 8, '#ffe9a8') + `<rect x="128" y="20" width="14" height="80" fill="#8a3a28" stroke="#2a1a10" stroke-width="1.5"/><rect x="126" y="20" width="18" height="5" fill="#5a2a1a"/>`,
    crossing: () => `<rect x="0" y="92" width="160" height="8" fill="#6b5a4a"/>` + [...Array(16)].map((_, k) => `<rect x="${k * 10 + 2}" y="91" width="6" height="10" fill="#8a6a3a"/>`).join('') + `<path d="M0 93 h160 M0 98 h160" stroke="#999" stroke-width="2"/>` +
      box(96, 58, 50, 32, '#c9a07a') + roof(96, 58, 50, 14, '#5a3a2a') + w(104, 66) + w(130, 66) + `<rect x="40" y="30" width="4" height="62" fill="#eee" stroke="#555"/><path d="M26 40 l30 12 M26 52 l30 -12" stroke="#fff" stroke-width="6"/><path d="M26 40 l30 12 M26 52 l30 -12" stroke="#c00" stroke-width="2" stroke-dasharray="4 4"/><circle cx="34" cy="62" r="5" fill="#e8412f" stroke="#222"/><circle cx="50" cy="62" r="5" fill="#e8412f" stroke="#222"/><rect x="44" y="72" width="44" height="4" fill="#fff" stroke="#c00"/>`,
    hacienda: () => box(18, 60, 124, 40, '#f1d3a1') + `<path d="M14 60 h132 l-6 -10 h-120 z" fill="#c8552a" stroke="#2a1a10" stroke-width="1.5"/>` + [0, 1, 2, 3].map(k => `<path d="M${28 + k * 28} 100 v-20 a9 9 0 0 1 18 0 v20" fill="#7a4a24" stroke="#2a1a10"/>`).join('') + sign(36, 36, 88, 'PUERTO HACIENDA', '#2f8a3a', '#ffe680', 8) + `<rect x="30" y="49" width="3" height="11" fill="#888"/><rect x="127" y="49" width="3" height="11" fill="#888"/>`,
    pawn: () => box(28, 56, 104, 44, '#d8c8a8') + sign(40, 44, 80, 'PAWN & GOLD', '#ffd84a', '#2a1a10') + `<rect x="36" y="70" width="60" height="22" fill="#9fd6f2" stroke="#2a1a10"/>` + [0, 1, 2, 3, 4, 5].map(k => `<rect x="${38 + k * 10}" y="70" width="2" height="22" fill="#444"/>`).join('') + door(110, 26) + `<circle cx="52" cy="35" r="5" fill="#c99600"/><circle cx="64" cy="35" r="5" fill="#c99600"/><circle cx="76" cy="35" r="5" fill="#c99600"/>`,
    carlot: () => `<path d="M6 34 L80 24 L154 34" stroke="#888" stroke-width="1" fill="none"/>` + [...Array(12)].map((_, k) => `<path d="M${12 + k * 12} ${33 - (k < 6 ? k * 1.5 : (11 - k) * 1.5)} l4 8 l4 -8 z" fill="${['#e8412f', '#ffd84a', '#2a7ad0'][k % 3]}"/>`).join('') + sign(46, 46, 70, 'BUY HERE PAY HERE', '#fff', '#e8412f', 7) +
      car(10, '#c0392b') + car(46, '#2a6ad0') + car(82, '#e0a020') + car(118, '#f0f0f0') + `<path d="M14 86 h20 M52 86 h20" stroke="#fff" stroke-width="0"/>`,
    tower: () => `<path d="M40 100 V22 L80 12 L120 22 V100 Z" fill="#b5523a" stroke="#2a1a10" stroke-width="1.5"/><path d="M80 12 V100" stroke="#7a3a28" stroke-width="2"/>` + [...Array(7)].map((_, r) => `<path d="M40 ${32 + r * 10} L80 ${24 + r * 10} L120 ${32 + r * 10}" stroke="#9aa3ad" stroke-width="3" fill="none"/>`).join('') + `<rect x="66" y="88" width="28" height="12" fill="#2a2a2a"/>`,
    victorian: () => box(40, 46, 70, 54, '#c9b98a') + roof(40, 46, 70, 26, '#5a4a3a') + `<rect x="96" y="22" width="20" height="40" fill="#b8a87a" stroke="#2a1a10" stroke-width="1.5"/><path d="M93 22 L106 8 L119 22 Z" fill="#5a4a3a" stroke="#2a1a10"/>` + rows(48, 54, 3, 2, 16, 18, 9, 11) + `<rect x="34" y="80" width="82" height="4" fill="#7a5a3a"/>` + [0, 1, 2, 3, 4].map(k => `<rect x="${36 + k * 19}" y="84" width="3" height="16" fill="#f0ebe0"/>`).join('') + door(70, 16) + tree(140, 1.1),
    church: () => box(36, 58, 70, 42, '#f0ebe0') + roof(36, 58, 70, 22, '#5a5a6a') + `<rect x="98" y="30" width="22" height="70" fill="#f0ebe0" stroke="#2a1a10" stroke-width="1.5"/><path d="M96 30 L109 2 L122 30 Z" fill="#5a5a6a" stroke="#2a1a10"/><path d="M109 0 v-6 M106 -3 h6" stroke="#ffd84a" stroke-width="2"/><path d="M104 48 a5 5 0 0 1 10 0 v8 h-10 z" fill="#5a3a20"/>` +
      `<path d="M46 76 a6 8 0 0 1 12 0 v14 h-12 z M66 76 a6 8 0 0 1 12 0 v14 h-12 z" fill="#8fd3f4" stroke="#2a1a10"/>` + `<path d="M84 100 v-16 a6 6 0 0 1 12 0 v16" fill="#5a3a20" stroke="#2a1a10"/>`,
    mall: () => box(8, 58, 144, 42, '#e8d8c8') + `<rect x="8" y="58" width="144" height="8" fill="#8a7aa8" stroke="#2a1a10" stroke-width="1.5"/>` + sign(56, 38, 48, 'MALL', '#8e44ff', '#fff', 10) + `<rect x="54" y="72" width="52" height="28" fill="#9fd6f2" stroke="#2a1a10"/><path d="M80 72 v28" stroke="#2a1a10"/>` + rows(16, 72, 3, 1, 12, 0, 8, 14, '#cfc0e8') + rows(114, 72, 3, 1, 12, 0, 8, 14, '#cfc0e8'),
    malllot: () => sign(44, 34, 72, 'OLD MALL LOT', '#8e44ff', '#fff', 9) + `<rect x="52" y="47" width="3" height="20" fill="#888"/><rect x="105" y="47" width="3" height="20" fill="#888"/>` +
      `<g transform="translate(10 66)"><rect width="42" height="24" rx="3" fill="#ffd84a" stroke="#2a1a10" stroke-width="1.5"/><rect x="6" y="5" width="22" height="9" fill="#2a2a2a"/><text x="17" y="12" text-anchor="middle" font-family="Arial Black" font-size="5" fill="#ffd84a">TACOS</text><circle cx="10" cy="26" r="4" fill="#222"/><circle cx="32" cy="26" r="4" fill="#222"/></g>` +
      `<g transform="translate(60 66)"><rect width="42" height="24" rx="3" fill="#e8412f" stroke="#2a1a10" stroke-width="1.5"/><rect x="6" y="5" width="22" height="9" fill="#2a2a2a"/><text x="17" y="12" text-anchor="middle" font-family="Arial Black" font-size="5" fill="#fff">BBQ</text><circle cx="10" cy="26" r="4" fill="#222"/><circle cx="32" cy="26" r="4" fill="#222"/></g>` +
      `<g transform="translate(110 66)"><rect width="42" height="24" rx="3" fill="#1f8fe8" stroke="#2a1a10" stroke-width="1.5"/><rect x="6" y="5" width="22" height="9" fill="#2a2a2a"/><text x="17" y="12" text-anchor="middle" font-family="Arial Black" font-size="5" fill="#fff">DONUTS</text><circle cx="10" cy="26" r="4" fill="#222"/><circle cx="32" cy="26" r="4" fill="#222"/></g>`,
    rubble: () => `<path d="M10 100 Q30 70 56 78 Q74 62 96 80 Q120 66 150 100 Z" fill="#9a8f84" stroke="#2a1a10" stroke-width="1.5"/>` + [...Array(14)].map((_, k) => `<rect x="${16 + k * 9}" y="${82 + (k % 3) * 4}" width="7" height="4" fill="#b5523a" stroke="#2a1a10" stroke-width=".6" transform="rotate(${k * 23 % 40 - 20} ${19 + k * 9} ${84 + (k % 3) * 4})"/>`).join('') +
      `<path d="M66 70 l-8 -26 l4 -2 l10 26" fill="none" stroke="#555" stroke-width="3"/><g transform="translate(96 60)"><rect width="34" height="18" fill="#f5b800" stroke="#2a1a10" stroke-width="1.5"/><rect x="18" y="-12" width="14" height="12" fill="#f5b800" stroke="#2a1a10"/><rect x="21" y="-9" width="8" height="7" fill="#cfeaff"/><path d="M0 6 l-18 10 l4 6 l18 -8" fill="#888" stroke="#2a1a10"/><rect x="2" y="18" width="32" height="8" rx="4" fill="#333"/></g>` + sign(20, 40, 46, 'MALL', '#6a6a7a', '#ddd', 9),
    pizza: () => box(32, 54, 96, 46, '#c9733a') + `<path d="M28 66 h104 l-4 8 h-96 z" fill="#c8102e" stroke="#2a1a10" stroke-width="1.2"/>` + sign(44, 38, 72, 'ROYAL PIZZA', '#ffd84a', '#c8102e', 9) + `<path d="M74 30 l6 -8 l6 8 l6 -8 v10 h-24 v-10 z" fill="#ffd84a" stroke="#9a6200"/>` + `<rect x="40" y="78" width="50" height="22" fill="#9fd6f2" stroke="#2a1a10"/>` + door(104, 22) + `<path d="M52 88 l12 -6 l0 12 z" fill="#ffcf5a" stroke="#c97a1b"/>`,
    roadhouse: () => `<path d="M24 100 V58 L80 30 L136 58 V100 Z" fill="#8a4a24" stroke="#2a1a10" stroke-width="1.5"/>` + [...Array(6)].map((_, k) => `<path d="M24 ${64 + k * 6} H136" stroke="#6b3a1a" stroke-width="1"/>`).join('') + sign(36, 42, 88, 'ARKANSAS ROADHOUSE', '#2a2a2a', '#ff6a5c', 7) + `<rect x="68" y="78" width="24" height="22" fill="#5a2a10" stroke="#2a1a10"/>` + w(36, 74, 14, 12) + w(110, 74, 14, 12),
    benny: () => box(20, 40, 120, 8, '#e8e0d0') + [0, 1, 2, 3, 4, 5, 6].map(k => `<rect x="${24 + k * 18}" y="48" width="6" height="52" fill="#f0ebe0" stroke="#999"/>`).join('') + `<rect x="64" y="70" width="32" height="30" fill="#bfb8a8" stroke="#2a1a10" stroke-width="1.5"/>` +
      `<path d="M80 70 v-26 M80 44 c-14 -10 -22 -4 -26 6 c8 -2 16 -2 26 2 M80 44 c14 -10 22 -4 26 6 c-8 -2 -16 -2 -26 2" fill="#b8925a" stroke="#6b4421" stroke-width="1.5"/><circle cx="80" cy="38" r="5" fill="#b8925a" stroke="#6b4421"/><path d="M74 70 L80 46 L86 70 Z" fill="#c9a26a" stroke="#6b4421"/>`,
    belltower: () => `<rect x="62" y="20" width="36" height="80" fill="#b5523a" stroke="#2a1a10" stroke-width="1.5"/><path d="M58 20 L80 0 L102 20 Z" fill="#5a5a6a" stroke="#2a1a10"/><rect x="66" y="26" width="28" height="22" fill="#3a2a2a"/><path d="M70 48 v-14 a10 10 0 0 1 20 0 v14" fill="#1a1010"/><circle cx="80" cy="40" r="4" fill="#d4a017"/><circle cx="80" cy="60" r="8" fill="#fff" stroke="#2a1a10"/><path d="M80 60 v-5 M80 60 h4" stroke="#2a1a10" stroke-width="1.5"/>` + rows(68, 74, 2, 2, 16, 12, 8, 8) + box(24, 72, 38, 28, '#a8402a') + box(98, 72, 38, 28, '#a8402a'),
    arena: () => `<path d="M10 100 V70 Q80 30 150 70 V100 Z" fill="#d8d0c8" stroke="#2a1a10" stroke-width="1.5"/><path d="M10 70 Q80 30 150 70" fill="none" stroke="#c8102e" stroke-width="5"/>` + rows(20, 78, 9, 1, 14, 0, 9, 10, '#9fd6f2') + `<rect x="62" y="88" width="36" height="12" fill="#2a2a2a"/>` + sign(55, 52, 50, 'ARENA', '#c8102e', '#fff', 9),
    museum: () => box(22, 52, 116, 48, '#b5523a') + `<path d="M18 52 L50 32 L82 52 M78 52 L110 32 L142 52" fill="#7a3b1e" stroke="#2a1a10" stroke-width="1.5"/>` + rows(30, 60, 6, 2, 18, 18, 10, 12) + `<path d="M72 100 v-16 a8 8 0 0 1 16 0 v16" fill="#3c1c0c"/>`,
    mansions: () => box(10, 56, 70, 44, '#b5523a') + roof(10, 56, 70, 22, '#3a3a4a') + rows(16, 62, 4, 2, 16, 18, 8, 10) + `<rect x="36" y="62" width="18" height="38" fill="#f0ebe0"/>` + box(86, 50, 66, 50, '#d8c29a') + `<path d="M82 50 L119 28 L156 50 Z" fill="#b04a2a" stroke="#2a1a10" stroke-width="1.5"/>` + rows(92, 58, 4, 2, 15, 18, 8, 10) + `<path d="M110 100 v-14 a9 9 0 0 1 18 0 v14" fill="#5a3a20"/>`,
    statue: () => `<rect x="54" y="74" width="52" height="26" fill="#bfb8a8" stroke="#2a1a10" stroke-width="1.5"/><rect x="50" y="70" width="60" height="6" fill="#a8a090" stroke="#2a1a10"/>` +
      `<path d="M58 70 l6 -18 c2 -6 10 -10 18 -8 l14 -6 c4 -2 6 2 3 5 l-8 6 c3 6 2 12 -2 15 l4 6 h-4 l-6 -6 c-6 2 -12 2 -18 0 l-2 6 z" fill="#4a5a4a" stroke="#1a2a1a" stroke-width="1.5"/>` +
      `<path d="M80 44 v-16 M80 32 l-14 -12 M80 32 l14 -12" stroke="#4a5a4a" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="24" r="4" fill="#4a5a4a"/>` + tree(20, 1.2) + tree(142, 1.2),
    cityhall: () => box(14, 48, 132, 52, '#ecdfc4') + `<rect x="14" y="56" width="50" height="40" fill="#2a3a4a" stroke="#2a1a10"/><rect x="96" y="56" width="50" height="40" fill="#2a3a4a" stroke="#2a1a10"/>` + [0, 1, 2, 3].map(k => `<path d="M${16 + k * 12} 56 v40 M${98 + k * 12} 56 v40" stroke="#5a6a7a"/>`).join('') +
      `<path d="M66 100 V40 a14 14 0 0 1 28 0 V100 Z" fill="#9fd6f2" stroke="#2a1a10" stroke-width="1.5"/><path d="M80 26 V100 M66 60 H94 M66 80 H94" stroke="#2a1a10"/>`,
    cornerstone: () => box(26, 50, 84, 50, '#a8402a') + rows(34, 58, 4, 3, 19, 13, 9, 9) + `<rect x="108" y="24" width="30" height="76" fill="#b5523a" stroke="#2a1a10" stroke-width="1.5"/>` + [0, 1, 2, 3].map(k => `<rect x="${108 + k * 8}" y="18" width="5" height="7" fill="#b5523a" stroke="#2a1a10"/>`).join('') + [0, 1, 2, 3].map(k => `<rect x="${26 + k * 22}" y="44" width="12" height="7" fill="#a8402a" stroke="#2a1a10"/>`).join('') + w(118, 34, 10, 14) + door(118, 18),
    theatre: () => box(30, 40, 100, 60, '#c9a07a') + `<path d="M24 66 h112 l-6 10 h-100 z" fill="#c8102e" stroke="#2a1a10" stroke-width="1.5"/>` + `<rect x="40" y="52" width="80" height="12" fill="#fff" stroke="#2a1a10"/><text x="80" y="61" text-anchor="middle" font-family="Arial Black,Arial" font-size="7" fill="#c8102e" textLength="70" lengthAdjust="spacingAndGlyphs">CIVIC THEATRE</text>` + `<rect x="68" y="20" width="24" height="20" fill="#c8102e" stroke="#2a1a10"/><text x="80" y="34" text-anchor="middle" font-family="Arial Black,Arial" font-size="9" fill="#ffd84a">C</text>` + `<rect x="50" y="78" width="60" height="22" fill="#5a2a10" stroke="#2a1a10"/><path d="M60 78 v22 M70 78 v22 M80 78 v22 M90 78 v22 M100 78 v22" stroke="#ffd84a"/>`,
  };
  const lot = kind => `<g opacity=".28" stroke="#5a4a75" stroke-width="1.5" stroke-dasharray="4 3" fill="none">${(B[kind] || B.shacks)().replace(/fill="[^"]*"/g, 'fill="none"')}</g>` +
    `<path d="M6 100 V80 H154 V100" fill="none" stroke="#9aa3ad" stroke-width="2"/>` + [...Array(15)].map((_, k) => `<path d="M${8 + k * 10} 80 l5 5 l5 -5 M${8 + k * 10} 90 l5 5 l5 -5" stroke="#aab2bd" fill="none"/>`).join('') +
    `<rect x="58" y="60" width="44" height="22" rx="2" fill="#fff" stroke="#2a1a10"/><text x="80" y="70" text-anchor="middle" font-family="Arial Black,Arial" font-size="6.5" fill="#c0261b" textLength="38" lengthAdjust="spacingAndGlyphs">COMING SOON</text><text x="80" y="78" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="5.5" fill="#2a1a45" textLength="36" lengthAdjust="spacingAndGlyphs">TAP UPGRADE</text><rect x="78" y="82" width="4" height="18" fill="#8a6a3a"/>`;
  const decay = () => `<path d="M40 70 l6 6 l-3 4 l7 8 M110 60 l-4 8 l5 4" stroke="#2a1a10" stroke-width="1.5" fill="none"/>` +
    `<g stroke="#7a5a2a" stroke-width="3"><path d="M30 80 l18 -6 M30 74 l18 6"/><path d="M100 70 l16 -5 M100 65 l16 5"/></g>` +
    [...Array(10)].map((_, k) => `<path d="M${10 + k * 15} 100 l-3 -9 M${12 + k * 15} 100 l3 -8" stroke="#6b8a3a" stroke-width="2"/>`).join('');
  const fancy = () => `<path d="M4 7 Q42 17 80 7 T156 7" stroke="#333" fill="none"/>` + [...Array(14)].map((_, k) => `<circle cx="${8 + k * 11}" cy="${10 + Math.sin(k * 0.9) * 3}" r="2.6" fill="${['#ffd84a', '#ff6a5c', '#7dff9a', '#8fd3ff'][k % 4]}"/>`).join('') +
    [...Array(9)].map((_, k) => `<circle cx="${12 + k * 17}" cy="98" r="3.5" fill="${['#ff8fb8', '#ffd84a', '#ff6a5c'][k % 3]}"/><circle cx="${12 + k * 17}" cy="98" r="1.3" fill="#fff"/>`).join('') +
    `<g class="spark"><path d="M10 22 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z M150 22 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 z" fill="#ffd84a"/></g>`;
  const banner = (x, y, w, txt, bg, fg) => `<g transform="rotate(-4 ${x + w / 2} ${y})">${sign(x, y, w, txt, bg, fg, 7)}</g>`;
  const ads = () => banner(4, 50, 40, 'AD SPACE', '#ffd84a', '#2a1a10') + banner(118, 58, 38, 'SALE!!', '#e8412f', '#fff');
  const fence = () => `<path d="M2 100 V82 H158 V100" fill="none" stroke="#9aa3ad" stroke-width="2"/>` + [...Array(16)].map((_, k) => `<path d="M${3 + k * 10} 82 l5 5 l5 -5 M${3 + k * 10} 91 l5 5 l5 -5" stroke="#aab2bd" fill="none"/>`).join('') + `<path d="M2 80 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3" stroke="#777" fill="none"/>`;
  const dish = x => `<g transform="translate(${x} 30)"><path d="M0 0 a9 9 0 0 0 14 10 z" fill="#ddd" stroke="#555"/><path d="M7 5 l5 -6" stroke="#555"/><rect x="5" y="9" width="3" height="8" fill="#555"/></g>`;
  const neon = () => `<g><rect x="56" y="4" width="48" height="16" rx="3" fill="#1a0a2a" stroke="#ff3fa4" stroke-width="2"/><text x="80" y="16" text-anchor="middle" font-family="Arial Black" font-size="10" fill="#7dff9a">$$$</text></g>`;
  const parking = () => `<rect x="0" y="70" width="160" height="30" fill="#4a4a4a"/>` + [...Array(8)].map((_, k) => `<rect x="${10 + k * 19}" y="74" width="2" height="22" fill="#fff"/>`).join('') + sign(46, 40, 68, 'PARKING $20/DAY', '#2a7ad0', '#fff', 7) + `<rect x="78" y="53" width="3" height="17" fill="#888"/>`;
  const nice = () => [...Array(9)].map((_, k) => `<circle cx="${12 + k * 17}" cy="98" r="3.5" fill="${['#ff8fb8', '#ffd84a', '#ff6a5c'][k % 3]}"/><circle cx="${12 + k * 17}" cy="98" r="1.3" fill="#fff"/>`).join('') +
    `<path d="M14 18 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z M148 14 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 z" fill="#fff6b0"/>`;
  // GO mode: 0 untouched (nice), 1 under new management, 2 cutting corners, 3 fully enshittified.
  ART.landmark = (kind, level) => {
    const sky = ['#7cc4ff', '#9fcbe8', '#b8bfc8', '#9a9a8a'][level];
    const grass = ['#5fb84a', '#6aa84a', '#8a9a5a', '#7a7a5a'][level];
    const art = () => B[kind]();
    let body;
    if (level === 0) body = art() + nice();
    else if (level === 1) body = art() + banner(30, 8, 100, 'UNDER NEW MANAGEMENT', '#2a2a2a', '#ffd84a') + banner(118, 64, 38, 'RENT UP', '#e8412f', '#fff');
    else if (level === 2) body = `<g filter="url(#fMeh)">${art()}</g>` + `<path d="M40 70 l6 6 l-3 4 l7 8" stroke="#2a1a10" stroke-width="1.5" fill="none"/>` + [...Array(6)].map((_, k) => `<path d="M${14 + k * 26} 100 l-3 -8 M${16 + k * 26} 100 l3 -7" stroke="#6b8a3a" stroke-width="2"/>`).join('') + banner(6, 8, 44, 'CASH ONLY', '#fff', '#e8412f') + banner(112, 8, 44, 'NEW FEES', '#ffd84a', '#2a1a10');
    else body = (kind === 'malllot' ? parking() : `<g filter="url(#fDull)">${art()}</g>`) + decay() + fence() + ads() + dish(130) + neon();
    return `<svg viewBox="0 0 160 112" class="lm lv${level}"><rect width="160" height="112" fill="${sky}"/><rect y="100" width="160" height="12" fill="${grass}"/>${body}</svg>`;
  };
})();

// ---------- player figurines and shape marks ----------
(() => {
  const hex = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16) / 255);
  const mix = (c, t, f) => c.map(v => v + (t - v) * f);
  const filters = PLAYER_COLORS.map((col, k) => {
    const c = hex(col), dk = mix(c, 0, 0.62), lt = mix(c, 1, 0.62);
    const f = ch => `${dk[ch].toFixed(3)} ${c[ch].toFixed(3)} ${lt[ch].toFixed(3)} 1`;
    return `<filter id="tint${k}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.3 0.59 0.11 0 0 0.3 0.59 0.11 0 0 0.3 0.59 0.11 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="${f(0)}"/><feFuncG type="table" tableValues="${f(1)}"/><feFuncB type="table" tableValues="${f(2)}"/></feComponentTransfer></filter>`;
  }).join('');
  ART.defs = ART.defs.replace('</defs>', filters + '</defs>');
})();
// A token painted entirely in player k's color.
ART.figurine = (tokenId, k) => ART.token[tokenId].replace(/^(<svg[^>]*>)/, `$1<g filter="url(#tint${k})">`).replace(/<\/svg>\s*$/, '</g></svg>');
// Player k's shape, filled with their color and outlined in white.
ART.mark = (k, size = 12) => {
  const c = PLAYER_COLORS[k % PLAYER_COLORS.length], s = PLAYER_SHAPES[k % PLAYER_SHAPES.length];
  const sh = {
    circle: '<circle cx="10" cy="10" r="7.5"/>',
    triangle: '<path d="M10 2 L18.5 17 H1.5 Z"/>',
    square: '<rect x="3" y="3" width="14" height="14" rx="1"/>',
    diamond: '<path d="M10 1.5 L18.5 10 L10 18.5 L1.5 10 Z"/>',
    star: '<path d="M10 1.5 L12.5 7.3 L18.7 7.6 L13.9 11.6 L15.5 17.7 L10 14.3 L4.5 17.7 L6.1 11.6 L1.3 7.6 L7.5 7.3 Z"/>',
  }[s];
  return `<svg class="pmark" viewBox="0 0 20 20" width="${size}" height="${size}"><g fill="${c}" stroke="#fff" stroke-width="2" stroke-linejoin="round">${sh}</g></svg>`;
};
// White version of a shape, drawn inside colored ownership strips.
ART.markWhite = k => {
  const s = PLAYER_SHAPES[k % PLAYER_SHAPES.length];
  const sh = { circle: '<circle cx="10" cy="10" r="6"/>', triangle: '<path d="M10 3 L17 16 H3 Z"/>', square: '<rect x="4" y="4" width="12" height="12"/>', diamond: '<path d="M10 2 L18 10 L10 18 L2 10 Z"/>', star: '<path d="M10 1.5 L12.5 7.3 L18.7 7.6 L13.9 11.6 L15.5 17.7 L10 14.3 L4.5 17.7 L6.1 11.6 L1.3 7.6 L7.5 7.3 Z"/>' }[s];
  return `<svg viewBox="0 0 20 20"><g fill="#fff">${sh}</g></svg>`;
};
