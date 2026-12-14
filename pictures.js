// =====================================================================
// PICTURES.JS: drawings for prepositions
// =====================================================================
// One visual language for every preposition:
//   the ORANGE BALL is "the thing", the BLUE box or table is the reference.
// Time prepositions use the same ball and blue bars on a timeline.
// A word listed here shows its drawing instead of its emoji.

const P = {
  blue: "#1F4E9C", dark: "#163D7A", ball: "#FF7A00", shine: "#FFB066", line: "#C9BBA3", light: "#E8DCC8", grey: "#5A6275"
};

function svgWrap(inner) {
  return `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
}
function ground() { return `<line x1="15" y1="124" x2="185" y2="124" stroke="${P.line}" stroke-width="3" stroke-linecap="round"/>`; }
function ball(cx, cy, r = 15) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${P.ball}"/><circle cx="${cx - r * 0.35}" cy="${cy - r * 0.35}" r="${r * 0.28}" fill="${P.shine}"/>`;
}
function box(x, y, w = 56, h = 62) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${P.blue}"/><rect x="${x}" y="${y}" width="${w}" height="9" rx="4" fill="#2E63B8"/>`;
}
function table() {
  return `<rect x="45" y="66" width="110" height="11" rx="3" fill="${P.blue}"/>` +
         `<rect x="54" y="77" width="9" height="47" rx="2" fill="${P.blue}"/><rect x="137" y="77" width="9" height="47" rx="2" fill="${P.blue}"/>`;
}
function arrow(x1, y1, x2, y2, color = P.grey, dashed = true) {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 9;
  const p1 = `${x2 - s * Math.cos(a - 0.5)},${y2 - s * Math.sin(a - 0.5)}`;
  const p2 = `${x2 - s * Math.cos(a + 0.5)},${y2 - s * Math.sin(a + 0.5)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3" stroke-linecap="round" ${dashed ? 'stroke-dasharray="6 6"' : ""}/>` +
         `<polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`;
}
function timeline(y = 100) {
  return `<line x1="15" y1="${y}" x2="185" y2="${y}" stroke="${P.line}" stroke-width="3" stroke-linecap="round"/>`;
}

const wordPictures = {
  // ---------- place ----------
  in: svgWrap(ground() +
    `<rect x="58" y="56" width="84" height="68" rx="6" fill="${P.dark}"/>` + ball(100, 80) +
    `<rect x="58" y="84" width="84" height="40" rx="6" fill="${P.blue}"/>`),

  op: svgWrap(ground() + table() + ball(100, 50)),

  onder: svgWrap(ground() + table() + ball(100, 108)),

  boven: svgWrap(ground() + table() + ball(100, 24) +
    `<line x1="100" y1="43" x2="100" y2="62" stroke="${P.line}" stroke-width="3" stroke-dasharray="3 5"/>`),

  naast: svgWrap(ground() + box(48, 62) + ball(140, 109)),

  achter: svgWrap(ground() + ball(118, 58) + box(72, 62)),

  voor: svgWrap(ground() + box(72, 50, 56, 74) +
    `<ellipse cx="100" cy="124" rx="18" ry="3" fill="${P.line}"/>` + ball(100, 106, 17)),

  tussen: svgWrap(ground() + box(22, 72, 46, 52) + box(132, 72, 46, 52) + ball(100, 109)),

  bij: svgWrap(ground() +
    `<rect x="40" y="48" width="120" height="84" rx="16" fill="none" stroke="${P.grey}" stroke-width="2.5" stroke-dasharray="6 6"/>` +
    box(58, 62) + ball(136, 109)),

  // ---------- direction and more ----------
  met: svgWrap(ground() + box(56, 62) + ball(126, 109) + arrow(60, 134, 150, 134, P.grey, false)),

  naar: svgWrap(ground() + ball(36, 109) + arrow(58, 109, 118, 109) + box(126, 62)),

  van: svgWrap(ground() + box(22, 62) + arrow(84, 109, 144, 109) + ball(166, 109)),

  uit: svgWrap(ground() +
    `<rect x="40" y="70" width="76" height="54" rx="6" fill="${P.dark}"/><rect x="40" y="92" width="76" height="32" rx="6" fill="${P.blue}"/>` +
    `<path d="M 78 78 Q 100 20 140 60" fill="none" stroke="${P.grey}" stroke-width="3" stroke-dasharray="6 6"/>` +
    `<polygon points="146,68 132,62 144,54" fill="${P.grey}"/>` + ball(160, 96)),

  aan: svgWrap(`<rect x="30" y="18" width="140" height="10" rx="4" fill="${P.blue}"/>` +
    `<line x1="100" y1="28" x2="100" y2="72" stroke="${P.grey}" stroke-width="3"/>` + ball(100, 88, 16)),

  om: svgWrap(`<circle cx="100" cy="70" r="52" fill="#FFFFFF" stroke="${P.blue}" stroke-width="7"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => {
      const a = i * Math.PI / 6;
      return `<circle cx="${100 + 40 * Math.sin(a)}" cy="${70 - 40 * Math.cos(a)}" r="3" fill="${P.blue}"/>`;
    }).join("") +
    `<line x1="100" y1="70" x2="100" y2="34" stroke="${P.blue}" stroke-width="5" stroke-linecap="round"/>` +
    `<line x1="100" y1="70" x2="72" y2="70" stroke="${P.ball}" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="100" cy="70" r="6" fill="${P.ball}"/>`),

  tot: svgWrap(timeline() + ball(34, 100) + arrow(52, 100, 136, 100, P.grey, false) +
    `<rect x="146" y="58" width="12" height="62" rx="4" fill="${P.blue}"/>`),

  na: svgWrap(timeline() + box(36, 66, 46, 50) + arrow(92, 100, 126, 100, P.grey, false) + ball(150, 100, 18) +
    `<text x="59" y="56" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${P.blue}">1</text>` +
    `<text x="150" y="70" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="${P.ball}">2</text>`),

  zonder: svgWrap(ground() + box(46, 62) +
    `<circle cx="140" cy="109" r="15" fill="none" stroke="${P.ball}" stroke-width="3" stroke-dasharray="5 4"/>` +
    `<line x1="124" y1="93" x2="156" y2="125" stroke="#D94848" stroke-width="5" stroke-linecap="round"/>` +
    `<line x1="156" y1="93" x2="124" y2="125" stroke="#D94848" stroke-width="5" stroke-linecap="round"/>`),

  // ---------- A2 ----------
  tegenover: svgWrap(`<rect x="10" y="58" width="180" height="26" fill="${P.light}"/>` +
    `<line x1="18" y1="71" x2="182" y2="71" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="10 8"/>` +
    box(76, 6, 48, 48) + ball(100, 108, 16)),

  door: svgWrap(ground() +
    `<rect x="70" y="40" width="60" height="84" rx="6" fill="${P.blue}"/><rect x="82" y="84" width="36" height="40" rx="16" fill="${P.dark}"/>` +
    arrow(20, 110, 178, 110, P.grey, true) + ball(160, 96, 13)),

  over: svgWrap(`<rect x="70" y="10" width="112" height="76" rx="18" fill="#FFFFFF" stroke="${P.blue}" stroke-width="4"/>` +
    `<polygon points="88,84 70,108 108,86" fill="#FFFFFF" stroke="${P.blue}" stroke-width="4" stroke-linejoin="round"/>` +
    `<rect x="84" y="88" width="26" height="6" fill="#FFFFFF"/>` + box(104, 26, 44, 46) + ball(44, 112, 17)),

  langs: svgWrap(`<rect x="12" y="92" width="176" height="20" rx="8" fill="${P.blue}"/>` +
    ball(40, 70) + arrow(62, 70, 176, 70, P.grey, true)),

  tijdens: svgWrap(timeline(108) + `<rect x="50" y="88" width="100" height="40" rx="8" fill="${P.blue}" opacity="0.9"/>` +
    `<path d="M 50 70 L 50 60 L 150 60 L 150 70" fill="none" stroke="${P.grey}" stroke-width="3"/>` + ball(100, 36, 15)),

  sinds: svgWrap(timeline() + `<rect x="30" y="58" width="12" height="62" rx="4" fill="${P.blue}"/>` +
    arrow(50, 100, 140, 100, P.grey, false) + ball(160, 100, 16)),

  via: svgWrap(ground() + ball(26, 109) + box(76, 70, 48, 54) +
    `<path d="M 44 104 Q 100 20 160 104" fill="none" stroke="${P.grey}" stroke-width="3" stroke-dasharray="6 6"/>` +
    `<polygon points="166,114 152,106 166,98" fill="${P.grey}" transform="rotate(35 160 104)"/>` +
    `<circle cx="100" cy="62" r="6" fill="#FFFFFF" stroke="${P.grey}" stroke-width="3"/>` +
    `<rect x="170" y="88" width="6" height="36" fill="${P.grey}"/><polygon points="176,88 194,95 176,102" fill="#D94848"/>`),

  volgens: svgWrap(ground() + box(28, 62) +
    `<rect x="90" y="10" width="96" height="62" rx="16" fill="#FFFFFF" stroke="${P.blue}" stroke-width="4"/>` +
    `<polygon points="98,70 80,92 118,72" fill="#FFFFFF" stroke="${P.blue}" stroke-width="4" stroke-linejoin="round"/>` +
    `<rect x="96" y="64" width="24" height="6" fill="#FFFFFF"/>` +
    `<path d="M 118 42 L 132 56 L 158 28" fill="none" stroke="#2E9E5B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`),

  // ---------- B1 ----------
  ondanks: svgWrap(ground() +
    [[30, 12], [62, 30], [94, 8], [126, 26], [158, 10], [46, 52], [110, 48], [174, 44]].map(([x, y]) =>
      `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 14}" stroke="#378ADD" stroke-width="3.5" stroke-linecap="round"/>`).join("") +
    ball(60, 109) + arrow(82, 109, 170, 109, P.grey, false)),

  dankzij: svgWrap(ground() + box(22, 62) +
    `<rect x="120" y="92" width="60" height="32" rx="4" fill="${P.light}"/>` +
    `<path d="M 80 70 Q 110 30 140 62" fill="none" stroke="${P.grey}" stroke-width="3" stroke-dasharray="6 6"/>` +
    `<polygon points="146,70 132,64 144,56" fill="${P.grey}"/>` + ball(150, 76) +
    `<polygon points="168,28 172,38 183,38 174,45 177,56 168,49 159,56 162,45 153,38 164,38" fill="#EF9F27"/>`),

  vanwege: svgWrap(ground() +
    `<ellipse cx="46" cy="34" rx="32" ry="18" fill="${P.blue}"/><polygon points="44,50 32,78 44,78 36,100 60,68 48,68 56,50" fill="#EF9F27"/>` +
    arrow(70, 100, 112, 100, P.grey, false) +
    `<rect x="122" y="76" width="8" height="48" rx="3" fill="#D94848"/>` + ball(156, 109)),

  binnen: svgWrap(timeline() +
    `<path d="M 40 70 L 30 70 L 30 130 L 40 130" fill="none" stroke="${P.blue}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M 160 70 L 170 70 L 170 130 L 160 130" fill="none" stroke="${P.blue}" stroke-width="6" stroke-linecap="round"/>` +
    arrow(46, 100, 108, 100, P.grey, false) + ball(128, 100)),

  buiten: svgWrap(ground() +
    `<rect x="14" y="40" width="112" height="92" rx="16" fill="none" stroke="${P.grey}" stroke-width="2.5" stroke-dasharray="6 6"/>` +
    box(42, 62) + ball(162, 109)),

  namens: svgWrap(ground() + box(18, 62) + arrow(80, 92, 104, 92, P.grey, false) + ball(124, 109) +
    `<rect x="118" y="14" width="72" height="50" rx="14" fill="#FFFFFF" stroke="${P.blue}" stroke-width="4"/>` +
    `<polygon points="124,62 118,84 142,64" fill="#FFFFFF" stroke="${P.blue}" stroke-width="4" stroke-linejoin="round"/>` +
    `<rect x="122" y="58" width="20" height="6" fill="#FFFFFF"/>` +
    `<rect x="140" y="26" width="26" height="26" rx="4" fill="${P.blue}"/>`),

  per: svgWrap(ground() +
    [30, 82, 134].map(x => box(x, 82, 36, 42) + ball(x + 18, 66, 12)).join("")),

  tegen: svgWrap(ground() + `<rect x="126" y="20" width="22" height="104" rx="4" fill="${P.blue}"/>` +
    ball(110, 109, 16) + arrow(40, 109, 86, 109, P.grey, false)),

  rond: svgWrap(ground() + box(76, 58, 48, 56) +
    `<ellipse cx="100" cy="86" rx="78" ry="38" fill="none" stroke="${P.grey}" stroke-width="3" stroke-dasharray="6 6"/>` +
    `<polygon points="20,80 24,96 32,82" fill="${P.grey}"/>` + ball(176, 86, 13)),

  behalve: svgWrap(ground() +
    `<rect x="14" y="74" width="126" height="58" rx="14" fill="none" stroke="${P.grey}" stroke-width="2.5" stroke-dasharray="6 6"/>` +
    `<circle cx="42" cy="108" r="15" fill="${P.blue}"/><circle cx="77" cy="108" r="15" fill="${P.blue}"/><circle cx="112" cy="108" r="15" fill="${P.blue}"/>` +
    ball(166, 108))
};
