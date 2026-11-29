#!/usr/bin/env node
// Generira sve ilustracije koje nedostaju preko Codex CLI-ja (koristi ChatGPT pretplatu).
//
//   node alati/generiraj-slike.mjs              -> sve priče
//   node alati/generiraj-slike.mjs 5 6 7        -> samo te priče
//   node alati/generiraj-slike.mjs 14:3         -> samo scena 3 priče 14 (ponovno, briše staru)
//   dodaj --push                                -> nakon svake priče commit + push na GitHub
//
// Slike: slike/NN/MM.png (original) + slike/NN/MM.webp (za web).
// Kao uzor za izgled likova šalju se slike/03/01.png (Marija i Josip) i slike/03/02.png (sinovi).

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync, appendFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KORIJEN = join(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(KORIJEN);

globalThis.VERZIJA = 'stariji'; // proširena doslovna verzija ima sve scene (i one iz blaže)
const { PRICE, UCITAJ } = await import('../js/price/popis.js');
const { STIL, LIKOVI, ISUS } = await import('../js/price/sve.js');

const args = process.argv.slice(2);
const push = args.includes('--push');
const ciljevi = args.filter(a => !a.startsWith('--'));
const dvije = n => String(n).padStart(2, '0');
const LOG = 'slike/generiranje.log';
const log = t => { const l = `[${new Date().toLocaleTimeString('hr-HR')}] ${t}`; console.log(l); appendFileSync(LOG, l + '\n'); };

const UZORI = ['slike/03/01.png', 'slike/03/02.png'].filter(existsSync);

function codex(prompt, izlaz) {
  const r = spawnSync('codex', [
    'exec', '--skip-git-repo-check', '--sandbox', 'workspace-write', prompt,
    ...UZORI.flatMap(u => ['-i', u]),
  ], { encoding: 'utf8', timeout: 8 * 60 * 1000 });
  writeFileSync(izlaz.replace(/\.png$/, '.log.txt').replace(/\/(\d+[a-z]?)\.log/, '/.log-$1'), (r.stdout || '') + (r.stderr || ''));
  return existsSync(izlaz);
}

function webp(png) {
  const out = png.replace(/\.png$/, '.webp');
  spawnSync('cwebp', ['-quiet', '-q', '82', '-resize', '1600', '900', png, '-o', out]);
  return existsSync(out);
}

function git(...a) { return spawnSync('git', a, { encoding: 'utf8' }); }

let posao = [];
for (const p of PRICE) {
  const odabir = ciljevi.length ? ciljevi.filter(c => c.split(':')[0] == p.id) : [''];
  if (!odabir.length) continue;
  const prica = (await UCITAJ[p.id]()).default;
  prica.scene.forEach((s, i) => {
    const png = s.slika.replace(/\.webp$/, '.png');
    const ime = png.split('/').pop().replace('.png', '');
    const tocno = odabir.some(c => c.includes(':') && (c.split(':')[1] == i + 1 || c.split(':')[1] === ime));
    const sveOve = odabir.some(c => !c.includes(':'));
    if (!tocno && !sveOve) return;
    if (tocno) { rmSync(png, { force: true }); rmSync(png.replace('.png', '.webp'), { force: true }); }
    if (existsSync(png.replace('.png', '.webp'))) return;
    posao.push({ p, prica, s, i, png });
  });
}

log(`Za generirati: ${posao.length} slika`);
let zadnjaPrica = null, uzastopneGreske = 0;

for (const { p, prica, s, i, png } of posao) {
  if (zadnjaPrica && zadnjaPrica !== p.id && push) objavi(zadnjaPrica);
  zadnjaPrica = p.id;
  mkdirSync(dirname(png), { recursive: true });
  const trudna = 'IMPORTANT: Jesus is NOT born yet – Mary is expecting a child (gently rounded belly), there is NO baby anywhere in the picture.';
  const djevojka = 'IMPORTANT: Mary is a young girl who is NOT pregnant (slim, no belly), and there is NO baby anywhere in the picture.';
  const isus = s.isus ? (s.isus === 'trudna' ? trudna : s.isus === 'djevojka' ? djevojka : ISUS[s.isus])
    : prica.isus ? ISUS[prica.isus]
    : p.id === 1 ? (i < 4 ? djevojka : trudna)
    : p.id === 3 ? (i >= 6 ? ISUS.beba : trudna)
    : trudna;
  const prompt = `Use your image generation tool to create ONE wide landscape (16:9) illustration for a children's picture book.
The attached reference images show the established art style and how MARY, JOSEPH and Joseph's sons look – keep exactly the same painting style and character designs, but make a completely new composition for this scene.
Style: ${STIL}
${LIKOVI} ${isus}
Scene: ${s.prompt}
After generating, copy the image file into ./${png} . Do not modify any other files. Reply with only the saved path.`;
  let ok = false;
  for (let pokusaj = 1; pokusaj <= 2 && !ok; pokusaj++) {
    log(`Priča ${p.id} „${p.naslov}“ – scena ${i + 1}/${prica.scene.length}${pokusaj > 1 ? ' (ponovno)' : ''}`);
    ok = codex(prompt, png) && webp(png);
  }
  if (ok) { uzastopneGreske = 0; log(`  OK ${png}`); }
  else {
    uzastopneGreske++;
    log(`  GREŠKA ${png}`);
    if (uzastopneGreske >= 4) { log('Četiri greške zaredom – vjerojatno je dosegnut limit pretplate. Zaustavljam; pokrenite ponovno kasnije.'); break; }
  }
}
if (push && zadnjaPrica) objavi(zadnjaPrica);
log('Gotovo.');

function objavi(id) {
  git('add', '-A', 'slike');
  const c = git('commit', '-m', `Slike za priču ${id}`);
  if (c.status === 0) {
    const r = git('push');
    log(r.status === 0 ? `  objavljeno na GitHub (priča ${id})` : `  push nije uspio: ${r.stderr.trim()}`);
  }
}
