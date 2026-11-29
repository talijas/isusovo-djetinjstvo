// Jednostavni plošni likovi i dijelovi krajolika (SVG).
// Svaki lik je nacrtan oko točke (0,0) = sredina stopala, visina ~170 jedinica.
// Pomoćna funkcija `na()` ga postavlja na mjesto; animacija ide na unutarnju grupu
// (CSS transform na vanjskoj grupi pregazio bi atribut transform).

export const BOJE = {
  koza: '#f2c9a0',
  kozaTamna: '#d9a77a',
  josip: '#8a5a3c',
  josipMarama: '#e7d3a8',
  marija: '#3f6fc0',
  marijaHaljina: '#f6ecdf',
  zlato: '#f6c453',
  kamen: '#8b7a68',
  kamenTamni: '#5b4e42',
};

export function na(x, y, s, sadrzaj, klasa = '', zrcalo = false, stil = '') {
  const sx = zrcalo ? -s : s;
  return `<g transform="translate(${x} ${y}) scale(${sx} ${s})"><g class="${klasa}" style="${stil}">${sadrzaj}</g></g>`;
}

function lice(cy, r, koza = BOJE.koza, smijeh = true) {
  return `
    <circle cx="0" cy="${cy}" r="${r}" fill="${koza}"/>
    <circle cx="${-r * 0.38}" cy="${cy - r * 0.05}" r="${r * 0.12}" fill="#3a2a20"/>
    <circle cx="${r * 0.38}" cy="${cy - r * 0.05}" r="${r * 0.12}" fill="#3a2a20"/>
    <circle cx="${-r * 0.6}" cy="${cy + r * 0.35}" r="${r * 0.16}" fill="#f19a8a" opacity=".55"/>
    <circle cx="${r * 0.6}" cy="${cy + r * 0.35}" r="${r * 0.16}" fill="#f19a8a" opacity=".55"/>
    ${smijeh ? `<path d="M${-r * 0.28} ${cy + r * 0.38} Q0 ${cy + r * 0.62} ${r * 0.28} ${cy + r * 0.38}" stroke="#7a3b2e" stroke-width="${r * 0.1}" fill="none" stroke-linecap="round"/>` : ''}`;
}

export function josip({ stap = true, ruke = 'dolje', svitak = false } = {}) {
  const ruka = ruke === 'gore'
    ? `<path d="M-20 -108 Q-44 -130 -40 -165" stroke="${BOJE.josip}" stroke-width="13" fill="none" stroke-linecap="round"/>
       <path d="M20 -108 Q44 -130 40 -165" stroke="${BOJE.josip}" stroke-width="13" fill="none" stroke-linecap="round"/>
       <circle cx="-40" cy="-168" r="7" fill="${BOJE.koza}"/><circle cx="40" cy="-168" r="7" fill="${BOJE.koza}"/>`
    : ruke === 'oci'
    ? `<path d="M18 -108 Q38 -125 20 -146" stroke="${BOJE.josip}" stroke-width="13" fill="none" stroke-linecap="round"/>
       <circle cx="16" cy="-148" r="7" fill="${BOJE.koza}"/>`
    : `<path d="M20 -106 Q40 -80 36 -60" stroke="${BOJE.josip}" stroke-width="13" fill="none" stroke-linecap="round"/>
       <circle cx="36" cy="-58" r="7" fill="${BOJE.koza}"/>`;
  return `
    ${stap ? `<line x1="40" y1="-185" x2="44" y2="0" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/>` : ''}
    <path d="M-34 0 L-25 -112 Q0 -124 25 -112 L34 0 Z" fill="${BOJE.josip}"/>
    <rect x="-29" y="-70" width="58" height="7" rx="3" fill="#5c3a22"/>
    <path d="M-27 -110 Q-32 -170 0 -172 Q32 -170 27 -110 Z" fill="${BOJE.josipMarama}"/>
    ${lice(-142, 18)}
    <path d="M-17 -140 Q-14 -110 0 -106 Q14 -110 17 -140 Q8 -128 0 -130 Q-8 -128 -17 -140Z" fill="#e4e4e4"/>
    <path d="M-20 -155 Q0 -165 20 -155" stroke="#c8ad7a" stroke-width="5" fill="none"/>
    ${ruka}
    ${svitak ? `<g transform="translate(-30 -95) rotate(-15)"><rect x="-22" y="-14" width="44" height="28" fill="#f3e6c4" stroke="#b9975b" stroke-width="2"/><circle cx="-22" cy="0" r="6" fill="#b9975b"/><circle cx="22" cy="0" r="6" fill="#b9975b"/><circle cx="0" cy="14" r="5" fill="#b8352f"/></g>` : ''}`;
}

export function marija({ poza = 'stoji', dijete = false } = {}) {
  if (poza === 'sjedi') {
    return `
      <path d="M-55 0 Q-48 -70 -24 -108 Q0 -130 24 -108 Q46 -72 60 0 Z" fill="${BOJE.marija}"/>
      <path d="M-20 -100 Q0 -126 20 -100 Q22 -88 0 -84 Q-22 -88 -20 -100Z" fill="#fff"/>
      ${lice(-102, 15)}
      ${dijete ? na(6, -52, 1, dijeteSlika()) : `<circle cx="0" cy="-60" r="8" fill="${BOJE.koza}"/>`}`;
  }
  if (poza === 'jase') {
    // Samo gornji dio tijela, sjedi na magarici
    return `
      <path d="M-30 0 Q-28 -60 -20 -78 Q0 -100 20 -78 Q28 -60 34 0 Z" fill="${BOJE.marija}"/>
      <path d="M-17 -76 Q0 -98 17 -76 Q18 -66 0 -63 Q-18 -66 -17 -76Z" fill="#fff"/>
      ${lice(-80, 13)}
      <circle cx="8" cy="-40" r="7" fill="${BOJE.koza}"/>`;
  }
  return `
    <path d="M-36 0 Q-30 -118 -22 -148 Q0 -178 22 -148 Q30 -118 36 0 Z" fill="${BOJE.marija}"/>
    <path d="M-15 0 L-13 -100 Q0 -108 13 -100 L15 0Z" fill="${BOJE.marijaHaljina}"/>
    <path d="M-19 -146 Q0 -170 19 -146 Q20 -132 0 -128 Q-20 -132 -19 -146Z" fill="#fff"/>
    ${lice(-142, 16)}
    <circle cx="-5" cy="-96" r="7" fill="${BOJE.koza}"/><circle cx="5" cy="-96" r="7" fill="${BOJE.koza}"/>`;
}

export function dijeteSlika() {
  return `
    <ellipse cx="0" cy="0" rx="34" ry="34" fill="#fff6c8" opacity=".55" class="anim-sjaj"/>
    <ellipse cx="0" cy="4" rx="26" ry="13" fill="#fffaf0" stroke="#e9dcc3" stroke-width="2"/>
    <path d="M-8 -2 Q0 10 8 -2" stroke="#e9dcc3" stroke-width="2" fill="none"/>
    ${na(-16, 0, 1, lice(0, 10, BOJE.koza, true))}`;
}

export function sin({ boja = '#6c8b3f', ruke = 'dolje', kleci = false } = {}) {
  const tijelo = kleci
    ? `<path d="M-26 0 L-20 -70 Q0 -80 20 -70 L30 0 Z" fill="${boja}"/>`
    : `<path d="M-26 0 L-21 -104 Q0 -114 21 -104 L26 0 Z" fill="${boja}"/>`;
  const vrh = kleci ? -100 : -134;
  const ruka = ruke === 'naprijed'
    ? `<path d="M16 ${vrh + 34} Q44 ${vrh + 42} 58 ${vrh + 40}" stroke="${boja}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="60" cy="${vrh + 40}" r="6" fill="${BOJE.koza}"/>`
    : ruke === 'gore'
    ? `<path d="M16 ${vrh + 30} Q30 ${vrh} 26 ${vrh - 26}" stroke="${boja}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="26" cy="${vrh - 28}" r="6" fill="${BOJE.koza}"/>`
    : `<path d="M17 ${vrh + 32} Q30 ${vrh + 60} 26 ${vrh + 80}" stroke="${boja}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  return `
    ${tijelo}
    <rect x="-22" y="${kleci ? -46 : -66}" width="44" height="6" rx="3" fill="#4a3a22"/>
    ${lice(vrh, 17)}
    <path d="M-18 ${vrh - 4} Q-16 ${vrh - 24} 0 ${vrh - 24} Q16 ${vrh - 24} 18 ${vrh - 4} Q8 ${vrh - 14} -18 ${vrh - 4}Z" fill="#4b2e1c"/>
    ${ruka}`;
}

export function zena({ boja = '#b5654a', marama = '#efe0c2', ruke = 'dolje' } = {}) {
  const ruka = ruke === 'oci'
    ? `<path d="M16 -104 Q34 -122 16 -142" stroke="${boja}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="13" cy="-144" r="6" fill="${BOJE.koza}"/>`
    : ruke === 'molitva'
    ? `<circle cx="0" cy="-98" r="7" fill="${BOJE.koza}"/>`
    : `<path d="M16 -104 Q30 -80 26 -62" stroke="${boja}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  return `
    <path d="M-32 0 Q-26 -110 -20 -140 Q0 -168 20 -140 Q26 -110 32 0 Z" fill="${boja}"/>
    <path d="M-20 -138 Q0 -168 20 -138 L22 -118 Q0 -126 -22 -118Z" fill="${marama}"/>
    ${lice(-136, 15)}
    ${ruka}`;
}

export function magarica({ jahacica = '' } = {}) {
  return `
    <rect x="-46" y="-48" width="10" height="48" rx="4" fill="#7d7d7d"/>
    <rect x="-28" y="-48" width="10" height="48" rx="4" fill="#8f8f8f"/>
    <rect x="26" y="-48" width="10" height="48" rx="4" fill="#7d7d7d"/>
    <rect x="42" y="-48" width="10" height="48" rx="4" fill="#8f8f8f"/>
    <path d="M-58 -70 Q-74 -60 -70 -40" stroke="#7d7d7d" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-70" rx="62" ry="32" fill="#9b9b9b"/>
    <path d="M44 -84 Q66 -120 78 -126 L96 -110 Q84 -96 62 -60 Z" fill="#9b9b9b"/>
    <ellipse cx="92" cy="-112" rx="22" ry="15" fill="#a8a8a8"/>
    <ellipse cx="106" cy="-106" rx="9" ry="8" fill="#cfcfcf"/>
    <ellipse cx="74" cy="-150" rx="7" ry="22" fill="#8f8f8f" transform="rotate(-15 74 -150)"/>
    <ellipse cx="86" cy="-150" rx="7" ry="22" fill="#9b9b9b" transform="rotate(10 86 -150)"/>
    <circle cx="90" cy="-118" r="3.5" fill="#222"/>
    <path d="M-30 -102 Q0 -110 30 -102 L26 -84 Q0 -90 -26 -84Z" fill="#b8352f"/>
    ${jahacica ? na(0, -92, 1, jahacica) : ''}`;
}

export function magaricaLezi() {
  return `
    <ellipse cx="0" cy="-26" rx="64" ry="26" fill="#9b9b9b"/>
    <path d="M40 -36 Q60 -70 76 -76 L92 -62 Q80 -50 60 -20Z" fill="#9b9b9b"/>
    <ellipse cx="88" cy="-62" rx="22" ry="14" fill="#a8a8a8"/>
    <ellipse cx="102" cy="-57" rx="9" ry="8" fill="#cfcfcf"/>
    <ellipse cx="72" cy="-98" rx="7" ry="20" fill="#8f8f8f" transform="rotate(-20 72 -98)"/>
    <ellipse cx="84" cy="-98" rx="7" ry="20" fill="#9b9b9b" transform="rotate(5 84 -98)"/>
    <path d="M83 -66 Q87 -63 91 -66" stroke="#222" stroke-width="3" fill="none"/>`;
}

export function vol({ lezi = false } = {}) {
  const noge = lezi ? '' : `
    <rect x="-56" y="-50" width="14" height="50" rx="5" fill="#6e4a2e"/>
    <rect x="-34" y="-50" width="14" height="50" rx="5" fill="#7e5636"/>
    <rect x="30" y="-50" width="14" height="50" rx="5" fill="#6e4a2e"/>
    <rect x="52" y="-50" width="14" height="50" rx="5" fill="#7e5636"/>`;
  const y = lezi ? 40 : 0;
  return `
    ${noge}
    <g transform="translate(0 ${y})">
    <ellipse cx="0" cy="-80" rx="76" ry="40" fill="#8c6040"/>
    <ellipse cx="-10" cy="-70" rx="30" ry="18" fill="#a77b55"/>
    <path d="M62 -96 Q84 -100 96 -84 L104 -60 Q90 -46 70 -58Z" fill="#8c6040"/>
    <ellipse cx="96" cy="-60" rx="16" ry="12" fill="#d9b393"/>
    <path d="M78 -98 Q70 -122 86 -128" stroke="#f1e4c8" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M98 -96 Q112 -118 100 -128" stroke="#f1e4c8" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${lezi ? `<path d="M80 -84 Q84 -81 88 -84" stroke="#222" stroke-width="3" fill="none"/>` : `<circle cx="86" cy="-84" r="3.5" fill="#222"/>`}
    </g>`;
}

export function kola() {
  return `
    <rect x="-70" y="-74" width="140" height="44" rx="6" fill="#a8763f"/>
    <rect x="-70" y="-74" width="140" height="10" fill="#8a5d2e"/>
    <ellipse cx="-30" cy="-84" rx="26" ry="14" fill="#e3c27c"/>
    <ellipse cx="20" cy="-86" rx="30" ry="16" fill="#f4ecdc"/>
    <circle cx="52" cy="-82" r="10" fill="#d48a3a"/>
    <line x1="70" y1="-50" x2="130" y2="-60" stroke="#6b4423" stroke-width="6"/>
    <g class="anim-kotac"><circle cx="-40" cy="-26" r="26" fill="none" stroke="#5c3a22" stroke-width="7"/><line x1="-40" y1="-52" x2="-40" y2="0" stroke="#5c3a22" stroke-width="4"/><line x1="-66" y1="-26" x2="-14" y2="-26" stroke="#5c3a22" stroke-width="4"/></g>
    <g class="anim-kotac"><circle cx="40" cy="-26" r="26" fill="none" stroke="#5c3a22" stroke-width="7"/><line x1="40" y1="-52" x2="40" y2="0" stroke="#5c3a22" stroke-width="4"/><line x1="14" y1="-26" x2="66" y2="-26" stroke="#5c3a22" stroke-width="4"/></g>`;
}

export function pastir({ boja = '#b08a5a', kleci = false, ruka = 'stap' } = {}) {
  const h = kleci ? 70 : 104;
  const vrh = -h - 30;
  return `
    ${ruka === 'stap' && !kleci ? `<path d="M-36 0 L-36 -150 Q-36 -172 -54 -170" stroke="#6b4423" stroke-width="6" fill="none" stroke-linecap="round"/>` : ''}
    <path d="M-27 0 L-21 ${-h} Q0 ${-h - 10} 21 ${-h} L${kleci ? 32 : 27} 0 Z" fill="${boja}"/>
    <path d="M-27 0 L-24 ${-h + 30} L24 ${-h + 30} L27 0Z" fill="#000" opacity=".08"/>
    ${lice(vrh, 17)}
    <path d="M-19 ${vrh - 2} Q0 ${vrh - 30} 19 ${vrh - 2} L21 ${vrh + 14} Q0 ${vrh + 2} -21 ${vrh + 14}Z" fill="#e9dcc0"/>
    <path d="M-12 ${vrh + 10} Q0 ${vrh + 30} 12 ${vrh + 10}" fill="#5b3a26"/>
    ${ruka === 'gore' ? `<path d="M16 ${vrh + 34} Q34 ${vrh + 4} 30 ${vrh - 26}" stroke="${boja}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="30" cy="${vrh - 28}" r="6" fill="${BOJE.koza}"/><path d="M30 ${vrh - 30} L30 ${vrh - 110}" stroke="#6b4423" stroke-width="5"/>` : ''}
    ${ruka === 'dar' ? `<path d="M14 ${vrh + 34} Q40 ${vrh + 44} 54 ${vrh + 40}" stroke="${boja}" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="48" y="${vrh + 20}" width="30" height="24" rx="5" fill="#c9893a"/><ellipse cx="63" cy="${vrh + 20}" rx="15" ry="5" fill="#f6c453"/>` : ''}`;
}

export function ovca({ glava = 'desno' } = {}) {
  const gx = glava === 'desno' ? 44 : -44;
  return `
    <rect x="-26" y="-30" width="7" height="30" fill="#3a3a3a"/>
    <rect x="-8" y="-30" width="7" height="30" fill="#3a3a3a"/>
    <rect x="12" y="-30" width="7" height="30" fill="#3a3a3a"/>
    <rect x="26" y="-30" width="7" height="30" fill="#3a3a3a"/>
    <circle cx="-22" cy="-50" r="20" fill="#fbfbf6"/><circle cx="0" cy="-58" r="24" fill="#fbfbf6"/>
    <circle cx="22" cy="-50" r="20" fill="#fbfbf6"/><circle cx="0" cy="-40" r="22" fill="#f1f1ea"/>
    <ellipse cx="${gx}" cy="-56" rx="14" ry="11" fill="#3a3a3a"/>
    <circle cx="${gx + (glava === 'desno' ? 4 : -4)}" cy="-58" r="2.5" fill="#fff"/>`;
}

export function koza() {
  return `
    <rect x="-24" y="-30" width="7" height="30" fill="#5a4030"/><rect x="18" y="-30" width="7" height="30" fill="#5a4030"/>
    <ellipse cx="0" cy="-42" rx="34" ry="18" fill="#8a6a4e"/>
    <path d="M26 -50 Q44 -48 52 -24 L40 -18 Q34 -34 22 -40Z" fill="#8a6a4e"/>
    <path d="M30 -56 Q26 -72 18 -76" stroke="#d6c7a8" stroke-width="4" fill="none" stroke-linecap="round"/>`;
}

export function andjeo({ krila = '#f6d77a' } = {}) {
  return `
    <path d="M-10 -110 Q-80 -150 -92 -80 Q-60 -96 -14 -80Z" fill="${krila}" opacity=".95"/>
    <path d="M10 -110 Q80 -150 92 -80 Q60 -96 14 -80Z" fill="${krila}" opacity=".95"/>
    <path d="M-30 0 Q-26 -80 -18 -110 Q0 -122 18 -110 Q26 -80 30 0 Q0 -10 -30 0Z" fill="#fffdf5"/>
    <path d="M-22 -48 Q0 -40 22 -48" stroke="#f0e3c0" stroke-width="3" fill="none"/>
    ${lice(-132, 16)}
    <path d="M-16 -140 Q0 -158 16 -140 Q10 -150 0 -150 Q-10 -150 -16 -140Z" fill="#f2c35b"/>
    <ellipse cx="0" cy="-160" rx="18" ry="5" fill="none" stroke="${BOJE.zlato}" stroke-width="4"/>
    <circle cx="0" cy="-92" r="6" fill="${BOJE.koza}"/>`;
}

export function ptica(x, y, s = 1) {
  return na(x, y, s, `
    <ellipse cx="0" cy="0" rx="14" ry="10" fill="#4b4b6a"/>
    <circle cx="10" cy="-8" r="7" fill="#4b4b6a"/>
    <path d="M16 -8 L23 -6 L16 -4Z" fill="#e3a23a"/>
    <circle cx="11" cy="-10" r="1.6" fill="#fff"/>`);
}

// --- krajolik ---

export function nebo(id, vrsta) {
  const g = {
    dan: ['#8ec5f0', '#d8eefb'],
    poslijepodne: ['#f3b67a', '#fbe3b8'],
    sumrak: ['#2c3e70', '#e58f6b'],
    noc: ['#0f1a3a', '#2b3f73'],
    zora: ['#3b4a85', '#f2b38a'],
    izlazak: ['#f7c98a', '#fff1d6'],
  }[vrsta];
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#${id})"/>`;
}

let sjeme = 7;
function slucajno() { sjeme = (sjeme * 9301 + 49297) % 233280; return sjeme / 233280; }

export function zvijezde(n = 80, { titraju = true, visina = 560, pocetak = 3 } = {}) {
  sjeme = pocetak;
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = slucajno() * 1600, y = slucajno() * visina, r = 1 + slucajno() * 2.6;
    const d = (slucajno() * 4).toFixed(2);
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff8dc" class="${titraju ? 'anim-titraj' : ''}" style="animation-delay:-${d}s"/>`;
  }
  return s;
}

export function mjesec(x, y, r = 50) {
  return `<circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="#fff6d0" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff3c4"/>
    <circle cx="${x - r * .3}" cy="${y - r * .2}" r="${r * .15}" fill="#eadca5"/><circle cx="${x + r * .3}" cy="${y + r * .25}" r="${r * .1}" fill="#eadca5"/>`;
}

export function sunce(x, y, r = 70, klasa = '') {
  return `<g class="${klasa}"><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="#fff2b0" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd866"/></g>`;
}

export function oblak(x, y, s = 1, klasa = 'anim-plovi', boja = '#fff') {
  return na(x, y, s, `<g fill="${boja}"><ellipse cx="0" cy="0" rx="70" ry="28"/><ellipse cx="-40" cy="6" rx="44" ry="22"/><ellipse cx="44" cy="6" rx="48" ry="22"/><ellipse cx="6" cy="-20" rx="44" ry="30"/></g>`, klasa);
}

export function brdo(d, boja) {
  return `<path d="${d}" fill="${boja}"/>`;
}

export function kuca(x, y, s = 1, boja = '#e9d3a9') {
  return na(x, y, s, `
    <rect x="-60" y="-90" width="120" height="90" fill="${boja}"/>
    <rect x="-66" y="-98" width="132" height="12" fill="#cfb586"/>
    <rect x="-14" y="-50" width="28" height="50" rx="14" fill="#6b4a32"/>
    <rect x="-46" y="-72" width="18" height="18" fill="#6b4a32"/>
    <rect x="28" y="-72" width="18" height="18" fill="#6b4a32"/>`);
}

export function maslina(x, y, s = 1) {
  return na(x, y, s, `
    <path d="M-8 0 Q-12 -60 -2 -90 L8 -90 Q14 -50 10 0Z" fill="#7a5a3c"/>
    <ellipse cx="0" cy="-120" rx="70" ry="44" fill="#7f9a5a"/>
    <ellipse cx="-36" cy="-100" rx="40" ry="28" fill="#8faa66"/>
    <ellipse cx="38" cy="-104" rx="42" ry="28" fill="#6f8a4e"/>`);
}

export function palma(x, y, s = 1) {
  return na(x, y, s, `
    <path d="M-6 0 Q-14 -120 6 -220 L16 -218 Q2 -120 10 0Z" fill="#9a7048"/>
    <g fill="#5f8f45">
      <path d="M10 -220 Q-60 -250 -110 -200 Q-50 -225 10 -212Z"/>
      <path d="M10 -220 Q80 -260 130 -200 Q70 -228 10 -212Z"/>
      <path d="M10 -222 Q-20 -290 -70 -290 Q-20 -270 6 -216Z"/>
      <path d="M10 -222 Q50 -290 100 -280 Q50 -266 14 -216Z"/>
    </g>`);
}

export function spilja(x, y, s = 1, { svjetlo = false, unutra = '' } = {}) {
  return na(x, y, s, `
    <path d="M-330 0 Q-310 -250 -120 -320 Q60 -370 220 -280 Q350 -200 340 0Z" fill="${BOJE.kamen}"/>
    <path d="M-250 0 Q-240 -160 -110 -230 Q40 -280 170 -200 Q250 -130 250 0Z" fill="#9c8a76"/>
    <path d="M-150 0 Q-150 -170 0 -180 Q150 -170 150 0Z" fill="${svjetlo ? '#fff2b8' : '#2e241d'}"/>
    ${svjetlo ? `<path d="M-150 0 Q-150 -170 0 -180 Q150 -170 150 0Z" fill="#ffe27a" class="anim-sjaj"/>` : ''}
    ${unutra}
    <ellipse cx="-200" cy="-60" rx="30" ry="14" fill="${BOJE.kamenTamni}" opacity=".35"/>
    <ellipse cx="190" cy="-120" rx="22" ry="10" fill="${BOJE.kamenTamni}" opacity=".35"/>`);
}

export function trava(y, boja = '#7aa456') {
  return `<rect x="0" y="${y}" width="1600" height="${900 - y}" fill="${boja}"/>`;
}

export function zrake(x, y, boja = '#fff3b0', klasa = 'anim-zrake') {
  let s = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const a2 = a + 0.09;
    s += `<path d="M0 0 L${Math.cos(a) * 1400} ${Math.sin(a) * 1400} L${Math.cos(a2) * 1400} ${Math.sin(a2) * 1400}Z"/>`;
  }
  return `<g transform="translate(${x} ${y})"><g class="${klasa}" fill="${boja}" opacity=".35">${s}</g></g>`;
}

export function dah(x, y) {
  return `<g class="anim-dah"><circle cx="${x}" cy="${y}" r="9" fill="#fff" opacity=".7"/><circle cx="${x + 16}" cy="${y - 8}" r="12" fill="#fff" opacity=".55"/><circle cx="${x + 36}" cy="${y - 14}" r="14" fill="#fff" opacity=".4"/></g>`;
}
