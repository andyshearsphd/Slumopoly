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

// The host: the Muncie purple hippo, in a smooth vector style.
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
      <path class="brow" d="M54 46 Q72 36 88 46" stroke="#4b1a95" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path class="brow" d="M112 46 Q128 36 146 46" stroke="#4b1a95" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
    <ellipse cx="100" cy="124" rx="60" ry="38" fill="url(#gSnout)" stroke="#4b1a95" stroke-width="3"/>
    <ellipse cx="80" cy="112" rx="6.5" ry="9" fill="#5a2a9c"/>
    <ellipse cx="120" cy="112" rx="6.5" ry="9" fill="#5a2a9c"/>
    <path class="mouth-closed" d="M72 138 Q100 156 128 138" stroke="#4b1a95" stroke-width="4.5" fill="none" stroke-linecap="round"/>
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
