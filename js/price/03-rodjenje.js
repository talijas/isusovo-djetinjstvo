// Priča 3: Rođenje u špilji (poglavlja 12–18)
// Tekst je slobodno prepričan za djecu od 3 do 10 godina.
//
// Svaka scena ima:
//  - tekst:  što se čita djeci
//  - slika:  put do gotove ilustracije (npr. 'slike/03/01.webp'); dok je null, crta se `crtez()`
//  - efekti: animacije koje idu preko slike (zvijezde, zrake, anđeli, dah...)
//  - prompt: opis scene za AI generator slika (vidi PROMPTOVI.md)

import {
  na, josip, marija, sin, zena, magarica, magaricaLezi, vol, kola, pastir, ovca, koza, andjeo,
  ptica, nebo, zvijezde, mjesec, sunce, oblak, brdo, kuca, maslina, palma, spilja, trava, zrake, dah,
  dijeteSlika,
} from '../art/likovi.js';

const SINOVI = ['#6c8b3f', '#b5793a', '#7a5f9a', '#3f8a86', '#a8533f'];

export default {
  id: 3,
  naslov: 'Rođenje u špilji',
  poglavlja: '12–18',
  scene: [
    {
      naslov: 'Carska zapovijed',
      tekst: 'Car u dalekom Rimu naredio je: „Svatko neka ode u svoj grad da ga upišu!“ Josip se zabrinuo. Marija će uskoro roditi dijete. „Što ću sada, Bože?“ pitao je.',
      slika: 'slike/03/01.webp',
      efekti: [],
      prompt: 'Old kind carpenter Joseph in a small stone village of Nazareth, holding an unrolled Roman scroll with a red seal, looking worried; young Mary in a blue mantle stands beside him with hands on her heart; olive trees, warm daylight.',
      crtez: () => `
        ${nebo('n1', 'dan')}
        ${oblak(300, 140, 1)}${oblak(1200, 110, .8)}
        ${brdo('M0 560 Q400 440 800 520 Q1200 600 1600 470 L1600 900 L0 900Z', '#a9c27c')}
        ${kuca(260, 600, 1.2)}${kuca(470, 580, 1, '#f0dcb5')}${kuca(1300, 590, 1.3, '#e4c99a')}
        ${maslina(1070, 640, 1.1)}
        ${trava(640, '#8fb265')}
        <g transform="translate(980 300)"><rect x="-4" y="0" width="8" height="380" fill="#6b4423"/><rect x="-50" y="10" width="100" height="130" fill="#b8352f"/>
          <path d="M-26 70 Q0 30 26 70 L16 64 L0 86 L-16 64Z" fill="${'#f6c453'}"/></g>
        ${na(700, 780, 1.6, josip({ svitak: true, stap: false }), 'anim-disanje')}
        ${na(880, 780, 1.5, marija(), 'anim-disanje')}`,
    },
    {
      naslov: 'Spremni za put',
      tekst: 'Josipovi sinovi spremili su magaricu za Mariju, vola i kola. Ponijeli su kruh, med, sir i mekane pelene. Kad su se pomolili, začuli su glas: „Ne boj se, Josipe! Bog ide s tobom.“',
      slika: 'slike/03/02.webp',
      efekti: ['zrake'],
      prompt: 'Joseph kneeling with raised hands in prayer in front of his house at golden hour, warm rays of light coming from the sky; his five young sons load a wooden ox cart with bread, honey and cheese; a grey donkey with a red saddle waits.',
      crtez: () => `
        ${nebo('n2', 'poslijepodne')}
        ${zrake(800, -60, '#fff6c0')}
        ${brdo('M0 600 Q500 470 1000 560 Q1300 610 1600 520 L1600 900 L0 900Z', '#b9c27a')}
        ${kuca(1340, 640, 1.5)}
        ${trava(660, '#9bb56a')}
        ${na(260, 820, 1.2, magarica(), 'anim-disanje')}
        ${na(1130, 820, 1.2, kola())}
        ${na(980, 820, 1.1, vol(), 'anim-disanje')}
        ${na(540, 820, 1.5, josip({ ruke: 'gore', stap: false }), 'anim-disanje')}
        ${na(720, 820, 1.15, sin({ boja: SINOVI[0], ruke: 'gore' }), 'anim-skok')}
        ${na(1250, 820, 1.1, sin({ boja: SINOVI[1], ruke: 'naprijed' }), 'anim-disanje', true)}
        ${na(1420, 830, 1.05, sin({ boja: SINOVI[2] }), 'anim-disanje', true)}`,
    },
    {
      naslov: 'Na putu',
      tekst: 'I krenuli su u Betlehem. Marija je jahala na magarici, a Josip ju je vodio. Sinovi su gurali kola. Išli su preko brežuljaka i polja.',
      slika: 'slike/03/03.webp',
      efekti: ['putovanje'],
      prompt: 'A small caravan travelling over gentle green hills: Mary in a blue mantle riding a grey donkey, old Joseph leading it with a staff, sons pushing an ox cart behind, long winding road, afternoon light.',
      crtez: () => `
        ${nebo('n3', 'poslijepodne')}
        ${sunce(1300, 180, 70)}
        <g class="anim-paralaksa-spora">
          ${brdo('M0 540 Q300 420 600 520 Q900 430 1200 520 Q1500 430 1800 520 Q2100 430 2400 520 Q2700 430 3200 520 L3200 900 L0 900Z', '#b6c98c')}
        </g>
        <g class="anim-paralaksa">
          ${brdo('M0 650 Q400 560 800 640 Q1200 560 1600 640 Q2000 560 2400 640 Q2800 560 3200 640 L3200 900 L0 900Z', '#94b56a')}
          ${maslina(300, 660, .8)}${maslina(1100, 650, .7)}${maslina(1900, 660, .8)}${maslina(2700, 650, .7)}
        </g>
        <rect x="0" y="760" width="1600" height="140" fill="#d9bf8c"/>
        <g class="anim-hod">${na(1120, 830, 1.25, magarica({ jahacica: marija({ poza: 'jase' }) }))}</g>
        <g class="anim-hod" style="animation-delay:-.3s">${na(1300, 830, 1.5, josip())}</g>
        <g class="anim-hod" style="animation-delay:-.15s">${na(520, 830, 1.1, vol())}${na(330, 830, 1.1, kola())}</g>
        <g class="anim-hod" style="animation-delay:-.45s">${na(200, 835, 1.1, sin({ boja: SINOVI[3], ruke: 'naprijed' }))}${na(760, 840, 1.05, sin({ boja: SINOVI[4] }))}</g>`,
    },
    {
      naslov: 'Špilja u brdu',
      tekst: 'Blizu Betlehema Marija reče: „Josipe, moramo stati. Dijete će se uskoro roditi!“ Nigdje nije bilo kuće. Ali u brdu je bila špilja. Josip je u njoj od sijena napravio mekan krevet.',
      slika: 'slike/03/04.webp',
      efekti: ['zvijezde'],
      prompt: 'Evening twilight near Bethlehem: a rocky hill with a cave used by shepherds, a little hay inside; Joseph leading the donkey with Mary toward the cave entrance; the small town of Bethlehem on a distant hill; first stars appear.',
      crtez: () => `
        ${nebo('n4', 'sumrak')}
        ${zvijezde(40, { visina: 300, pocetak: 11 })}
        ${brdo('M900 520 Q1150 380 1450 470 L1600 480 L1600 900 L900 900Z', '#5c6a6a')}
        ${kuca(1180, 470, .45, '#c9b08a')}${kuca(1260, 455, .4, '#bfa47c')}${kuca(1340, 470, .45, '#c9b08a')}
        ${trava(700, '#56704a')}
        ${spilja(480, 760, 1.1)}
        ${na(480, 760, 1.1, `<ellipse cx="0" cy="-12" rx="90" ry="18" fill="#d9b55a"/><ellipse cx="-30" cy="-22" rx="40" ry="14" fill="#e8c96e"/>`)}
        ${na(960, 840, 1.2, magarica({ jahacica: marija({ poza: 'jase' }) }), 'anim-disanje', true)}
        ${na(800, 840, 1.45, josip({ ruke: 'dolje' }), 'anim-disanje', true)}`,
    },
    {
      naslov: 'Sve je stalo',
      tekst: 'Josip je požurio potražiti primalju, ženu koja pomaže kad se rađaju bebe. Ali vani — sve je stalo! Zvijezde se nisu micale. Ptice su tiho sjedile. Ovce su stajale. Čak je i potok prestao teći.',
      slika: 'slike/03/05.webp',
      efekti: ['tisina'],
      prompt: 'Magical frozen moment at night: full moon and still stars, birds sitting motionless on branches all facing one direction, shepherds and sheep frozen mid-step, a small waterfall stopped in the air, goats bending to drink but not moving; old Joseph walking through the quiet scene in wonder.',
      crtez: () => `
        ${nebo('n5', 'noc')}
        ${zvijezde(110, { titraju: false, pocetak: 5 })}
        ${mjesec(1350, 170, 60)}
        ${brdo('M0 560 Q300 470 700 540 Q1100 610 1600 500 L1600 900 L0 900Z', '#34466b')}
        <path d="M1300 520 Q1340 640 1330 760" stroke="#9fd0ef" stroke-width="26" fill="none" opacity=".7"/>
        <g fill="#cde9fa">${[560, 600, 640, 680, 720].map((y, i) => `<circle cx="${1322 + (i % 2) * 14}" cy="${y}" r="6"/>`).join('')}</g>
        ${trava(700, '#2f4a3a')}
        <ellipse cx="1290" cy="800" rx="160" ry="30" fill="#4f7fa8"/>
        ${maslina(260, 720, 1.2)}
        ${ptica(200, 610)}${ptica(250, 595)}${ptica(310, 600)}${ptica(350, 618)}${ptica(170, 630, .8)}
        ${na(1200, 800, .9, koza())}${na(1380, 800, .9, koza(), '', true)}
        ${na(480, 840, 1.1, pastir({ ruka: 'gore' }))}
        ${na(600, 850, .9, ovca())}${na(680, 840, .8, ovca({ glava: 'lijevo' }))}
        ${na(900, 860, 1.6, josip({ ruke: 'dolje' }), 'anim-hodanje-mjesto')}`,
    },
    {
      naslov: 'Primalja',
      tekst: 'Niz brdo je silazila jedna žena. Bila je to primalja! „Baš ovo sam jutros sanjala“, rekla je. Pošla je s Josipom. A nad špiljom je lebdio veliki bijeli oblak.',
      slika: 'slike/03/06.webp',
      efekti: ['oblak'],
      prompt: 'Night, a kind middle-aged midwife woman in a terracotta dress and cream headscarf walking beside old Joseph toward a rocky cave; a thick soft glowing white cloud hovers over the cave hiding its entrance; stars above.',
      crtez: () => `
        ${nebo('n6', 'noc')}
        ${zvijezde(80, { pocetak: 9 })}
        ${trava(720, '#2f4a3a')}
        ${spilja(1080, 780, 1.05)}
        <g class="anim-oblak-pulsira">${oblak(1080, 620, 3, '', '#f4f6ff')}${oblak(980, 660, 2.2, '', '#ffffff')}${oblak(1190, 670, 2.2, '', '#eef1ff')}</g>
        ${na(420, 860, 1.6, josip(), 'anim-hodanje-mjesto')}
        ${na(580, 860, 1.5, zena(), 'anim-hodanje-mjesto', false, 'animation-delay:-.4s')}`,
    },
    {
      naslov: 'Svjetlo u špilji',
      tekst: 'Oblak je nestao, a iz špilje je zasjalo jako, jako svjetlo! Kad je postalo blaže, ugledali su ga: u Marijinom naručju bilo je novorođeno dijete — Isus! „Došao je Spasitelj!“ šapnula je primalja.',
      slika: 'slike/03/07.webp',
      efekti: ['zrake', 'sjaj'],
      prompt: 'Brilliant warm golden light shining out of a humble cave at night; inside, Mary in a blue mantle sits on hay holding the newborn baby Jesus wrapped in white cloth, soft halo; Joseph and the midwife at the entrance shielding their eyes from the light, amazed and joyful.',
      crtez: () => `
        ${nebo('n7', 'noc')}
        ${zvijezde(60, { pocetak: 21 })}
        ${trava(740, '#34503e')}
        ${zrake(800, 640, '#fff4b8')}
        ${spilja(800, 820, 1.25, { svjetlo: true, unutra: `
          <ellipse cx="0" cy="-12" rx="110" ry="18" fill="#e0b84f"/>
          ${na(0, -18, 1, marija({ poza: 'sjedi', dijete: true }))}` })}
        ${na(380, 880, 1.6, josip({ ruke: 'oci' }), 'anim-disanje')}
        ${na(1220, 880, 1.5, zena({ ruke: 'oci' }), 'anim-disanje', true)}`,
    },
    {
      naslov: 'Topla noć',
      tekst: 'Noć je bila hladna. Magarica i vol legli su pokraj Marije i djeteta i grijali ih toplim dahom. Braća su dotaknula malenog Isusa. On im se nasmiješio i pružio ručice!',
      slika: 'slike/03/08.webp',
      efekti: ['dah', 'sjaj'],
      prompt: 'Cozy warm interior of a cave at night lit by a soft golden glow: Mary holding baby Jesus on a bed of hay; a grey donkey and a brown ox lying beside them warming them with their breath (little visible breath puffs); Joseph and his young sons kneeling, the baby smiling and stretching out tiny hands toward them; the midwife and her sister Salome kneeling in prayer.',
      crtez: () => `
        <rect width="1600" height="900" fill="#3a2c22"/>
        <ellipse cx="800" cy="560" rx="760" ry="420" fill="#5a4636"/>
        <ellipse cx="800" cy="600" rx="420" ry="260" fill="#ffdf8a" opacity=".22" class="anim-sjaj"/>
        <rect x="0" y="740" width="1600" height="160" fill="#4a3a2c"/>
        <ellipse cx="800" cy="760" rx="300" ry="40" fill="#d9b55a"/>
        ${na(530, 770, 1.3, magaricaLezi())}
        ${dah(670, 690)}
        ${na(1060, 780, 1.2, vol({ lezi: true }), '', true)}
        ${dah(900, 690).replace('anim-dah', 'anim-dah anim-dah-2')}
        ${na(800, 750, 1.5, marija({ poza: 'sjedi', dijete: true }))}
        ${na(260, 880, 1.45, josip({ stap: true }), 'anim-disanje')}
        ${na(420, 880, 1.15, sin({ boja: SINOVI[0], kleci: true, ruke: 'naprijed' }), 'anim-disanje')}
        ${na(1220, 880, 1.15, sin({ boja: SINOVI[1], kleci: true, ruke: 'naprijed' }), 'anim-disanje', true)}
        ${na(1380, 880, 1.1, zena({ ruke: 'molitva' }), 'anim-disanje', true)}
        ${na(1500, 880, 1.05, zena({ boja: '#6f7f4a', marama: '#efe7d2', ruke: 'molitva' }), 'anim-disanje', true)}`,
    },
    {
      naslov: 'Anđeli pjevaju',
      tekst: 'Pred zoru se vani začula pjesma. Najstariji brat Joel izašao je i vidio: cijelo nebo puno je sjajnih anđela! Pjevali su: „Slava Bogu na visini, a na zemlji mir ljudima!“',
      slika: 'slike/03/09.webp',
      efekti: ['andjeli', 'zvijezde'],
      prompt: 'Pre-dawn sky over the hills of Bethlehem filled with countless radiant angels in white robes with golden wings, singing joyfully; a young man (Joel) stands at the cave entrance looking up in awe; shepherds in the distant fields also looking up.',
      crtez: () => `
        ${nebo('n9', 'zora')}
        ${zvijezde(60, { pocetak: 33, visina: 420 })}
        ${[[220, 260, .7], [420, 180, .9], [640, 300, .75], [860, 170, 1], [1080, 290, .8], [1300, 190, .9], [1480, 300, .7], [330, 420, .6], [1000, 440, .6], [1400, 450, .55], [740, 470, .55]]
          .map(([x, y, s], i) => na(x, y, s, andjeo(), 'anim-lebdi', false, `animation-delay:-${(i * .37).toFixed(2)}s`)).join('')}
        <g class="anim-note">
          <text x="560" y="420" font-size="54" fill="#fff3c0">♪</text><text x="1180" y="380" font-size="64" fill="#fff3c0">♫</text><text x="880" y="520" font-size="48" fill="#fff3c0">♪</text>
        </g>
        ${brdo('M0 640 Q400 560 800 620 Q1200 680 1600 580 L1600 900 L0 900Z', '#3d4f5a')}
        ${spilja(330, 860, .95)}
        ${na(330, 860, 1.4, sin({ boja: SINOVI[0], ruke: 'gore' }), 'anim-disanje')}
        ${na(1120, 720, .5, pastir({ ruka: 'gore' }))}${na(1200, 720, .45, ovca())}${na(1290, 716, .5, pastir())}`,
    },
    {
      naslov: 'Pastiri se klanjaju',
      tekst: 'Anđeli su doveli pastire do špilje. Pastiri su kleknuli pred dijete i donijeli darove. „Kako se ovo dogodilo?“ pitali su. Josip se nasmiješio: „Bog je tako htio.“',
      slika: 'slike/03/10.webp',
      efekti: ['izlazak'],
      prompt: 'Sunrise at the cave of Bethlehem: humble shepherds kneeling before baby Jesus in Mary\'s arms, offering gifts of milk, cheese and a lamb; sheep around them; two angels at the entrance guiding them; Joseph smiling warmly; golden morning light.',
      crtez: () => `
        ${nebo('n10', 'izlazak')}
        ${sunce(1350, 560, 90, 'anim-izlazak')}
        ${brdo('M700 640 Q1100 520 1600 600 L1600 900 L700 900Z', '#b5b981')}
        ${trava(720, '#9bb56a')}
        ${spilja(560, 790, 1.15, { unutra: `<ellipse cx="0" cy="-12" rx="110" ry="18" fill="#d9b55a"/>${na(0, -18, 1, marija({ poza: 'sjedi', dijete: true }))}` })}
        ${na(220, 650, .8, andjeo(), 'anim-lebdi')}${na(900, 640, .8, andjeo(), 'anim-lebdi', false, 'animation-delay:-1.4s')}
        ${na(900, 880, 1.3, pastir({ kleci: true, ruka: 'dar' }), 'anim-disanje', true)}
        ${na(1060, 880, 1.3, pastir({ kleci: true, boja: '#8f7550' }), 'anim-disanje', true)}
        ${na(1240, 880, 1.35, pastir({ boja: '#a88b62' }), 'anim-disanje', true)}
        ${na(1380, 870, 1, ovca({ glava: 'lijevo' }))}${na(1500, 880, .9, ovca({ glava: 'lijevo' }))}${na(800, 890, .8, ovca({ glava: 'lijevo' }))}
        ${na(160, 880, 1.5, josip(), 'anim-disanje')}`,
    },
  ],
  kviz: [
    { pitanje: 'Kamo su putovali Josip i Marija?', odgovori: ['U Betlehem', 'U Rim', 'Na more'], tocan: 0 },
    { pitanje: 'Gdje se rodio Isus?', odgovori: ['U dvorcu', 'U špilji', 'Na brodu'], tocan: 1 },
    { pitanje: 'Tko je grijao dijete toplim dahom?', odgovori: ['Mačka i pas', 'Lav i medvjed', 'Magarica i vol'], tocan: 2 },
    { pitanje: 'Tko je pjevao na nebu?', odgovori: ['Anđeli', 'Ptice', 'Vojnici'], tocan: 0 },
  ],
};
