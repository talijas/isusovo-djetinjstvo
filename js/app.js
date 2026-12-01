import { PRICE, DIJELOVI, UCITAJ, MJESTA, verzija, sveSlike, slicica } from './price/popis.js';
import { JEZICI, jezik, prijevod, UI_HR } from './jezik.js';
import { zvijezde, zrake, na, oblak, dah } from './art/likovi.js';

// Tekstovi sučelja za trenutni jezik (puni se u usmjeri())
let UI = UI_HR, T = null;
const app = document.getElementById('app');
const $ = (s, el = document) => el.querySelector(s);
const naslovPrice = p => T?.price?.[p.id] ?? p.naslov;
const naslovDijela = d => T?.dijelovi?.[d.id] ?? d.naslov;
const bojaPrice = p => DIJELOVI.find(d => d.id === p.dio).boja;
const zamijeni = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- Postavke (pamte se na uređaju) ----------
const ls = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* privatni način */ } },
};
const tema = () => ['auto', 'svijetlo', 'tamno'].includes(ls.get('tema')) ? ls.get('tema') : 'auto';
const SLOVA = [0.9, 1, 1.15, 1.3];
const slova = () => SLOVA.includes(+ls.get('slova')) ? +ls.get('slova') : 1;

function primijeniIzgled() {
  const t = tema(), h = document.documentElement;
  if (t === 'auto') delete h.dataset.tema; else h.dataset.tema = t;
  h.style.setProperty('--slova', slova());
  const tamno = t === 'tamno' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.content = tamno ? '#19140f' : '#fdf6e7');
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', primijeniIzgled);
primijeniIzgled();

// ---------- Gdje si stao ----------
const napredak = {
  zadnje() {
    try {
      const z = JSON.parse(ls.get('zadnje'));
      return z && PRICE.some(p => p.id === z.id) ? z : null;
    } catch { return null; }
  },
  spremi(id, i, n) { ls.set('zadnje', JSON.stringify({ id, i, n, v: verzija() })); },
  procitane() { try { return new Set(JSON.parse(ls.get('procitano')) || []); } catch { return new Set(); } },
  oznaci(id) { const s = this.procitane(); s.add(id); ls.set('procitano', JSON.stringify([...s])); },
};

// ---------- Glas (čitanje naglas) ----------
const glas = {
  ukljucen: ls.get('citaj') === '1',
  voice: null,
  init() {
    if (!this.dostupan()) return;
    this.nadji();
    speechSynthesis.onvoiceschanged = () => this.nadji();
  },
  jezik() { return JEZICI.find(x => x.kod === jezik()).glas; },
  nadji() {
    if (!this.dostupan()) return;
    const v = speechSynthesis.getVoices(), j = jezik();
    this.voice = v.find(x => x.lang?.toLowerCase().startsWith(j)) || (j === 'hr' ? v.find(x => /sr|bs/i.test(x.lang)) : null) || null;
  },
  dostupan() { return 'speechSynthesis' in window; },
  postavi(da) { this.ukljucen = da; ls.set('citaj', da ? '1' : '0'); },
  citaj(tekst, kraj) {
    if (!this.dostupan()) return kraj?.();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(tekst.replace(/[„“]/g, '"'));
    u.lang = this.jezik();
    if (this.voice) u.voice = this.voice;
    u.rate = 0.9;
    u.pitch = 1.05;
    u.onend = () => kraj?.();
    speechSynthesis.speak(u);
  },
  stani() { if (this.dostupan()) speechSynthesis.cancel(); },
};
glas.init();

// ---------- Ikone ----------
const ik = (d, w = 24) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IK = {
  knjiga: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  karta: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  postavke: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  natrag: '<path d="M15 18l-6-6 6-6"/>',
  dalje: '<path d="M9 18l6-6-6-6"/>',
  dolje: '<path d="M12 5v14M6 13l6 6 6-6"/>',
};
const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

// ---------- Usmjeravanje ----------
let dobrodoslicaVidjena = false;
let instalacija = null; // beforeinstallprompt

async function usmjeri() {
  glas.stani();
  document.onkeydown = null;
  T = await prijevod();
  UI = { ...UI_HR, ...T?.ui };
  document.documentElement.lang = jezik();
  const h = location.hash;
  const m = h.match(/^#\/prica\/(\d+)(?:\/(\d+))?/);
  if (m) { dobrodoslicaVidjena = true; return prikaziPricu(+m[1], m[2] ? +m[2] - 1 : 0); }
  if (h === '#/postavke') { dobrodoslicaVidjena = true; return prikaziPostavke(); }
  if (h === '#/karta') { dobrodoslicaVidjena = true; return prikaziKartuStariji(); }
  if (h === '#/upute') { dobrodoslicaVidjena = true; return prikaziUpute(); }
  if (h === '#/dobrodoslica') return prikaziDobrodoslicu();
  if (!dobrodoslicaVidjena) return prikaziDobrodoslicu();
  prikaziPocetnu();
  window.scrollTo(0, 0);
}

// ---------- Dobrodošlica ----------
function prikaziDobrodoslicu() {
  document.title = UI.naslovStranice;
  app.innerHTML = `
    <div class="dobrodoslica">
      <img class="dob-slika" src="slike/03/07.webp" alt="${esc(UI.slikaDobrodoslice)}">
      <div class="dob-tekst">
        <div class="dob-glava">
          <h1>${UI.dobNaslov}</h1>
          <p class="dob-podnaslov">${UI.dobPodnaslov}</p>
        </div>
        <span class="dob-crta" aria-hidden="true"></span>
        <div class="dob-uvod">
          <p class="dob-knjiga">${UI.dobKnjiga}</p>
          <p class="dob-citat">${UI.dobUvod} <b>${UI.dobPotpis}</b></p>
        </div>
        <div class="dob-gumbi">
          <a href="#/" class="gumb-glavni" id="zapocni">${UI.zapocni} ${PLAY}</a>
          <div class="dob-sporedni">
            <a href="#/postavke" class="gumb-sporedni">${ik(IK.postavke, 18)} ${UI.postavke}</a>
            ${segment(UI.jezik, JEZICI.map(j => [j.kod, j.kod.toUpperCase(), `lang="${j.kod}" title="${j.ime}"`]), jezik()).replace('class="segment', 'id="dobJezik" class="segment')}
          </div>
        </div>
      </div>
    </div>`;
  $('#dobJezik').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { ls.set('jezik', b.dataset.v); glas.nadji(); usmjeri(); } };
  $('#zapocni').onclick = e => {
    e.preventDefault();
    dobrodoslicaVidjena = true;
    if (location.hash && location.hash !== '#/') location.hash = '#/'; else prikaziPocetnu();
  };
}

// ---------- Okvir stranica (izbornik) ----------
function okvir(aktivno, sadrzaj) {
  // izbornik je uvijek na istom mjestu; za Kratko i Manja djeca priče i karta su na istoj kartici
  const stavke = verzija() === 'stariji'
    ? [['#/', IK.knjiga, UI.priceNav, 'pocetna'], ['#/karta', IK.karta, UI.kartaNav, 'karta'], ['#/postavke', IK.postavke, UI.postavke, 'postavke']]
    : [['#/', IK.karta, UI.kartaIPrice, 'pocetna'], ['#/postavke', IK.postavke, UI.postavke, 'postavke']];
  app.innerHTML = `
    <div class="ljuska ljuska-stariji">
      <nav class="izbornik" aria-label="${esc(UI.naslov)}">
        <a href="#/dobrodoslica" class="izbornik-znak"><small>${UI.slikovnica}</small>${UI.naslov}</a>
        ${stavke.map(([h, i, t, k]) => `<a href="${h}" class="izbornik-stavka"${k === aktivno ? ' aria-current="page"' : ''}>${ik(i)}<span>${t}</span></a>`).join('')}
      </nav>
      <main class="sadrzaj">${sadrzaj}</main>
    </div>`;
}

// ---------- Karta ----------
const DIONICE = [
  { d: 'M1250 210 Q1360 390 1185 560', od: 1, do: 3 },
  { d: 'M1120 645 Q930 860 600 650', od: 4, do: 7 },
  { d: 'M500 640 Q300 580 250 710 Q230 860 480 850 Q690 860 740 780', od: 8, do: 30 },
  { d: 'M840 640 Q960 420 1190 250', od: 31, do: 33 },
];

let TOCKE = null;
function tockeNaKarti() {
  if (TOCKE) return TOCKE;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.style.cssText = 'position:absolute;width:0;height:0';
  document.body.appendChild(svg);
  const tocke = {};
  for (const dio of DIONICE) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', dio.d);
    svg.appendChild(p);
    const L = p.getTotalLength();
    const n = dio.do - dio.od + 1;
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const pt = p.getPointAtLength(t * L);
      tocke[dio.od + i] = { x: Math.round(pt.x), y: Math.round(pt.y) };
    }
  }
  svg.remove();
  return (TOCKE = tocke);
}

function kartaHTML() {
  const t = tockeNaKarti();
  const z = napredak.zadnje();
  const staza = DIONICE.map(d => `<path d="${d.d}" class="staza"/>`).join('');
  const postaje = PRICE.map(p => {
    const { x, y } = t[p.id], ovdje = z?.id === p.id;
    return `<a href="#/prica/${p.id}" class="postaja${ovdje ? ' ovdje' : ''}" aria-label="${esc(`${UI.prica} ${p.id}: ${naslovPrice(p)}`)}">
      <g transform="translate(${x} ${y})">
        ${ovdje ? '<circle r="50" class="aura"/>' : ''}
        <circle r="${ovdje ? 34 : 24}" fill="${bojaPrice(p)}" class="mjehur"/>
        <text y="${ovdje ? 11 : 8}" text-anchor="middle" font-size="${ovdje ? 30 : 21}">${p.emoji}</text>
        ${ovdje ? `<g transform="translate(0 -84)"><rect x="-90" y="-28" width="180" height="50" rx="25" class="oznaka-ovdje"/><text y="7" text-anchor="middle" class="tekst-ovdje">${UI.ovdjeSi}</text></g>` : ''}
      </g></a>`;
  }).join('');
  const mjesta = MJESTA.map(m => `<text x="${m.x}" y="${m.y - 46}" class="mjesto" text-anchor="middle">${T?.mjesta?.[m.naziv] ?? m.naziv}</text>`).join('');
  return `
    <div class="karta-okvir" data-mjerilo="1">
      <div class="karta-skrol"><div class="karta-plat">
        <svg viewBox="150 40 1330 880" class="karta" role="img" aria-label="${esc(UI.karta)}">
          <defs>
            <pattern id="valovi" width="80" height="30" patternUnits="userSpaceOnUse">
              <path d="M0 15 Q20 5 40 15 Q60 25 80 15" class="k-val" stroke-width="3" fill="none"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="1600" height="1000" class="k-kopno"/>
          <path d="M0 0 L990 0 Q950 280 890 470 Q620 545 0 525Z" class="k-more"/>
          <path d="M0 0 L990 0 Q950 280 890 470 Q620 545 0 525Z" fill="url(#valovi)" opacity=".6"/>
          <text x="420" y="260" class="more">${UI.more}</text>
          <path d="M1420 300 Q1440 500 1400 700" class="k-rijeka" stroke-width="10" fill="none"/>
          <ellipse cx="1430" cy="270" rx="30" ry="45" class="k-more"/>
          <g opacity=".45" class="k-brda">
            <path d="M1300 300 l40 -60 l40 60z"/><path d="M1340 330 l30 -46 l30 46z"/>
            <path d="M190 790 l36 -54 l36 54z"/><path d="M1000 820 l40 -60 l40 60z"/>
          </g>
          <g class="anim-plovi">${na(700, 380, .9, `<path d="M-50 0 L50 0 L36 22 L-36 22Z" fill="#a8763f"/><path d="M0 -70 L0 0 M0 -66 L36 -10 L0 -10Z" stroke="#6b4423" stroke-width="4" fill="#fff"/>`)}</g>
          ${staza}${mjesta}${postaje}
        </svg>
      </div></div>
      <span class="karta-savjet">${UI.rasiriPrste}</span>
      <div class="karta-zum">
        <button type="button" data-zum="1" aria-label="${esc(UI.uvecaj)}">+</button>
        <button type="button" data-zum="-1" aria-label="${esc(UI.umanji)}">−</button>
      </div>
    </div>`;
}

// Uvećanje karte: gumbi + / − i dva prsta
function zumKarte() {
  const okvirK = $('.karta-okvir');
  if (!okvirK) return;
  const ok = $('.karta-skrol', okvirK), plat = $('.karta-plat', ok);
  let m = 1;
  const postavi = (nova, cx = .5, cy = .5) => {
    const st = { x: ok.scrollLeft + ok.clientWidth * cx, y: ok.scrollTop + ok.clientHeight * cy };
    const omjer = Math.min(4, Math.max(1, nova)) / m;
    m = Math.min(4, Math.max(1, nova));
    if (m > 1.01) ok.style.height = `${ok.clientHeight}px`; else ok.style.height = '';
    plat.style.width = `${m * 100}%`;
    okvirK.dataset.mjerilo = m > 1.01 ? 'vise' : '1';
    ok.scrollLeft = st.x * omjer - ok.clientWidth * cx;
    ok.scrollTop = st.y * omjer - ok.clientHeight * cy;
  };
  okvirK.querySelectorAll('[data-zum]').forEach(b => b.onclick = () => postavi(m * (b.dataset.zum > 0 ? 1.5 : 1 / 1.5)));
  let d0 = 0, m0 = 1;
  const udaljenost = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  ok.addEventListener('touchstart', e => { if (e.touches.length === 2) { d0 = udaljenost(e.touches); m0 = m; } }, { passive: true });
  ok.addEventListener('touchmove', e => {
    if (e.touches.length !== 2 || !d0) return;
    e.preventDefault();
    const r = ok.getBoundingClientRect();
    const cx = ((e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left) / r.width;
    const cy = ((e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top) / r.height;
    postavi(m0 * udaljenost(e.touches) / d0, cx, cy);
  }, { passive: false });
  ok.addEventListener('touchend', e => { if (e.touches.length < 2) d0 = 0; });
  ok.addEventListener('wheel', e => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const r = ok.getBoundingClientRect();
    postavi(m * (e.deltaY < 0 ? 1.15 : 1 / 1.15), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  }, { passive: false });
}

// ---------- Kartica „Nastavi“ ----------
function nastavak() {
  let z = napredak.zadnje();
  const p = PRICE.find(x => x.id === (z?.id ?? 1));
  // druga verzija ima drugačiji broj slika – tada nastavi od početka te priče
  if (z && z.v && z.v !== verzija()) z = { ...z, i: 0, n: 0 };
  const i = z?.n ? Math.min(z.i, z.n - 1) : 0, n = z?.n || 0;
  return { z, p, i, n, href: `#/prica/${p.id}${n ? `/${i + 1}` : ''}`, posto: n ? Math.round((i + 1) / n * 100) : 0 };
}

function karticaNastavi() {
  const { z, p, i, n, href, posto } = nastavak();
  return `
    <a href="${href}" class="nastavi">
      <img src="${slicica(p.id)}" alt="" loading="lazy">
      <span class="nastavi-tijelo">
        <span class="oznaka-plava">${z ? UI.nastaviGdjeSiStao : UI.pocniCitati}</span>
        <span class="nastavi-naslov">${p.id} · ${naslovPrice(p)}</span>
        ${n ? `<span class="napredak"><span class="traka-n"><i style="width:${posto}%"></i></span><small>${i + 1} / ${n}</small></span>` : ''}
      </span>
      <span class="gumb-play" aria-hidden="true">${PLAY}</span>
    </a>`;
}

function znacka(p, procitane, z) {
  if (z?.id === p.id) return `<span class="znacka sada">${UI.citasSada}</span>`;
  if (procitane.has(p.id)) return `<span class="znacka gotovo">${UI.procitano}</span>`;
  return `<span class="znacka">${UI.pogl} ${p.poglavlja}</span>`;
}

// ---------- Početna ----------
function prikaziPocetnu() {
  document.title = UI.naslovStranice;
  // izbornik je isti za sve verzije; mijenja se samo sadržaj početne
  (verzija() === 'stariji' ? pocetnaStariji : pocetnaMladi)();
}

// Početna za Kratko i Manja djeca: karta, „Nastavi“ i sve priče kao oblačići
function pocetnaMladi() {
  const procitane = napredak.procitane(), z = napredak.zadnje();
  const redovi = DIJELOVI.map(d => `
    <section class="dio-redovi">
      <h2><i style="background:${d.boja}"></i>${d.id} · ${naslovDijela(d)}</h2>
      ${PRICE.filter(p => p.dio === d.id).map(p => `
        <a href="#/prica/${p.id}" class="red-price${z?.id === p.id ? ' sada' : ''}">
          <span class="mjehur-emoji" style="background:${d.boja}">${p.emoji}</span>
          <span class="red-tijelo"><b>${p.id} · ${naslovPrice(p)}</b>${znacka(p, procitane, z)}</span>
          ${ik(IK.dalje, 20)}
        </a>`).join('')}
    </section>`).join('');
  const mjehurici = DIJELOVI.map(d => `
    <div class="dio-mjehurici">
      <h3><i style="background:${d.boja}"></i>${d.id} · ${naslovDijela(d)}</h3>
      <div>${PRICE.filter(p => p.dio === d.id).map(p => `<a href="#/prica/${p.id}" class="mjehur-mali${z?.id === p.id ? ' sada' : ''}${procitane.has(p.id) ? ' gotovo' : ''}" style="background:${d.boja}" title="${esc(`${p.id} · ${naslovPrice(p)}`)}" aria-label="${esc(`${UI.prica} ${p.id}: ${naslovPrice(p)}`)}">${p.emoji}</a>`).join('')}</div>
    </div>`).join('');

  okvir('pocetna', `
    <header class="glava glava-stariji">
      <a href="#/dobrodoslica" class="glava-poveznica">
        <small>${UI.slikovnica}</small>
        <h1>${UI.naslov}</h1>
      </a>
    </header>
    <div class="mladi-raspored">
      <div class="mladi-karta">${kartaHTML()}<p class="savjet">${UI.savjetKarta}</p></div>
      <div class="mladi-strana">
        ${karticaNastavi()}
        <p class="pomakni">${ik(IK.dolje, 16)} ${UI.pomakniDolje}</p>
        <div class="popis-redovi">${redovi}</div>
        <section class="ploca-mjehurici"><h2>${UI.svePrice}</h2>${mjehurici}</section>
      </div>
    </div>`);
  zumKarte();
}

function pocetnaStariji() {
  const procitane = napredak.procitane();
  const { z, p, i, n, href, posto } = nastavak();
  const junak = `
    <a href="${href}" class="junak">
      <img src="${slicica(p.id)}" alt="">
      <span class="junak-tijelo">
        <span class="oznaka-plava">${z ? UI.nastaviCitati : UI.pocniCitati} · ${UI.prica} ${p.id} · ${UI.pogl} ${p.poglavlja}</span>
        <span class="junak-naslov">${naslovPrice(p)}</span>
        ${n ? `<span class="junak-opis">${zamijeni(UI.staoSiKod, { i: i + 1, n })}</span>` : z ? '' : `<span class="junak-opis">${UI.prvaPrica}</span>`}
        <span class="junak-dno">
          ${n ? `<span class="traka-n"><i style="width:${posto}%"></i></span>` : '<span></span>'}
          <span class="gumb-glavni malo">${z ? UI.nastavi : UI.pocniCitati} ${PLAY}</span>
        </span>
      </span>
    </a>`;
  const dijelovi = DIJELOVI.map(d => {
    const pp = PRICE.filter(x => x.dio === d.id);
    return `
      <section class="dio-kartice">
        <div class="dio-glava">
          <h2><i style="background:${d.boja}"></i>${d.id} · ${naslovDijela(d)}</h2>
          <span>${UI.price} ${pp[0].id}–${pp.at(-1).id}</span>
        </div>
        <div class="vrpca">
          ${pp.map(x => `
            <a href="#/prica/${x.id}" class="kartica-slika">
              <span class="kartica-okvir" style="background:${d.boja}">
                <img src="${slicica(x.id)}" alt="" loading="lazy">
                ${procitane.has(x.id) ? `<span class="znacka-gotovo">${UI.procitano}</span>` : ''}
              </span>
              <small>${UI.prica} ${x.id} · ${UI.pogl} ${x.poglavlja}</small>
              <b>${naslovPrice(x)}</b>
            </a>`).join('')}
        </div>
      </section>`;
  }).join('');
  okvir('pocetna', `
    <header class="glava glava-stariji">
      <a href="#/dobrodoslica" class="glava-poveznica">
        <small>${UI.slikovnica}</small>
        <h1>${UI.naslov}</h1>
      </a>
    </header>
    ${junak}
    ${dijelovi}`);
}

function prikaziKartuStariji() {
  if (verzija() !== 'stariji') { location.replace('#/'); return; }
  document.title = `${UI.kartaNav} – ${UI.naslov}`;
  okvir('karta', `
    <header class="glava"><h1>${UI.kartaNav}</h1><p>${UI.podnaslov}</p></header>
    <div class="karta-velika">${kartaHTML()}<p class="savjet">${UI.savjetKarta}</p></div>`);
  zumKarte();
}

// ---------- Postavke ----------
function segment(ime, opcije, aktivna, puno = false) {
  return `<div class="segment${puno ? ' puno' : ''}" role="group" aria-label="${esc(ime)}">
    ${opcije.map(([v, t, extra = '']) => `<button type="button" data-v="${v}" aria-pressed="${v === aktivna}" ${extra}>${t}</button>`).join('')}
  </div>`;
}

function prikaziPostavke() {
  document.title = `${UI.postavke} – ${UI.naslov}`;
  const instalirana = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  okvir('postavke', `
    <header class="glava"><h1>${UI.postavke}</h1></header>
    <div class="postavke">
      <section class="ploca">
        <div class="red-postavke stup">
          <span class="red-ime">${UI.verzijaPrica}</span>
          ${segment(UI.verzijaPrica, [['kratko', UI.kratkoK], ['mladi', UI.mladiK], ['stariji', UI.starijiK]], verzija(), true).replace('class="segment', 'id="sVerzija" class="segment')}
          <small>${UI.verzijaOpis}</small>
        </div>
        <div class="red-postavke">
          <span class="red-ime">${UI.jezik}</span>
          ${segment(UI.jezik, JEZICI.map(j => [j.kod, j.kod.toUpperCase(), `lang="${j.kod}" title="${j.ime}"`]), jezik()).replace('class="segment', 'id="sJezik" class="segment')}
        </div>
        <div class="red-postavke stup-mob">
          <span class="red-ime">${UI.izgled}<small>${UI.temaOpis}</small></span>
          ${segment(UI.izgled, [['auto', UI.temaAuto], ['svijetlo', UI.temaSvijetlo], ['tamno', UI.temaTamno]], tema()).replace('class="segment', 'id="sTema" class="segment')}
        </div>
        <div class="red-postavke">
          <span class="red-ime">${UI.citajAuto}</span>
          <button type="button" role="switch" id="sCitaj" aria-checked="${glas.ukljucen}" aria-label="${esc(UI.citajAuto)}" class="prekidac"${glas.dostupan() ? '' : ' disabled'}><i></i></button>
        </div>
        <div class="red-postavke">
          <span class="red-ime">${UI.velicinaSlova}</span>
          <span class="slova">
            <button type="button" data-slova="-1" aria-label="${esc(UI.manjaSlova)}">A</button>
            <button type="button" data-slova="1" aria-label="${esc(UI.vecaSlova)}" class="vece">A</button>
          </span>
        </div>
      </section>

      <section class="ploca offline">
        <span class="red-ime">${UI.offNaslov}</span>
        <p class="opis" id="offOpis">${UI.offOpis}</p>
        <div class="traka-n veca" id="offTraka" hidden><i></i></div>
        <button type="button" class="gumb-glavni malo" id="offGumb">${UI.offGumb}</button>
      </section>

      <section class="ploca blaga">
        <span class="red-ime">${UI.dodajNaslov}</span>
        ${instalirana ? `<p>${UI.instalirano}</p>` : `
          ${instalacija ? `<button type="button" class="gumb-glavni malo" id="instaliraj">${UI.instaliraj}</button>` : ''}
          <p>${UI.dodajIphone}<br>${UI.dodajAndroid}</p>
          <p class="opis">${UI.dodajOpis}</p>`}
        <a href="#/upute" class="gumb-sporedni malo">${UI.uputeGumb} ${ik(IK.dalje, 18)}</a>
      </section>

      <button type="button" class="gumb-tekst" id="zaOdrasle">ℹ️ ${UI.oAplikaciji}</button>
    </div>
    <dialog id="infoDijalog">
      ${UI.info}
      <form method="dialog"><button class="gumb">${UI.uRedu}</button></form>
    </dialog>`);

  $('#sVerzija').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { ls.set('verzija', b.dataset.v); prikaziPostavke(); } };
  $('#sJezik').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { ls.set('jezik', b.dataset.v); glas.nadji(); usmjeri(); } };
  $('#sTema').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { ls.set('tema', b.dataset.v); primijeniIzgled(); prikaziPostavke(); } };
  $('#sCitaj').onclick = () => { glas.postavi(!glas.ukljucen); $('#sCitaj').setAttribute('aria-checked', glas.ukljucen); };
  app.querySelectorAll('[data-slova]').forEach(b => b.onclick = () => {
    const k = Math.max(0, Math.min(SLOVA.length - 1, SLOVA.indexOf(slova()) + +b.dataset.slova));
    ls.set('slova', SLOVA[k]); primijeniIzgled();
  });
  $('#zaOdrasle').onclick = () => $('#infoDijalog').showModal();
  const ins = $('#instaliraj');
  if (ins) ins.onclick = async () => { instalacija.prompt(); await instalacija.userChoice; instalacija = null; prikaziPostavke(); };
  provjeriOffline();
  $('#offGumb').onclick = spremiOffline;
}

// ---------- Upute za instalaciju ----------
function vrstaUredaja() {
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if (/SamsungBrowser/.test(ua)) return 'samsung';
  if (/Android/.test(ua)) return 'android';
  return 'racunalo';
}

// videi s uputama: video/upute-iphone.mp4 (hrvatski), upute-iphone-en.mp4, upute-iphone-de.mp4 …
const VIDEO_UPUTE = { ios: 'upute-iphone', android: 'upute-android', samsung: 'upute-samsung' };

function prikaziUpute() {
  const U = UI.upute;
  document.title = `${U.naslov} – ${UI.naslov}`;
  const instalirana = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const moj = vrstaUredaja();
  const adresa = new URL('./', location.href).href.replace(/#.*$/, '');
  const znak = {
    dijeli: `<span class="znak-ui" aria-hidden="true">${ik('<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v8h14v-8"/>', 16)}</span>`,
    racunalo: `<span class="znak-ui" aria-hidden="true">${ik('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 7v6M9 10l3 3 3-3M8 20h8"/>', 16)}</span>`,
  };
  const koraci = k => `<ol class="koraci">${k.map(t => `<li>${t.replace(/\{(\w+)\}/g, (_, n) => znak[n] ?? '')}</li>`).join('')}</ol>`;
  const redoslijed = [moj, ...['ios', 'android', 'samsung', 'racunalo'].filter(v => v !== moj)];
  const instalacije = instalirana ? '' : redoslijed.map(v => `
      <details class="ploca uputa"${v === moj ? ' open' : ''}>
        <summary>${U[v].naslov}${v === moj ? ` <span class="oznaka">${U.tvoj}</span>` : ''}</summary>
        ${koraci(U[v].koraci)}
        ${VIDEO_UPUTE[v] ? `<video class="uputa-video" src="video/${VIDEO_UPUTE[v]}${jezik() === 'hr' ? '' : '-' + jezik()}.mp4" controls playsinline muted preload="metadata"></video>` : ''}
      </details>`).join('');

  okvir('postavke', `
    <header class="glava">
      <a href="#/postavke" class="natrag-poveznica">${ik(IK.natrag, 18)} ${UI.postavke}</a>
      <h1>${U.naslov}</h1>
    </header>
    <div class="postavke upute">
      <p class="uvod">${U.uvod}</p>
      ${instalirana ? `<p class="ploca blaga">${U.vecInstalirano}</p>` : `
      <section class="ploca blaga adresa">
        <span class="red-ime">${U.adresa}</span>
        <code>${esc(adresa)}</code>
        <div class="gumbi-red">
          ${instalacija ? `<button type="button" class="gumb-glavni malo" id="instaliraj">${UI.instaliraj}</button>` : ''}
          <button type="button" class="gumb-sporedni malo" id="kopiraj">${U.kopiraj}</button>
        </div>
      </section>`}
      ${instalacije}
      <details class="ploca uputa" open>
        <summary>${U.offline.naslov}</summary>
        ${koraci(U.offline.koraci)}
      </details>
      <details class="ploca uputa">
        <summary>${U.problemi.naslov}</summary>
        <ul class="koraci">${U.problemi.koraci.map(t => `<li>${t}</li>`).join('')}</ul>
      </details>
    </div>`);
  window.scrollTo(0, 0);

  const kop = $('#kopiraj');
  if (kop) kop.onclick = async () => {
    try { await navigator.clipboard.writeText(adresa); kop.textContent = U.kopirano; }
    catch { getSelection().selectAllChildren(app.querySelector('.adresa code')); }
  };
  const ins = $('#instaliraj');
  if (ins) ins.onclick = async () => { instalacija.prompt(); await instalacija.userChoice; instalacija = null; prikaziUpute(); };
}

// ---------- Čitanje bez interneta ----------
const SPREMISTE = 'isusovo-slike-v1';
let spremanje = null; // { a, b } dok traje

async function provjeriOffline() {
  const opis = $('#offOpis'), gumb = $('#offGumb');
  if (!opis) return;
  if (!('caches' in window) || !('serviceWorker' in navigator)) { opis.textContent = UI.offNema; gumb.hidden = true; return; }
  if (spremanje) return prikaziSpremanje();
  if (ls.get('offline') === '1') {
    const slike = await sveSlike(), c = await caches.open(SPREMISTE);
    const imaju = (await c.keys()).length;
    if (imaju >= slike.length) { opis.textContent = UI.offGotovo; gumb.hidden = true; }
  }
}

function prikaziSpremanje() {
  const opis = $('#offOpis'), traka = $('#offTraka'), gumb = $('#offGumb');
  if (!opis || !spremanje) return;
  opis.textContent = zamijeni(UI.offSpremam, spremanje);
  traka.hidden = false;
  traka.firstElementChild.style.width = `${Math.round(spremanje.a / spremanje.b * 100)}%`;
  gumb.hidden = true;
}

async function spremiOffline() {
  if (spremanje) return;
  const slike = await sveSlike();
  spremanje = { a: 0, b: slike.length };
  prikaziSpremanje();
  let greske = 0;
  try {
    const c = await caches.open(SPREMISTE);
    const vec = new Set((await c.keys()).map(r => new URL(r.url).pathname));
    const red = [...slike];
    const radnik = async () => {
      while (red.length) {
        const url = red.shift();
        const puni = new URL(url, location.href);
        if (!vec.has(puni.pathname)) {
          try { const r = await fetch(puni); if (r.ok) await c.put(puni, r); else greske++; } catch { greske++; }
        }
        spremanje.a++;
        prikaziSpremanje();
      }
    };
    await Promise.all(Array.from({ length: 6 }, radnik));
    // aplikacija (kod i prijevodi) – service worker ih sprema sam, ali za svaki slučaj
    navigator.serviceWorker?.controller?.postMessage('spremi-sve');
  } catch { greske++; }
  spremanje = null;
  if (!greske) ls.set('offline', '1');
  const opis = $('#offOpis');
  if (opis) {
    opis.textContent = greske ? UI.offGreska : UI.offGotovo;
    $('#offTraka').hidden = true;
    $('#offGumb').hidden = !greske;
  }
}

// ---------- Priča ----------
async function prikaziPricu(id, pocetak = 0) {
  const info = PRICE.find(p => p.id === id);
  if (!info || !UCITAJ[id]) { location.hash = '#/'; return; }
  const prica = (await UCITAJ[id]()).default;
  document.title = `${prica.naslov} – ${UI.naslov}`;

  let i = 0;
  let auto = false;
  let autoTimer = null;
  const ukupno = prica.scene.length + (prica.kviz?.length ? 1 : 0);

  app.innerHTML = `
    <div class="player${prica.prosireno ? ' dugi' : ''}" id="player">
      <div class="traka">
        <a href="#/" class="gumb-ikona" title="${esc(UI.natrag)}" aria-label="${esc(UI.natrag)}">${ik(IK.natrag)}</a>
        <div class="naslov-price"><span>${info.emoji}</span> ${prica.naslov}
          <span class="napredak-price" aria-hidden="true"><i id="napredakPrice"></i></span>
        </div>
        <button class="gumb-ikona ${glas.ukljucen ? 'aktivan' : ''}" id="gCitaj" title="${esc(UI.citajNaglas)}" aria-label="${esc(UI.citajNaglas)}" aria-pressed="${glas.ukljucen}">🔊</button>
        <button class="gumb-ikona" id="gAuto" title="${esc(UI.samoPrikazuj)}" aria-label="${esc(UI.samoPrikazuj)}">▶</button>
        <button class="gumb-ikona" id="gPuni" title="${esc(UI.cijeliZaslon)}" aria-label="${esc(UI.cijeliZaslon)}">⛶</button>
      </div>
      <div class="pozornica" id="pozornica"></div>
      <div class="titl" id="titl" aria-live="polite"></div>
      <div class="kontrole">
        <button class="strelica" id="gNazad" aria-label="${esc(UI.prethodna)}">‹</button>
        <div class="tockice" id="tockice">${Array.from({ length: ukupno }, (_, k) => `<button data-k="${k}" aria-label="${UI.slika} ${k + 1}"></button>`).join('')}</div>
        <button class="strelica" id="gNaprijed" aria-label="${esc(UI.sljedeca)}">›</button>
      </div>
    </div>`;

  const poz = $('#pozornica'), titl = $('#titl');

  function prikazi(k) {
    clearTimeout(autoTimer);
    glas.stani();
    i = Math.max(0, Math.min(ukupno - 1, k));
    app.querySelectorAll('#tockice button').forEach((b, n) => b.classList.toggle('aktivna', n === i));
    $('#gNazad').disabled = i === 0;
    $('#gNaprijed').disabled = i === ukupno - 1;
    $('#napredakPrice').style.width = `${Math.round((i + 1) / ukupno * 100)}%`;

    if (i >= prica.scene.length - 1) napredak.oznaci(id);
    if (i === prica.scene.length) { napredak.spremi(id, prica.scene.length - 1, prica.scene.length); return prikaziKviz(); }
    napredak.spremi(id, i, prica.scene.length);
    $('#player').classList.remove('kviz-aktivan');

    const s = prica.scene[i];
    const crtez = s.crtez
      ? `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" class="crtez"><g class="kamera">${s.crtez()}</g></svg>`
      : `<div class="zamjena"><span>${info.emoji}</span><b>${s.naslov}</b><small>${UI.slikaUskoro}</small></div>${efektiSloj(s.efekti)}`;
    poz.innerHTML = `<div class="scena ulaz"><div class="okvir">${s.slika
      ? `<img class="slika kamera" src="${s.slika}" alt="${esc(s.naslov)}">${efektiSloj(s.efekti)}`
      : crtez}</div></div>`;
    // Ako slika ne postoji (ili nije spremljena za offline), prikaži crtež ili zamjenu
    const img = poz.querySelector('img.slika');
    if (img) img.onerror = () => { poz.querySelector('.okvir').innerHTML = crtez; };
    titl.innerHTML = `<h2>${s.naslov}</h2><p>${s.tekst}</p><span class="pogl">${UI.slika} ${i + 1} ${UI.od} ${prica.scene.length} · ${UI.pogl} ${prica.poglavlja}</span>`;
    titl.scrollTop = 0;
    titl.classList.remove('ulaz'); void titl.offsetWidth; titl.classList.add('ulaz');
    // učitaj unaprijed sljedeću sliku
    const sl = prica.scene[i + 1]?.slika;
    if (sl) new Image().src = sl;

    if (glas.ukljucen || auto) {
      glas.citaj(`${s.naslov}. ${s.tekst}`, () => { if (auto) autoTimer = setTimeout(() => prikazi(i + 1), 1800); });
      if (!glas.dostupan() && auto) autoTimer = setTimeout(() => prikazi(i + 1), 9000);
    }
  }

  function prikaziKviz() {
    stopAuto();
    $('#player').classList.add('kviz-aktivan');
    let q = 0, bodovi = 0;
    titl.innerHTML = '';
    const pitaj = () => {
      if (q >= prica.kviz.length) {
        poz.innerHTML = `<div class="kviz kraj ulaz"><div class="zvjezdice">${'⭐'.repeat(bodovi)}${'☆'.repeat(prica.kviz.length - bodovi)}</div>
          <h2>${UI.bravo}</h2><p>${UI.tocnihOdgovora}: ${bodovi} ${UI.od} ${prica.kviz.length}</p>
          <div class="red"><button class="gumb" id="opet">${UI.ispocetka}</button>${id < PRICE.length ? `<a class="gumb" href="#/prica/${id + 1}">${naslovPrice(PRICE[id])} ›</a>` : ''}<a class="gumb sporedni" href="#/">${UI.natrag}</a></div></div>`;
        $('#opet').onclick = () => prikazi(0);
        if (glas.ukljucen) glas.citaj(`${UI.bravo} ${UI.tocnihOdgovora}: ${bodovi} ${UI.od} ${prica.kviz.length}.`);
        return;
      }
      const izvorno = prica.kviz[q];
      let pokusaj = 0;
      // promiješaj odgovore da točan nije uvijek na istom mjestu
      const red = izvorno.odgovori.map((_, n) => n).sort(() => Math.random() - .5);
      const p = { pitanje: izvorno.pitanje, odgovori: red.map(n => izvorno.odgovori[n]), tocan: red.indexOf(izvorno.tocan) };
      poz.innerHTML = `<div class="kviz ulaz"><span class="oznaka">${UI.pitanje} ${q + 1} ${UI.od} ${prica.kviz.length}</span><h2>${p.pitanje}</h2>
        <div class="odgovori">${p.odgovori.map((o, n) => `<button class="odgovor" data-n="${n}">${o}</button>`).join('')}</div></div>`;
      if (glas.ukljucen) glas.citaj(`${p.pitanje} ${p.odgovori.join('? ')}?`);
      poz.querySelectorAll('.odgovor').forEach(b => b.onclick = () => {
        if (b.disabled) return;
        const n = +b.dataset.n;
        if (n === p.tocan) {
          b.classList.add('tocno');
          if (pokusaj === 0) bodovi++;
          poz.querySelectorAll('.odgovor').forEach(x => x.disabled = true);
          konfeti(poz);
          if (glas.ukljucen) glas.citaj(UI.tocno);
          setTimeout(() => { if (poz.isConnected) { q++; pitaj(); } }, 1300);
        } else {
          pokusaj++;
          b.classList.add('krivo');
          b.disabled = true;
          if (glas.ukljucen) glas.citaj(UI.pokusajPonovno);
        }
      });
    };
    pitaj();
  }

  $('#gNazad').onclick = () => { stopAuto(); prikazi(i - 1); };
  $('#gNaprijed').onclick = () => { stopAuto(); prikazi(i + 1); };
  $('#tockice').onclick = e => { const k = e.target.dataset?.k; if (k != null) { stopAuto(); prikazi(+k); } };
  $('#gCitaj').onclick = () => {
    glas.postavi(!glas.ukljucen);
    $('#gCitaj').classList.toggle('aktivan', glas.ukljucen);
    $('#gCitaj').setAttribute('aria-pressed', glas.ukljucen);
    if (glas.ukljucen && i < prica.scene.length) glas.citaj(`${prica.scene[i].naslov}. ${prica.scene[i].tekst}`); else glas.stani();
  };
  $('#gAuto').onclick = () => {
    if (auto) return stopAuto();
    auto = true; $('#gAuto').classList.add('aktivan'); $('#gAuto').textContent = '⏸';
    prikazi(i >= prica.scene.length ? 0 : i);
  };
  function stopAuto() { auto = false; clearTimeout(autoTimer); const b = $('#gAuto'); if (b) { b.classList.remove('aktivan'); b.textContent = '▶'; } }
  $('#gPuni').onclick = () => document.fullscreenElement ? document.exitFullscreen() : $('#player').requestFullscreen?.().catch(() => {});
  if (!document.fullscreenEnabled) $('#gPuni').hidden = true;

  document.onkeydown = e => {
    if (!$('#player')) return;
    if (e.target.closest?.('button') && e.key === ' ') return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); stopAuto(); prikazi(i + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { stopAuto(); prikazi(i - 1); }
    if (e.key === 'f' || e.key === 'F') $('#gPuni').click();
    if (e.key === 'Escape' && !document.fullscreenElement) location.hash = '#/';
  };
  let x0 = null;
  poz.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  poz.addEventListener('touchend', e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50 && i < prica.scene.length) { stopAuto(); prikazi(i + (dx < 0 ? 1 : -1)); }
  });

  prikazi(Math.min(pocetak, prica.scene.length - 1));
}

// Animirani efekti koji idu preko gotovih ilustracija (kad scena ima `slika`)
function efektiSloj(efekti = []) {
  const e = new Set(efekti);
  let s = '';
  if (e.has('zvijezde')) s += zvijezde(70, { visina: 400, pocetak: 4 });
  if (e.has('zrake')) s += `<g opacity=".3">${zrake(800, 450, '#fff6c0')}</g>`;
  if (e.has('andjeli')) s += Array.from({ length: 24 }, (_, k) => `<circle cx="${(k * 137) % 1600}" cy="${80 + (k * 89) % 420}" r="${3 + (k % 4)}" fill="#fff6c8" class="anim-iskra" style="animation-delay:-${(k * .41).toFixed(2)}s"/>`).join('');
  if (e.has('dah')) s += dah(700, 640) + dah(880, 640).replace('anim-dah', 'anim-dah anim-dah-2');
  if (e.has('oblak')) s += `<g class="anim-oblak-pulsira" opacity=".5">${oblak(1050, 560, 2.6, '', '#fff')}</g>`;
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" class="efekti">${s}</svg>`;
}

function konfeti(el) {
  const boje = ['#f6c453', '#7aa7d9', '#d9728a', '#6fb59a', '#a98ad9'];
  for (let k = 0; k < 28; k++) {
    const c = document.createElement('i');
    c.className = 'konfet';
    c.style.cssText = `left:${50 + (Math.random() - .5) * 40}%;background:${boje[k % 5]};--dx:${(Math.random() - .5) * 600}px;--dy:${-200 - Math.random() * 300}px;--r:${Math.random() * 720}deg`;
    el.appendChild(c);
    setTimeout(() => c.remove(), 1400);
  }
}

// ---------- Instalacija i offline ----------
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  instalacija = e;
  if (location.hash === '#/postavke') prikaziPostavke();
  if (location.hash === '#/upute') prikaziUpute();
});
window.addEventListener('appinstalled', () => { instalacija = null; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

window.addEventListener('hashchange', usmjeri);
usmjeri();
