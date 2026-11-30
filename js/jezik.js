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
      Osim kratkog uvoda na početnom ekranu, izvorni tekst knjige ovdje nije objavljen.</p>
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

  // Dobrodošlica
  dobNaslov: 'ISUSOVO DJETINJSTVO',
  dobPodnaslov: 'prepričano iz istoimene knjige',
  dobKnjiga: 'Jakovljevo veliko i radosno otkrivenje o Isusovu djetinjstvu, od vremena kad je Josip uzeo Mariju k sebi',
  dobUvod: 'Jakov, jedan od Josipovih sinova, sve je ovo zapisao. Ali, s vremenom je mnogo toga izgubljeno pa nije bilo moguće ovo evanđelje kao autentično uvrstiti u Sveto pismo. Ali, Ja ću ti dati izvorno Jakovljevo veliko, radosno otkrivenje o dolasku Spasitelja, samo od početka gore spomenuta vremena. Jakov je osim toga napisao i životopis Marijin od njezina rođenja, kao i životopis Josipov. Dakle, piši prvo poglavlje!',
  dobPotpis: 'primio i zapisao Jakob Lorber',
  zapocni: 'Započni čitanje',
  slikaDobrodoslice: 'Rođenje Isusa u špilji',

  // Početna i izbornik
  slikovnica: 'Slikovnica',
  kartaIPrice: 'Karta i priče',
  priceNav: 'Priče',
  kartaNav: 'Karta',
  postavke: 'Postavke',
  natrag: 'Natrag',
  nastaviGdjeSiStao: 'Nastavi gdje si stao',
  nastaviCitati: 'Nastavi čitati',
  pocniCitati: 'Počni čitati',
  nastavi: 'Nastavi',
  staoSiKod: 'Stao si kod {i}. slike od {n}.',
  prvaPrica: 'Prva priča čeka te.',
  svePrice: 'Sve priče',
  pomakniDolje: 'Sve priče – pomiči prema dolje',
  procitano: '✓ pročitano',
  citasSada: 'čitaš sada',
  ovdjeSi: 'Ovdje si',
  rasiriPrste: 'Raširi prste za uvećanje',
  savjetKarta: 'Klikni oblačić na karti da otvoriš priču.',
  uvecaj: 'Uvećaj kartu',
  umanji: 'Umanji kartu',
  price: 'Priče',

  // Postavke
  kratkoK: 'Kratko',
  mladiK: 'Manja djeca',
  starijiK: 'Starija djeca',
  verzijaOpis: 'Kratko: najkraći tekst · Manja djeca: proširena, bez nasilnih prizora · Starija djeca: proširena, prema knjizi',
  izgled: 'Izgled',
  temaAuto: 'Auto',
  temaSvijetlo: 'Svijetlo',
  temaTamno: 'Tamno',
  temaOpis: 'Auto prati postavku mobitela ili računala.',
  citajAuto: 'Čitaj naglas',
  velicinaSlova: 'Veličina slova',
  manjaSlova: 'Manja slova',
  vecaSlova: 'Veća slova',
  offNaslov: 'Čitanje bez interneta',
  offOpis: 'Spremi sve priče i slike na uređaj (oko 90 MB). Nakon toga sve radi i bez signala.',
  offGumb: 'Spremi za čitanje bez interneta',
  offSpremam: 'Spremam slike… {a} od {b}',
  offGotovo: '✓ Sve je spremljeno – aplikacija radi i bez interneta.',
  offGreska: 'Spremanje nije dovršeno. Pokušaj ponovno kad imaš internet.',
  offNema: 'Ovaj preglednik ne podržava čitanje bez interneta.',
  dodajNaslov: 'Dodaj na početni zaslon',
  dodajIphone: '<b>iPhone/iPad:</b> u Safariju dodirni Dijeli, pa „Dodaj na početni zaslon“.',
  dodajAndroid: '<b>Android:</b> u Chromeu dodirni ⋮, pa „Instaliraj aplikaciju“.',
  dodajOpis: 'Ikona se tada otvara preko cijelog zaslona, kao prava aplikacija.',
  instaliraj: 'Instaliraj aplikaciju',
  instalirano: '✓ Aplikacija je instalirana.',
  oAplikaciji: 'Za roditelje i učitelje',
};
