import { PRICE, DIJELOVI, UCITAJ, MJESTA, verzija } from './price/popis.js';
import { JEZICI, jezik, prijevod, UI_HR } from './jezik.js';

// Tekstovi sučelja za trenutni jezik (puni se u usmjeri())
let UI = UI_HR, T = null;
const naslovPrice = p => T?.price?.[p.id] ?? p.naslov;

document.addEventListener('click', e => {
  const b = e.target.closest('[data-verzija]');
  if (b) {
    localStorage.setItem('verzija', b.dataset.verzija);
    document.querySelectorAll('[data-verzija]').forEach(x => x.classList.toggle('aktivan', x === b));
  }
  const j = e.target.closest('[data-jezik]');
  if (j) { localStorage.setItem('jezik', j.dataset.jezik); glas.nadji(); usmjeri(); }
});
import { zvijezde, zrake, na, oblak, dah } from './art/likovi.js';

const app = document.getElementById('app');
const $ = (s, el = document) => el.querySelector(s);

// ---------- Glas (čitanje naglas) ----------
const glas = {
  ukljucen: localStorage.getItem('citaj') === '1',
  voice: null,
  init() {
    if (!('speechSynthesis' in window)) return;
    this.nadji();
    speechSynthesis.onvoiceschanged = () => this.nadji();
  },
  jezik() { return JEZICI.find(x => x.kod === jezik()).glas; },
  nadji() {
    if (!('speechSynthesis' in window)) return;
    const v = speechSynthesis.getVoices(), j = jezik();
    this.voice = v.find(x => x.lang?.toLowerCase().startsWith(j)) || (j === 'hr' ? v.find(x => /sr|bs/i.test(x.lang)) : null) || null;
  },
  dostupan() { return 'speechSynthesis' in window; },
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

// ---------- Usmjeravanje ----------

async function usmjeri() {
  glas.stani();
  T = await prijevod();
  UI = { ...UI_HR, ...T?.ui };
  document.documentElement.lang = jezik();
  const m = location.hash.match(/^#\/prica\/(\d+)/);
  if (m) prikaziPricu(+m[1]);
  else prikaziKartu();
}

// ---------- Karta ----------
const DIONICE = [
  { d: 'M1250 210 Q1360 390 1185 560', od: 1, do: 3 },
  { d: 'M1120 645 Q930 860 600 650', od: 4, do: 7 },
  { d: 'M500 640 Q300 580 250 710 Q230 860 480 850 Q690 860 740 780', od: 8, do: 30 },
  { d: 'M840 640 Q960 420 1190 250', od: 31, do: 33 },
];

function tockeNaKarti() {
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
      tocke[dio.od + i] = { x: pt.x, y: pt.y };
    }
  }
  svg.remove();
  return tocke;
}

function prikaziKartu() {
  document.title = UI.naslovStranice;
  const t = tockeNaKarti();
  const boja = id => DIJELOVI.find(d => d.id === PRICE[id - 1].dio).boja;
  const staza = DIONICE.map(d => `<path d="${d.d}" class="staza"/>`).join('');
  const postaje = PRICE.map(p => `
    <a href="#/prica/${p.id}" class="postaja ${p.gotova ? 'gotova' : 'uskoro'}" aria-label="${UI.prica} ${p.id}: ${naslovPrice(p)}">
      <g transform="translate(${t[p.id].x.toFixed(0)} ${t[p.id].y.toFixed(0)})">
        ${p.gotova ? `<circle r="42" class="aura"/>` : ''}
        <circle r="${p.gotova ? 30 : 21}" fill="${boja(p.id)}" stroke="#fff" stroke-width="4"/>
        <text y="${p.gotova ? 10 : 7}" text-anchor="middle" font-size="${p.gotova ? 28 : 18}">${p.gotova ? p.emoji : p.id}</text>
      </g>
    </a>`).join('');
  const mjesta = MJESTA.map(m => `<text x="${m.x}" y="${m.y - 46}" class="mjesto" text-anchor="middle">${T?.mjesta?.[m.naziv] ?? m.naziv}</text>`).join('');

  const kartice = DIJELOVI.map(d => `
    <section class="dio">
      <h2 style="--boja:${d.boja}">${d.id}. ${T?.dijelovi?.[d.id] ?? d.naslov}</h2>
      <div class="kartice">
        ${PRICE.filter(p => p.dio === d.id).map(p => `
          <a href="#/prica/${p.id}" class="kartica ${p.gotova ? 'gotova' : 'uskoro'}" style="--boja:${d.boja}">
            <span class="emoji">${p.emoji}</span>
            <span class="br">${p.id}</span>
            <span class="ime">${naslovPrice(p)}</span>
            <span class="pogl">${UI.pogl} ${p.poglavlja}</span>
            ${p.gotova ? '' : `<span class="znak">${UI.uskoro}</span>`}
          </a>`).join('')}
      </div>
    </section>`).join('');

  app.innerHTML = `
    <header class="zaglavlje">
      <div class="verzija jezici" role="group" aria-label="${UI.jezik}">
        ${JEZICI.map(j => `<button type="button" data-jezik="${j.kod}" lang="${j.kod}" class="${jezik() === j.kod ? 'aktivan' : ''}" title="${j.ime}">${j.zastava} ${j.kod.toUpperCase()}</button>`).join('')}
      </div>
      <h1>${UI.naslov}</h1>
      <p>${UI.podnaslov}</p>
      <div class="verzija" role="group" aria-label="${UI.verzijaPrica}">
        ${['kratko', 'mladi', 'stariji'].map(v => `<button type="button" data-verzija="${v}" class="${verzija() === v ? 'aktivan' : ''}">${UI[v]}</button>`).join('')}
      </div>
    </header>
    <div class="karta-okvir">
      <svg viewBox="0 0 1600 900" class="karta" role="img" aria-label="${UI.karta}">
        <defs>
          <pattern id="valovi" width="80" height="30" patternUnits="userSpaceOnUse">
            <path d="M0 15 Q20 5 40 15 Q60 25 80 15" stroke="#9cc9e8" stroke-width="3" fill="none"/>
          </pattern>
        </defs>
        <rect width="1600" height="900" fill="#f3e2b8"/>
        <path d="M0 0 L990 0 Q950 280 890 470 Q620 545 0 525Z" fill="#bfe0f2"/>
        <path d="M0 0 L990 0 Q950 280 890 470 Q620 545 0 525Z" fill="url(#valovi)" opacity=".6"/>
        <text x="420" y="260" class="more">${UI.more}</text>
        <path d="M1420 300 Q1440 500 1400 700" stroke="#9cc9e8" stroke-width="10" fill="none"/>
        <ellipse cx="1430" cy="270" rx="30" ry="45" fill="#bfe0f2"/>
        <g opacity=".45" fill="#c9a86a">
          <path d="M1300 300 l40 -60 l40 60z"/><path d="M1340 330 l30 -46 l30 46z"/>
          <path d="M120 760 l46 -70 l46 70z"/><path d="M190 790 l36 -54 l36 54z"/>
          <path d="M1000 820 l40 -60 l40 60z"/>
        </g>
        <g class="anim-plovi">${na(700, 380, .9, `<path d="M-50 0 L50 0 L36 22 L-36 22Z" fill="#a8763f"/><path d="M0 -70 L0 0 M0 -66 L36 -10 L0 -10Z" stroke="#6b4423" stroke-width="4" fill="#fff"/>`)}</g>
        ${staza}
        ${mjesta}
        ${postaje}
      </svg>
    </div>
    <main class="popis">${kartice}</main>
    <footer class="podnozje">
      <button class="gumb-tekst" id="zaOdrasle">${UI.zaOdrasle}</button>
    </footer>
    <dialog id="infoDijalog">
      ${UI.info}
      <form method="dialog"><button class="gumb">${UI.uRedu}</button></form>
    </dialog>`;
  $('#zaOdrasle').onclick = () => $('#infoDijalog').showModal();
  app.querySelectorAll('.uskoro').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    obavijest(UI.uskoroObavijest);
  }));
}

function obavijest(tekst) {
  const el = document.createElement('div');
  el.className = 'obavijest';
  el.textContent = tekst;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

// ---------- Priča ----------
async function prikaziPricu(id) {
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
        <a href="#/" class="gumb-ikona" title="${UI.natragNaKartu}" aria-label="${UI.natragNaKartu}">🗺️</a>
        <div class="naslov-price"><span>${info.emoji}</span> ${prica.naslov}</div>
        <button class="gumb-ikona ${glas.ukljucen ? 'aktivan' : ''}" id="gCitaj" title="${UI.citajNaglas}" aria-label="${UI.citajNaglas}">🔊</button>
        <button class="gumb-ikona" id="gAuto" title="${UI.samoPrikazuj}" aria-label="${UI.samoPrikazuj}">▶</button>
        <button class="gumb-ikona" id="gPuni" title="${UI.cijeliZaslon}" aria-label="${UI.cijeliZaslon}">⛶</button>
      </div>
      <div class="pozornica" id="pozornica"></div>
      <div class="titl" id="titl"></div>
      <div class="kontrole">
        <button class="strelica" id="gNazad" aria-label="${UI.prethodna}">‹</button>
        <div class="tockice" id="tockice">${Array.from({ length: ukupno }, (_, k) => `<button data-k="${k}" aria-label="${UI.slika} ${k + 1}"></button>`).join('')}</div>
        <button class="strelica" id="gNaprijed" aria-label="${UI.sljedeca}">›</button>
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

    if (i === prica.scene.length) return prikaziKviz();

    const s = prica.scene[i];
    const crtez = s.crtez
      ? `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" class="crtez"><g class="kamera">${s.crtez()}</g></svg>`
      : `<div class="zamjena"><span>${info.emoji}</span><b>${s.naslov}</b><small>${UI.slikaUskoro}</small></div>${efektiSloj(s.efekti)}`;
    poz.innerHTML = `<div class="scena ulaz"><div class="okvir">${s.slika
      ? `<img class="slika kamera" src="${s.slika}" alt="${s.naslov}">${efektiSloj(s.efekti)}`
      : crtez}</div></div>`;
    // Ako slika još ne postoji, prikaži crtež
    const img = poz.querySelector('img.slika');
    if (img) img.onerror = () => { poz.querySelector('.okvir').innerHTML = crtez; };
    titl.innerHTML = `<h2>${s.naslov}</h2><p>${s.tekst}</p><span class="pogl">${UI.slika} ${i + 1} ${UI.od} ${prica.scene.length} · ${UI.pogl} ${prica.poglavlja}</span>`;
    titl.classList.remove('ulaz'); void titl.offsetWidth; titl.classList.add('ulaz');

    if (glas.ukljucen || auto) {
      glas.citaj(`${s.naslov}. ${s.tekst}`, () => { if (auto) autoTimer = setTimeout(() => prikazi(i + 1), 1800); });
      if (!glas.dostupan() && auto) autoTimer = setTimeout(() => prikazi(i + 1), 9000);
    }
  }

  function prikaziKviz() {
    let q = 0, bodovi = 0;
    titl.innerHTML = '';
    const pitaj = () => {
      if (q >= prica.kviz.length) {
        poz.innerHTML = `<div class="kviz kraj ulaz"><div class="zvjezdice">${'⭐'.repeat(bodovi)}${'☆'.repeat(prica.kviz.length - bodovi)}</div>
          <h2>${UI.bravo}</h2><p>${UI.tocnihOdgovora}: ${bodovi} ${UI.od} ${prica.kviz.length}</p>
          <div class="red"><button class="gumb" id="opet">${UI.ispocetka}</button><a class="gumb" href="#/">${UI.naKartu}</a></div></div>`;
        $('#opet').onclick = () => prikazi(0);
        if (glas.ukljucen) glas.citaj(`${UI.bravo} ${UI.tocnihOdgovora}: ${bodovi} ${UI.od} ${prica.kviz.length}.`);
        return;
      }
      const izvorno = prica.kviz[q];
      // promiješaj odgovore da točan nije uvijek na istom mjestu
      const red = izvorno.odgovori.map((_, n) => n).sort(() => Math.random() - .5);
      const p = { pitanje: izvorno.pitanje, odgovori: red.map(n => izvorno.odgovori[n]), tocan: red.indexOf(izvorno.tocan) };
      poz.innerHTML = `<div class="kviz ulaz"><span class="oznaka">${UI.pitanje} ${q + 1} ${UI.od} ${prica.kviz.length}</span><h2>${p.pitanje}</h2>
        <div class="odgovori">${p.odgovori.map((o, n) => `<button class="odgovor" data-n="${n}">${o}</button>`).join('')}</div></div>`;
      if (glas.ukljucen) glas.citaj(`${p.pitanje} ${p.odgovori.join('? ')}?`);
      poz.querySelectorAll('.odgovor').forEach(b => b.onclick = () => {
        const n = +b.dataset.n;
        if (n === p.tocan) {
          b.classList.add('tocno'); bodovi++;
          konfeti(poz);
          if (glas.ukljucen) glas.citaj(UI.tocno);
          setTimeout(() => { q++; pitaj(); }, 1300);
        } else {
          b.classList.add('krivo');
          if (glas.ukljucen) glas.citaj(UI.pokusajPonovno);
        }
        if (b.classList.contains('tocno')) poz.querySelectorAll('.odgovor').forEach(x => x.disabled = true);
      });
    };
    pitaj();
  }

  $('#gNazad').onclick = () => { stopAuto(); prikazi(i - 1); };
  $('#gNaprijed').onclick = () => { stopAuto(); prikazi(i + 1); };
  $('#tockice').onclick = e => { const k = e.target.dataset?.k; if (k != null) { stopAuto(); prikazi(+k); } };
  $('#gCitaj').onclick = () => {
    glas.ukljucen = !glas.ukljucen;
    localStorage.setItem('citaj', glas.ukljucen ? '1' : '0');
    $('#gCitaj').classList.toggle('aktivan', glas.ukljucen);
    if (glas.ukljucen && i < prica.scene.length) glas.citaj(`${prica.scene[i].naslov}. ${prica.scene[i].tekst}`); else glas.stani();
  };
  $('#gAuto').onclick = () => { auto ? stopAuto() : (auto = true, $('#gAuto').classList.add('aktivan'), $('#gAuto').textContent = '⏸', prikazi(i)); };
  function stopAuto() { auto = false; clearTimeout(autoTimer); const b = $('#gAuto'); if (b) { b.classList.remove('aktivan'); b.textContent = '▶'; } }
  $('#gPuni').onclick = () => document.fullscreenElement ? document.exitFullscreen() : $('#player').requestFullscreen?.();

  document.onkeydown = e => {
    if (!$('#player')) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); stopAuto(); prikazi(i + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { stopAuto(); prikazi(i - 1); }
    if (e.key === 'f' || e.key === 'F') $('#gPuni').click();
    if (e.key === 'Escape' && !document.fullscreenElement) location.hash = '#/';
  };
  let x0 = null;
  poz.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  poz.addEventListener('touchend', e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { stopAuto(); prikazi(i + (dx < 0 ? 1 : -1)); }
  });

  prikazi(0);
}

// Animirani efekti koji idu preko gotovih ilustracija (kad scena ima `slika`)
function efektiSloj(efekti = []) {
  const e = new Set(efekti);
  let s = '';
  if (e.has('zvijezde')) s += zvijezde(70, { visina: 400, pocetak: 4 });
  if (e.has('zrake')) s += `<g opacity=".3">${zrake(800, 450, '#fff6c0')}</g>`;
  if (e.has('sjaj') || e.has('izlazak')) s += `<ellipse cx="800" cy="560" rx="500" ry="300" fill="#ffe9a0" opacity=".07" class="anim-sjaj"/>`;
  if (e.has('andjeli')) s += Array.from({ length: 24 }, (_, k) => `<circle cx="${(k * 137) % 1600}" cy="${80 + (k * 89) % 420}" r="${3 + (k % 4)}" fill="#fff6c8" class="anim-iskra" style="animation-delay:-${(k * .41).toFixed(2)}s"/>`).join('');
  if (e.has('dah')) s += dah(700, 640) + dah(880, 640).replace('anim-dah', 'anim-dah anim-dah-2');
  if (e.has('oblak')) s += `<g class="anim-oblak-pulsira" opacity=".5">${oblak(1050, 560, 2.6, '', '#fff')}</g>`;
  if (e.has('tisina')) s += `<rect width="1600" height="900" fill="#9fb8ff" opacity=".08" class="anim-sjaj"/>`;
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


window.addEventListener('hashchange', usmjeri);
usmjeri();
