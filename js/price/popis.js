import { PRICE_SCENE } from './sve.js';
import { PROSIRENO } from './prosireno.js';
import { PROSIRENO as PROSIRENO_MLADI } from './prosireno-mladi.js';
import { prijevod } from '../jezik.js';

// Verzija priča: 'kratko' (prvobitni kratki tekst), 'mladi' (proširena, blaža za manju djecu)
// ili 'stariji' (proširena, doslovno prema knjizi). Generator slika postavlja globalThis.VERZIJA.
const VERZIJE = ['kratko', 'mladi', 'stariji'];
export const verzija = () => {
  const v = globalThis.VERZIJA ?? globalThis.localStorage?.getItem('verzija');
  return VERZIJE.includes(v) ? v : 'kratko';
};

// Popis svih 33 priča iz knjige „Isusovo djetinjstvo“ (Jakovljevo evanđelje, J. Lorber).
// `gotova: true` znači da priča ima scene u datoteci js/price/NN-*.js (vidi UCITAJ ispod).

export const DIJELOVI = [
  { id: 1, naslov: 'Prije rođenja', boja: '#7aa7d9' },
  { id: 2, naslov: 'Betlehem', boja: '#f0b65a' },
  { id: 3, naslov: 'Bijeg u Egipat', boja: '#d98a5a' },
  { id: 4, naslov: 'Život u Ostrazini', boja: '#6fb59a' },
  { id: 5, naslov: 'Pouke i igre', boja: '#a98ad9' },
  { id: 6, naslov: 'Povratak u Nazaret', boja: '#d9728a' },
];

export const PRICE = [
  { id: 1, dio: 1, naslov: 'Marija i anđeo', poglavlja: '1–6', emoji: '👼' },
  { id: 2, dio: 1, naslov: 'Josipova briga', poglavlja: '7–11', emoji: '🤔' },
  { id: 3, dio: 2, naslov: 'Rođenje u špilji', poglavlja: '12–18', emoji: '⭐' },
  { id: 4, dio: 2, naslov: 'Satnik Kornelije', poglavlja: '19–23', emoji: '🛡️' },
  { id: 5, dio: 2, naslov: 'U Hramu', poglavlja: '24–28', emoji: '🕍' },
  { id: 6, dio: 2, naslov: 'Tri mudraca', poglavlja: '29–32', emoji: '👑' },
  { id: 7, dio: 3, naslov: 'Bijeg i dobri Cirenije', poglavlja: '33–43', emoji: '🐪' },
  { id: 8, dio: 3, naslov: 'Novi dom', poglavlja: '44–51', emoji: '🏠' },
  { id: 9, dio: 3, naslov: 'Jakov čuva maloga Isusa', poglavlja: '52–65', emoji: '🍼' },
  { id: 10, dio: 3, naslov: 'Velika oluja', poglavlja: '66–79', emoji: '🌪️' },
  { id: 11, dio: 3, naslov: 'Priče uz večeru', poglavlja: '80–87', emoji: '🌙' },
  { id: 12, dio: 4, naslov: 'Rad u polju', poglavlja: '88–92', emoji: '🌾' },
  { id: 13, dio: 4, naslov: 'Tulija progleda', poglavlja: '93–98', emoji: '👁️' },
  { id: 14, dio: 4, naslov: 'Svadba', poglavlja: '99–111', emoji: '💍' },
  { id: 15, dio: 4, naslov: 'Anđeli u kući', poglavlja: '112–119', emoji: '🕊️' },
  { id: 16, dio: 4, naslov: 'Lavovi na brdu', poglavlja: '120–132', emoji: '🦁' },
  { id: 17, dio: 4, naslov: 'Oprošteno je', poglavlja: '133–142', emoji: '🤝' },
  { id: 18, dio: 4, naslov: 'Brod i siromasi', poglavlja: '143–156', emoji: '⛵' },
  { id: 19, dio: 4, naslov: 'Mirni dani', poglavlja: '157–165', emoji: '🐑' },
  { id: 20, dio: 5, naslov: 'Ribar Jonatan i mjesec', poglavlja: '166–181', emoji: '🐟' },
  { id: 21, dio: 5, naslov: 'Globus', poglavlja: '182–188', emoji: '🌍' },
  { id: 22, dio: 5, naslov: 'Igre s Isusom', poglavlja: '189–198', emoji: '🏃' },
  { id: 23, dio: 5, naslov: 'Isus govori o budućnosti', poglavlja: '199–206', emoji: '📜' },
  { id: 24, dio: 5, naslov: 'Noćna oluja', poglavlja: '207–210', emoji: '⛈️' },
  { id: 25, dio: 5, naslov: 'Gdje je Isus?', poglavlja: '211–220', emoji: '🔎' },
  { id: 26, dio: 5, naslov: 'Kometi', poglavlja: '221–225', emoji: '☄️' },
  { id: 27, dio: 5, naslov: 'Prazna smočnica', poglavlja: '226–233', emoji: '🧺' },
  { id: 28, dio: 5, naslov: 'Veliki požar', poglavlja: '234–244', emoji: '🔥' },
  { id: 29, dio: 5, naslov: 'Zbogom, Cirenije', poglavlja: '245–247', emoji: '👋' },
  { id: 30, dio: 5, naslov: 'Lopovi i ljubav', poglavlja: '248–256', emoji: '❤️' },
  { id: 31, dio: 6, naslov: 'Natrag kući', poglavlja: '257–269', emoji: '🏡' },
  { id: 32, dio: 6, naslov: 'Djevojčica opet hoda', poglavlja: '270–278', emoji: '🚶‍♀️' },
  { id: 33, dio: 6, naslov: 'Ptice od gline', poglavlja: '279–297', emoji: '🐦' },
];

const dvije = n => String(n).padStart(2, '0');

// Svaka priča sad je gotova; priča 3 ima i vlastite SVG crteže.
PRICE.forEach(p => { p.gotova = true; });

export const UCITAJ = Object.fromEntries(PRICE.map(p => [p.id, async () => {
  const v = verzija();
  const T = await prijevod();
  const x = v === 'kratko' ? null : (v === 'mladi' ? PROSIRENO_MLADI : PROSIRENO)[p.id];
  let prica;
  if (x) prica = {
    id: p.id, naslov: p.naslov, poglavlja: p.poglavlja, emoji: p.emoji, isus: x.isus ?? null, prosireno: true,
    scene: x.scene.map(s => ({ ...s, efekti: s.efekti || [], slika: `slike/${s.slika}.webp` })),
    kviz: x.kviz.map(([pitanje, odgovori, tocan]) => ({ pitanje, odgovori, tocan })),
  };
  else if (p.id === 3) prica = (await import('./03-rodjenje.js')).default;
  else {
    const d = PRICE_SCENE[p.id];
    prica = {
      id: p.id,
      naslov: p.naslov,
      poglavlja: p.poglavlja,
      emoji: p.emoji,
      isus: d.isus,
      scene: d.scene.map(([naslov, tekst, prompt, efekti = []], i) => ({
        naslov, tekst, prompt, efekti, slika: `slike/${dvije(p.id)}/${dvije(i + 1)}.webp`,
      })),
      kviz: d.kviz.map(([pitanje, odgovori, tocan]) => ({ pitanje, odgovori, tocan })),
    };
  }
  return { default: T ? prevedi(prica, T, v) : prica };
}]));

// Sve slike svih verzija (za spremanje za čitanje bez interneta)
export async function sveSlike() {
  const s = new Set();
  for (const p of PRICE) {
    if (p.id === 3) (await import('./03-rodjenje.js')).default.scene.forEach(x => x.slika && s.add(x.slika));
    else PRICE_SCENE[p.id]?.scene.forEach((_, i) => s.add(`slike/${dvije(p.id)}/${dvije(i + 1)}.webp`));
    for (const X of [PROSIRENO, PROSIRENO_MLADI]) X[p.id]?.scene.forEach(x => s.add(`slike/${x.slika}.webp`));
  }
  return [...s];
}

// Sličica priče (prva slika kratke verzije)
export const slicica = id => `slike/${dvije(id)}/01.webp`;

// Preko hrvatske priče stavi prijevod (što nije prevedeno, ostaje hrvatski).
// kratko: scene po redu; proširene: scene po oznaci slike ('NN/MMa').
function prevedi(prica, T, v) {
  const id = prica.id;
  const kratko = T.kratko?.[id], st = T.prosireno?.[id], ml = v === 'mladi' ? T.mladi?.[id] : null;
  const scena = (s, i) => {
    const t = !prica.prosireno ? kratko?.s?.[i]
      : ml?.s?.[s.slika.slice(6, -5)] ?? st?.s?.[s.slika.slice(6, -5)];
    return t ? { ...s, naslov: t[0], tekst: t[1] } : s;
  };
  const kv = !prica.prosireno ? kratko?.k : ml?.k ?? st?.k;
  return {
    ...prica,
    naslov: T.price?.[id] ?? prica.naslov,
    scene: prica.scene.map(scena),
    kviz: prica.kviz.map((q, n) => kv?.[n] ? { ...q, pitanje: kv[n][0], odgovori: kv[n][1] } : q),
  };
}

// Mjesta na karti (koordinate u viewBoxu 1600x900)
export const MJESTA = [
  { naziv: 'Nazaret', x: 1250, y: 210 },
  { naziv: 'Betlehem', x: 1180, y: 560 },
  { naziv: 'Jeruzalem', x: 1210, y: 500 },
  { naziv: 'Ostrazine (Egipat)', x: 520, y: 600 },
  { naziv: 'Tir', x: 1000, y: 70 },
];
