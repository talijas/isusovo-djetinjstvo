# Isusovo djetinjstvo – animirana slikovnica za djecu

Web slikovnica za djecu od 3 do 10 godina. Knjiga *Isusovo djetinjstvo – Jakovljevo evanđelje*
(300 poglavlja) podijeljena je u **33 kratke priče** u 6 dijelova. Svaka priča ima animirane scene,
čitanje naglas i kratki kviz.

Sve 33 priče imaju tekst, scene i kviz. Priča 3 ima i animirane SVG crteže.

## Izgled

- **Dobrodošlica** kod svakog otvaranja aplikacije (naslov i uvod iz knjige).
- **Izbornik** (Priče · Karta · Postavke) isti je za sve verzije: lijevo na računalu, dolje na mobitelu.
- **Kratko i Za manju djecu:** početna je karta s oblačićima, „Nastavi gdje si stao“ i sve priče kao oblačići.
- **Za stariju djecu:** velika kartica „Nastavi čitati“ i kartice sa slikama po dijelovima.
- **Postavke:** verzija priča, jezik, izgled (auto / svijetlo / tamno), čitanje naglas, veličina slova,
  čitanje bez interneta i upute za dodavanje na početni zaslon.
- Aplikacija pamti gdje si stao (priču i sliku) i koje su priče pročitane (`localStorage`).
- Tamni način na „Auto“ prati postavku uređaja.

## Aplikacija na mobitelu (bez interneta)

Aplikacija je PWA: otvori se u pregledniku i doda na početni zaslon.

- **iPhone/iPad:** Safari → Dijeli → „Dodaj na početni zaslon“ → „Dodaj“.
- **Android:** Chrome → ⋮ → „Instaliraj aplikaciju“ → „Instaliraj“.
- **Samsung:** Samsung Internet → ≡ → „Dodaj stranicu u“ → „Početni zaslon“.
- **Računalo:** Chrome ili Edge → ikona za instalaciju u adresnoj traci → „Instaliraj“.

Upute korak po korak (HR/EN/DE) su i u samoj aplikaciji: **Postavke → Upute korak po korak**
(adresa `#/upute`). Uređaj se prepoznaje sam pa su njegove upute prve i otvorene.

`sw.js` sprema kod i prijevode pri prvom otvaranju; slike se spremaju dok se gledaju ili sve odjednom
(oko 90 MB) gumbom **Postavke → Spremi za čitanje bez interneta**. Kad se promijeni popis datoteka
u `sw.js`, povećajte `VERZIJA` u njemu.

## Tri verzije

U Postavkama se bira verzija (izbor se pamti):

| Gumb | Verzija | Datoteka |
|---|---|---|
| 📄 Kratko | prvobitni kratki tekst (204 scene) | `js/price/sve.js` |
| 🧸 Za manju djecu | proširena, bez nasilnih prizora | `js/price/prosireno-mladi.js` |
| 📖 Za stariju djecu | proširena, doslovno prema knjizi (278 scena) | `js/price/prosireno.js` |

## Jezici

U Postavkama HR / EN / DE mijenja jezik cijele aplikacije (i čitanja naglas).
Prijevodi su u `js/prijevodi/en/` i `js/prijevodi/de/`: `ui.js` (sučelje), `kratko.js`,
`prosireno-1…6.js` (scene po oznaci slike) i `mladi.js` (samo scene koje su u blažoj verziji drukčije).
Što nije prevedeno, prikazuje se na hrvatskom.

## Pokretanje na računalu

```bash
python3 -m http.server 8000
```
zatim otvorite http://localhost:8000

## Objava na GitHubu (besplatno)

1. Na github.com napravite novi **javni** repozitorij, npr. `isusovo-djetinjstvo`.
2. Pošaljite ovu mapu u njega:
   ```bash
   git init && git add . && git commit -m "Prva verzija" && git branch -M main
   git remote add origin https://github.com/KORISNIK/isusovo-djetinjstvo.git
   git push -u origin main
   ```
3. Na GitHubu: **Settings → Pages → Source: GitHub Actions**.
4. Nakon minute-dvije stranica je na `https://KORISNIK.github.io/isusovo-djetinjstvo/`.

## Struktura

| Datoteka | Što je |
|---|---|
| `js/price/popis.js` | popis svih 33 priča i karta |
| `js/price/sve.js` | tekstovi, opisi slika i kvizovi svih priča |
| `js/price/03-rodjenje.js` | priča 3 s animiranim SVG crtežima |
| `alati/generiraj-slike.mjs` | generiranje slika preko Codexa |
| `js/art/likovi.js` | SVG likovi (Marija, Josip, anđeli, životinje…) |
| `js/app.js` | karta, preglednik priče, čitanje naglas, kviz |
| `PROMPTOVI.md` | opisi slika za AI generator |
| `slike/NN/` | ilustracije priče NN (01.webp, 02.webp…) |

## Slike (AI)

Slike se generiraju preko [Codex CLI](https://github.com/openai/codex) prijavljenog ChatGPT računom:

```bash
node alati/generiraj-slike.mjs --push        # sve slike koje nedostaju, push nakon svake priče
node alati/generiraj-slike.mjs 14:3          # ponovno napravi sliku 3 u priči 14
```

Svaka scena ima sliku `slike/NN/MM.webp`. Dok slika ne postoji, prikazuje se zamjenska kartica.
Preko slike idu animirani efekti (zvijezde, zrake, anđeli, dah…). Opisi slika su u `js/price/sve.js`
i u [PROMPTOVI.md](PROMPTOVI.md).

## Autorska prava

Tekstovi su **vlastito prepričavanje za djecu**. Izvorni tekst knjige (© Lorber-Verlag 2004;
hrv. prijevod Sara naklada) ovdje nije objavljen, osim kratkog uvodnog odlomka na ekranu dobrodošlice
(citat s navedenim izvorom; engleski i njemački prijevod tog odlomka su vlastiti).
