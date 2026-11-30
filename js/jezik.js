// Jezik aplikacije: 'hr' (izvorni), 'en' ili 'de'. Izbor se pamti u localStorage.
// Prijevodi su u js/prijevodi/<jezik>.js; ono što nije prevedeno ostaje na hrvatskom.

export const JEZICI = [
  { kod: 'hr', zastava: '🇭🇷', ime: 'Hrvatski', glas: 'hr-HR' },
  { kod: 'en', zastava: '🇬🇧', ime: 'English', glas: 'en-GB' },
  { kod: 'de', zastava: '🇩🇪', ime: 'Deutsch', glas: 'de-DE' },
];

export const jezik = () => {
  const j = globalThis.JEZIK ?? globalThis.localStorage?.getItem('jezik');
  return JEZICI.some(x => x.kod === j) ? j : 'hr';
};

const ucitano = {};
// Vraća prijevod za trenutni jezik (ili null za hrvatski).
export async function prijevod() {
  const j = jezik();
  if (j === 'hr') return null;
  return (ucitano[j] ??= (await import(`./prijevodi/${j}.js`)).default);
}

// Sučelje na hrvatskom; prijevodi su u prijevodi/<jezik>/ui.js
export const UI_HR = {
  naslov: 'Isusovo djetinjstvo',
  podnaslov: 'Slikovnica u 33 priče · od Nazareta do Egipta i natrag',
  naslovStranice: 'Isusovo djetinjstvo – priče za djecu',
  verzijaPrica: 'Verzija priča',
  kratko: '📄 Kratko',
  mladi: '🧸 Za manju djecu',
  stariji: '📖 Za stariju djecu',
  jezik: 'Jezik',
  karta: 'Karta putovanja svete obitelji',
  more: 'Veliko more',
  prica: 'Priča',
  pogl: 'pogl.',
  uskoro: 'uskoro',
  uskoroObavijest: 'Ova priča stiže uskoro! ✨',
  zaOdrasle: 'ℹ️ Za roditelje i učitelje',
  info: `<h3>O ovoj slikovnici</h3>
      <p>Priče su <b>slobodno prepričane za djecu od 3 do 10 godina</b> prema knjizi
      <i>Isusovo djetinjstvo – Jakovljevo evanđelje</i> (J. Lorber; hrv. izdanje Sara naklada, 2004.).
      Izvorni tekst knjige ovdje nije objavljen.</p>
      <p>Postoje tri verzije: <b>Kratko</b> (najkraći tekst), <b>Za manju djecu</b> (proširena, bez nasilnih prizora)
      i <b>Za stariju djecu</b> (proširena, prati knjigu doslovno).</p>
      <p>Uz svaku priču piše iz kojih je poglavlja.</p>
      <p><b>Kako koristiti:</b> strelice ← → ili dodir za listanje, <b>⛶</b> za cijeli zaslon (projektor),
      <b>🔊</b> za čitanje naglas, <b>▶</b> za samostalno prikazivanje.</p>`,
  uRedu: 'U redu',
  natragNaKartu: 'Natrag na kartu',
  citajNaglas: 'Čitaj naglas',
  samoPrikazuj: 'Samo prikazuj',
  cijeliZaslon: 'Cijeli zaslon',
  prethodna: 'Prethodna slika',
  sljedeca: 'Sljedeća slika',
  slika: 'Slika',
  od: 'od',
  slikaUskoro: 'slika uskoro',
  bravo: 'Bravo!',
  tocnihOdgovora: 'Točnih odgovora',
  ispocetka: '↺ Ispočetka',
  naKartu: '🗺️ Na kartu',
  pitanje: 'Pitanje',
  tocno: 'Točno!',
  pokusajPonovno: 'Pokušaj ponovno!',
};
