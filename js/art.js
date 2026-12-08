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
