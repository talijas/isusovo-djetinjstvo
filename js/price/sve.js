// Sve priče osim 3. (koja ima i vlastite SVG crteže u 03-rodjenje.js).
// Tekst je slobodno prepričan za djecu od 3 do 10 godina.
// Scena: [naslov, tekst za djecu, opis slike za AI (engleski), efekti]
// Kviz:  [pitanje, [odgovori], indeks točnog]

export const STIL = "Gentle children's picture-book illustration, soft watercolor and gouache texture, warm earthy colors, rounded friendly shapes, expressive kind faces, 16:9 wide composition, no text, no letters, no words.";

export const LIKOVI = "Recurring characters (keep consistent): MARY – gentle young woman, kind round face, light blue-white veil, deep blue mantle over cream dress. JOSEPH – kind elderly man, short white beard, cream headscarf with brown cord, brown robe, wooden staff. Joseph's five sons – teenage boys with curly brown hair and headbands, simple tunics: JOEL (oldest, green), JOSES (ochre), SAMUEL (purple), SIMON (rust), JAMES (youngest, about 13, teal). CYRENIUS – friendly Roman governor about 40, short dark hair, clean-shaven, white toga with purple border and red cloak. CORNELIUS – young kind Roman centurion, bronze helmet with red crest, red tunic. SALOME – woman about 40, green dress, cream headscarf. TULLIA – young Roman woman with auburn hair, rose-colored dress. EUDOKIA – young woman with long black braid, pale yellow dress. JONATHAN – big strong fisherman with short brown beard, broad smile, blue-grey tunic. Halos only as a very soft golden glow around Jesus.";

export const ISUS = {
  beba: 'JESUS is a newborn baby wrapped in white cloth with a soft golden glow.',
  dojence: 'JESUS is a baby of a few months, in a small white gown, with a soft golden glow.',
  malisan: 'JESUS is a cheerful toddler about 2 years old, curly light-brown hair, little white tunic, soft golden glow.',
  dijete: 'JESUS is a small boy about 4 years old, curly light-brown hair, white tunic with a small red cloak.',
  djecak: 'JESUS is a boy (age given in the scene), curly light-brown hair, white tunic with a small red cloak.',
};

export const PRICE_SCENE = {
  1: {
    isus: null,
    scene: [
      ['Tesar Josip', 'U velikom Hramu u Jeruzalemu živjela je djevojčica Marija. Svećenici su tražili dobrog čovjeka koji će se brinuti za nju. Izabrali su starog tesara Josipa.', 'Inside the courtyard of the great Temple of Jerusalem, old priests in white robes; kind elderly Joseph stands humbly with his staff while a white dove gently lands on his staff as a sign from God; young Mary watches shyly.', ['sjaj']],
      ['Novi dom u Nazaretu', 'Josip je poveo Mariju u svoju kuću u Nazaretu. Tamo su živjeli i njegovi sinovi. Svi su je zavoljeli kao sestru.', 'Joseph welcomes young Mary into his simple stone house in Nazareth; his five sons greet her kindly at the door; olive trees, warm afternoon light.', []],
      ['Zastor za Hram', 'Marija je bila vrijedna. Tkala je prekrasan zastor za Hram od zlatnih, plavih i crvenih niti.', 'Young Mary sitting at a wooden loom in a cozy room, weaving a beautiful large curtain with golden, blue and red threads; sunlight through a small window.', []],
      ['Anđeo Gabrijel', 'Jednog dana došao je anđeo: „Zdravo, Marijo! Bog te ljubi. Rodit ćeš sina i dat ćeš mu ime Isus.“ Marija je ponizno rekla: „Neka bude kako Bog želi.“', 'The archangel Gabriel in shining white robes with large golden wings appears in Mary\'s room in a soft light; Mary kneels with hands on her heart, peaceful and humble.', ['sjaj', 'andjeli']],
      ['Kod tete Elizabete', 'Marija je otišla posjetiti tetu Elizabetu. Kad ju je Elizabeta ugledala, srce joj je zaigralo od radosti: „Blagoslovljena si, Marijo!“', 'Mary arrives at the house of her older relative Elizabeth in the hill country; Elizabeth, an older woman in a lilac dress, joyfully opens her arms to embrace her; flowers and hills.', []],
      ['Povratak kući', 'Marija se vratila Josipu u Nazaret. U srcu je nosila veliku tajnu i veliku radost.', 'Mary walking home along a path towards Nazareth at sunset, smiling with hands on her heart; Joseph waiting at the gate of his house.', []],
    ],
    kviz: [
      ['Tko se brinuo za Mariju?', ['Tesar Josip', 'Kralj Herod', 'Ribar Jonatan'], 0],
      ['Tko je Mariji donio radosnu vijest?', ['Pastir', 'Anđeo Gabrijel', 'Car'], 1],
      ['Koga je Marija posjetila?', ['Tetu Elizabetu', 'Cara u Rimu', 'Mudrace'], 0],
    ],
  },
  2: {
    isus: null,
    scene: [
      ['Josip se pita', 'Josip je vidio da Marija čeka dijete. Bio je zbunjen i tužan. „Što se to dogodilo?“ pitao se.', 'Elderly Joseph sitting on a bench in his workshop, thoughtful and a little sad, chin on his hand; tools and wood around; evening light.', []],
      ['Marijina priča', 'Marija mu je rekla istinu: „Anđeo mi je rekao da je ovo dijete od Boga.“', 'Mary gently speaking to Joseph in their simple home, her hands open, explaining; Joseph listening carefully; an oil lamp glows.', []],
      ['Anđeo u snu', 'Noću je Josipu u snu došao anđeo: „Ne boj se, Josipe! Čuvaj Mariju i dijete.“ Josip se ujutro probudio sretan.', 'Joseph asleep on a simple bed at night; above him a dreamy glowing angel speaks softly; stars through the window.', ['zvijezde', 'sjaj']],
      ['Pozvani u Hram', 'Neki ljudi nisu vjerovali Josipu i Mariji. Pozvali su ih u Hram da ih ispitaju.', 'Joseph and Mary standing in the great hall of the Temple before a high priest and elders who look stern and doubtful; tall columns.', []],
      ['Bog ih je zaštitio', 'Josip i Marija su se molili, a Bog je svima pokazao da govore istinu. Svi su se čudili.', 'In the Temple, Joseph and Mary pray calmly while a warm heavenly light shines on them; the priests step back in amazement.', ['zrake']],
      ['Zajedno', 'Tako je Marija postala Josipova žena. Zajedno su se vratili kući i radosno čekali dijete.', 'Joseph and Mary walking home together hand in hand along a country road toward Nazareth, peaceful and happy, golden evening.', []],
    ],
    kviz: [
      ['Tko je Josipu došao u snu?', ['Anđeo', 'Car', 'Lav'], 0],
      ['Kamo su Josipa i Mariju pozvali?', ['U Hram', 'Na brod', 'U špilju'], 0],
    ],
  },
  4: {
    isus: 'beba',
    scene: [
      ['Rimski satnik', 'Ujutro je u špilju došao mladi rimski satnik Kornelije. Trebao je upisati Josipa i obitelj.', 'Morning at the cave of Bethlehem: young Roman centurion Cornelius stands hesitating at the entrance; Joseph bows to him; the midwife beside them.', []],
      ['Dijete se smiješi', 'Kad je Kornelije pogledao dijete, ono mu se nasmiješilo. „Nikad nisam osjetio takav mir!“ rekao je.', 'Inside the cave, Cornelius kneels with his helmet in his hands, deeply moved, looking at baby Jesus who smiles at him from Mary\'s arms.', ['sjaj']],
      ['Mnoga pitanja', 'Kornelije je pitao mnogo toga: „Tko je ovo dijete?“ Josip mu je strpljivo odgovarao.', 'Cornelius and Joseph sitting on stones in front of the cave, talking warmly; sheep nearby; morning sun.', []],
      ['Kornelije pomaže', 'Kornelije je poslao hranu, tople pokrivače i vojnike da čuvaju obitelj. Postao im je pravi prijatelj.', 'Roman soldiers carrying baskets of food and warm blankets to the cave; Cornelius directs them kindly; Joseph thanks him.', []],
      ['Pastiri i satnik', 'Pastiri i rimski satnik zajedno su sjedili kraj djeteta. Svi su postali prijatelji.', 'Shepherds with their crooks and the Roman centurion sitting together peacefully around Mary and baby Jesus in the cave, a little fire glowing.', ['sjaj']],
      ['Šest dana u špilji', 'Obitelj je ostala šest dana u špilji. Onda je anđeo rekao Josipu: „Vrijeme je da odete u Hram.“', 'Night at the cave; an angel appears to Joseph at the entrance pointing toward Jerusalem; Roman guards sleeping by a fire.', ['zvijezde', 'sjaj']],
    ],
    kviz: [
      ['Kako se zvao rimski satnik?', ['Kornelije', 'Herod', 'Josip'], 0],
      ['Što je Kornelije donio obitelji?', ['Hranu i pokrivače', 'Mačeve', 'Igračke'], 0],
    ],
  },
  5: {
    isus: 'beba',
    scene: [
      ['Ime Isus', 'Dijete je dobilo ime Isus, baš kako je rekao anđeo.', 'Joseph lovingly holds up baby Jesus; Mary smiles; Joseph\'s sons gathered around; soft golden light in a simple room.', ['sjaj']],
      ['Starac Šimun', 'U Hramu ih je dočekao starac Šimun. Uzeo je Isusa u naručje i rekao: „Sad sam vidio Spasitelja!“', 'In the Temple, a very old man Simeon with a long white beard holds baby Jesus in his arms, eyes full of happy tears; Mary and Joseph beside him; light through high windows.', ['zrake']],
      ['Proročica Hana', 'I stara proročica Hana prepoznala je dijete. Radosno je svima pričala o njemu.', 'Very old prophetess Anna in dark robes, joyfully raising her hands and telling people about the baby in the Temple courtyard; Mary holding Jesus.', []],
      ['Svjetlo u noći', 'Te noći spavali su kod bogatog čovjeka Nikodema. Vidio je čudesno svjetlo nad djetetom i shvatio da je ono posebno.', 'Night in a rich house with carpets and lamps; the host Nicodemus peeks in amazed at a soft heavenly light shining over baby Jesus sleeping by Mary.', ['sjaj']],
      ['Natrag u špilju', 'Vratili su se u špilju kraj Betlehema. Pastiri su ih radosno dočekali, a Isus je spavao u jaslama.', 'Shepherds welcome the holy family back at the cave; baby Jesus sleeps in a wooden manger filled with hay; donkey and ox nearby.', []],
      ['Hrabra Marija', 'Kornelije je javio da kralj Herod traži dijete. Josip se uplašio, ali Marija je rekla: „Bog nas čuva.“', 'Inside the cave, Cornelius brings worrying news to Joseph who looks afraid; Mary, calm and brave, holds baby Jesus and comforts Joseph.', []],
    ],
    kviz: [
      ['Kako se zvao starac u Hramu?', ['Šimun', 'Jonatan', 'Cirenije'], 0],
      ['Gdje je Isus spavao u špilji?', ['U jaslama', 'U krevetu od zlata', 'Na brodu'], 0],
    ],
  },
  6: {
    isus: 'beba',
    scene: [
      ['Karavana', 'Pred špiljom se zaustavila velika karavana s devama. Josip se uplašio: „Tko su ovi ljudi?“', 'A big caravan of camels with colorful saddles and servants stops in front of the cave of Bethlehem at dusk; Joseph peeks out nervously.', []],
      ['Zvijezda', 'Bili su to tri mudraca: Gašpar, Melhior i Baltazar. Pratili su čudesnu zvijezdu sve do Betlehema.', 'Three wise men in rich colorful robes and crowns (one old with a white beard, one middle-aged, one young with dark skin) pointing at a huge bright star shining over the cave.', ['zvijezde', 'sjaj']],
      ['Darovi', 'Mudraci su kleknuli pred malog Isusa. Donijeli su zlato, tamjan i smirnu.', 'The three wise men kneel inside the cave before Mary and baby Jesus offering gifts: a golden chest, an incense box and a jar of myrrh; Joseph watches in wonder.', ['sjaj']],
      ['Kralj nad kraljevima', '„Ovo je Kralj nad svim kraljevima!“ rekli su. I upozorili su Josipa: „Čuvajte se kralja Heroda.“', 'The wise men speak earnestly to Joseph in front of the cave at night, one raising a warning finger; camels resting; stars above.', ['zvijezde']],
      ['Anđeo savjetuje', 'Anđeo je rekao mudracima da se ne vraćaju Herodu, nego da odu kući drugim putem.', 'An angel appears in a glowing light to the three sleeping wise men in their tent, pointing to a different road.', ['sjaj']],
      ['Odlazak mudraca', 'Mudraci su otišli na istok, a zvijezda je i dalje sjala nad špiljom.', 'The camel caravan of the wise men leaving into the desert at dawn; the holy family waves goodbye from the cave; the star still shining.', ['zvijezde']],
    ],
    kviz: [
      ['Što su pratili mudraci?', ['Zvijezdu', 'Pticu', 'Rijeku'], 0],
      ['Koliko je bilo mudraca?', ['Dva', 'Tri', 'Pet'], 1],
      ['Što su donijeli?', ['Zlato, tamjan i smirnu', 'Kolače', 'Igračke'], 0],
    ],
  },
  7: {
    isus: 'beba',
    scene: [
      ['Moramo otići', 'Bog je rekao Josipu da odu daleko, gdje ih Herod neće naći. Kornelije mu je dao pismo za svog brata Cirenija.', 'At night, Cornelius hands Joseph a sealed letter; the donkey and cart are packed; Mary holds baby Jesus wrapped warmly.', ['zvijezde']],
      ['Oproštaj', 'Josip se oprostio od Salome i Kornelija. Noću su krenuli na dalek put.', 'The holy family and Joseph\'s sons leaving at night along a moonlit road, Salome and Cornelius waving goodbye.', ['zvijezde']],
      ['Kod Cirenija', 'U gradu Tiru dočekao ih je Cirenije, rimski upravitelj. Volio je djecu i odmah je zavolio malog Isusa.', 'In a Roman villa by the sea in Tyre, governor Cyrenius happily bends down to look at baby Jesus in Mary\'s arms; Joseph holds the letter.', []],
      ['Cirenije razumije', 'Cirenije je Josipu postavio mnoga pitanja. Josip je govorio istinu, a Cirenije je shvatio da je dijete od Boga.', 'Cyrenius and Joseph talking at a table with oil lamps; Cyrenius looks amazed at the glowing baby in the next room.', ['sjaj']],
      ['Brodom u Egipat', 'Cirenije ih je poslao brodom u Egipat. More je bilo mirno, a mornari veseli.', 'A Roman sailing ship on a calm blue sea; the holy family on deck, happy sailors, dolphins jumping.', []],
      ['Kuća u Ostrazini', 'U gradu Ostrazini Cirenije im je kupio kuću s vrtom. „Ovo je sada vaš dom“, rekao je.', 'In the Egyptian coastal town of Ostracine, Cyrenius proudly shows a white house with a garden and palm trees to the grateful holy family.', []],
    ],
    kviz: [
      ['Tko je pomogao obitelji u Tiru?', ['Cirenije', 'Herod', 'Pastir'], 0],
      ['Kako su putovali u Egipat?', ['Brodom', 'Avionom', 'Pješice kroz more'], 0],
    ],
  },
  8: {
    isus: 'beba',
    scene: [
      ['Novi dom', 'Josip, Marija i sinovi razgledali su novu kuću. Imala je vrt, polje i mjesto za životinje.', 'The holy family exploring their new house in Egypt: a courtyard with a well, palm trees, a field, the donkey in a stable; the sons run around happily.', []],
      ['Hvala, Bože', 'Svi su zajedno kleknuli i zahvalili Bogu na novom domu.', 'Joseph, Mary with baby Jesus and the five sons kneeling together in prayer in the courtyard of the new house at sunset.', ['sjaj']],
      ['Priče uz večeru', 'Uz večeru je Josip Ciriniju pričao priče iz Biblije: o stvaranju svijeta, o Noi i o Mojsiju.', 'Evening dinner at a long table; Joseph tells stories with lively gestures; Cyrenius listens fascinated; little dreamy pictures of Noah\'s ark in the lamp smoke.', []],
      ['Cirenije odlazi', 'Cirenije je morao otići, ali je obećao da će se uvijek brinuti za njih.', 'Cyrenius in his red cloak says goodbye at the gate, putting a hand on Joseph\'s shoulder; his soldiers and horses wait.', []],
      ['Pismo kralju', 'Cirenije je saznao da je kralj Herod učinio mnogo zla. Napisao mu je strogo pismo: „Prestani činiti zlo!“', 'Cyrenius writing an important letter at his desk with a quill, looking serious and determined; a messenger waits.', []],
      ['Pravedni sudac', 'Herodov upravitelj Maronije Pilla morao je doći pred Cirenija. Priznao je istinu, a Cirenije mu je pravedno sudio.', 'In a Roman hall, Cyrenius sits on a judge\'s chair; an older grey-haired official Maronius Pilla in an ornate toga bows his head, admitting the truth.', []],
    ],
    kviz: [
      ['Što je obitelj učinila u novom domu?', ['Zahvalila Bogu', 'Pobjegla', 'Zaspala'], 0],
      ['Kome je Cirenije pisao strogo pismo?', ['Kralju Herodu', 'Mariji', 'Mudracima'], 0],
    ],
  },
  9: {
    isus: 'dojence',
    scene: [
      ['Cirenije dolazi', 'Cirenije je došao u Ostrazinu s mnogo vojnika. Josip i Marija su se najprije uplašili.', 'A Roman parade with soldiers and banners in the square of Ostracine; Joseph and Mary holding baby Jesus peek nervously from the crowd; Cyrenius waves at them.', []],
      ['Gozba', 'Svi su sjeli za stol u Josipovoj kući. Bilo je mnogo smijeha i dobrih razgovora.', 'A joyful dinner at Joseph\'s house: Cyrenius, Joseph, Mary, the sons and Maronius Pilla around a table with bread, fruit and fish.', []],
      ['Mudre riječi', 'Mali Isus, iako je bio sasvim malen, progovorio je mudre riječi. Svi su se zadivili.', 'Baby Jesus on Mary\'s lap speaking, with a soft glow; everyone at the table stares in amazement, Cyrenius drops his cup.', ['sjaj']],
      ['Maronije postaje dobar', 'I Maronije Pilla bio je za stolom. Gledajući dijete, postao je blag i dobar.', 'Old Maronius Pilla in his ornate toga, his face softening into a gentle smile as baby Jesus reaches out a tiny hand to him.', []],
      ['Jakov čuva Isusa', 'Najmlađi Josipov sin Jakov čuvao je Isusa kraj kolijevke. Isus ga je volio najviše od svih.', 'James, a 13-year-old boy in a teal tunic, sits lovingly by a wooden cradle, rocking baby Jesus who smiles at him; cozy room.', []],
      ['Dva uha, jedna usta', 'Josip je naučio sinove: „Bog nam je dao dva oka i dva uha, a samo jedna usta. Više gledaj i slušaj, a manje pričaj!“', 'Joseph teaching his five sons in the courtyard, playfully pointing to his eyes and ears; the boys laugh; baby Jesus in the cradle nearby.', []],
    ],
    kviz: [
      ['Tko je čuvao malog Isusa kraj kolijevke?', ['Jakov', 'Herod', 'Kornelije'], 0],
      ['Koliko usta imamo?', ['Jedna', 'Dvoja', 'Troja'], 0],
    ],
  },
  10: {
    isus: 'dojence',
    scene: [
      ['Bdijte!', 'Navečer je mali Isus rekao: „Nemojte još spavati, dolazi oluja!“', 'Evening in Joseph\'s house; baby Jesus in the cradle raises a tiny hand; the family listens in surprise; dark clouds gather outside the window.', []],
      ['Oluja', 'Puhao je strašan vjetar. Kuće su se tresle, a svi su se bojali. Samo je Isus mirno spavao.', 'A wild storm outside, palm trees bending in the wind; inside, the family huddles together while baby Jesus sleeps peacefully in a soft glow.', ['sjaj']],
      ['Oluje su potrebne', 'Isus se probudio i rekao: „Ne bojte se. I oluje su potrebne — čiste zrak i zemlju.“', 'Baby Jesus awake in Mary\'s arms speaking calmly; the family\'s faces relax; through the window the storm is less frightening.', ['sjaj']],
      ['Spašavanje', 'Ujutro su Cirenije i ljudi tražili one koje je oluja zatrpala. Uz Isusovu pomoć mnogi su spašeni.', 'Morning after the storm: Cyrenius and townspeople pull people safely from fallen stones; rescued people hug; sunlight breaks through the clouds.', []],
      ['Mač i pastirski štap', 'Cirenije je htio baciti svoj mač. Isus mu je rekao: „Neka tvoj mač bude kao pastirski štap — da štitiš slabe.“', 'Cyrenius holding his sword, about to throw it away; baby Jesus in Mary\'s arms speaks to him; Cyrenius listens thoughtfully.', []],
      ['Grad je opet živ', 'Nakon oluje grad je bio čist i svjež. Ljudi su zahvaljivali Bogu.', 'The town of Ostracine fresh and clean after the storm, people smiling, cleaning streets, a rainbow over the sea.', []],
    ],
    kviz: [
      ['Tko je mirno spavao za vrijeme oluje?', ['Mali Isus', 'Cirenije', 'Svi vojnici'], 0],
      ['Što se pojavilo nakon oluje?', ['Duga', 'Snijeg', 'Komet'], 0],
    ],
  },
  11: {
    isus: 'dojence',
    scene: [
      ['Isus i Jakov', 'Isus se igrao s Jakovom i čupkao ga za kosu. „Koje volim, njih i zadirkujem!“ smijao se.', 'Baby Jesus playfully pulling James\'s curly hair; James laughs; the family smiles; cozy evening room.', []],
      ['I mene!', 'Cirenije je rekao: „I mene počupkaj!“ Svi su se glasno nasmijali.', 'Big Roman governor Cyrenius bends down so baby Jesus can tug his hair; everyone laughs warmly around them.', []],
      ['Marija pamti', 'Marija je sve Isusove riječi čuvala u svom srcu.', 'Mary sitting quietly by the window holding sleeping baby Jesus, hand on her heart, thoughtful and peaceful, moonlight.', ['zvijezde']],
      ['Stara priča', 'Uz večeru su pričali stare priče o tome kako je nastao grad Ostrazina.', 'Evening at the table; an old priest tells a story; above them a dreamy picture of ancient builders making the town by the sea.', []],
      ['Ne brinite', 'Josip je rekao: „Ne brinite za sutra. Bog se brine za nas.“', 'Joseph speaking gently to Cyrenius and the family, pointing up to the starry sky through an open door.', ['zvijezde']],
      ['Večernja pjesma', 'Marija se molila, a Josip i sinovi pjevali su zahvalnu pjesmu.', 'Mary praying by the cradle while Joseph and his sons sing together with joyful faces; candlelight.', ['sjaj']],
    ],
    kviz: [
      ['Koga je Isus čupkao za kosu?', ['Jakova', 'Lava', 'Mudraca'], 0],
      ['Gdje je Marija čuvala Isusove riječi?', ['U srcu', 'U škrinji', 'U knjizi'], 0],
    ],
  },
  12: {
    isus: 'dojence',
    scene: [
      ['Zlatno jutro', 'Rano ujutro Josip i sinovi otišli su raditi u polje.', 'Golden morning in the fields near Ostracine; Joseph and his five sons working with hoes and baskets; birds flying.', []],
      ['Zmija!', 'Joela je u polju ugrizla zmija i pao je. Braća su ga brzo odnijela kući.', 'In the field, the brothers carefully carry Joel home; a small snake slithers away in the grass; Joseph hurries ahead.', []],
      ['Isus pomaže', 'Mali Isus je rekao: „Ne plačite.“ Dotaknuo je Joela, i on je ustao zdrav!', 'Inside the house, baby Jesus touches Joel with a tiny glowing hand; Joel sits up healthy and smiling; Mary and the brothers rejoice.', ['sjaj']],
      ['Najbolji dar', 'Josip je htio Bogu prinijeti žrtvu. Isus je rekao: „Bogu je najdraži dar dobro i zahvalno srce.“', 'Joseph holding a lamb; baby Jesus in Mary\'s arms shakes his head kindly and points to Joseph\'s heart; warm light.', []],
      ['Doručak', 'Za doručkom su trojica poganskih svećenika slušala da je ljubav najljepša molitva.', 'Breakfast table in the courtyard; three Egyptian priests with shaved heads and white robes listen curiously to Joseph; bread and figs.', []],
      ['Hram u srcu', 'Isus je rekao: „Najljepši hram za Boga je tvoje srce.“', 'Baby Jesus speaking; a dreamy glowing little temple appears inside a big heart shape above the listening priests.', ['sjaj']],
    ],
    kviz: [
      ['Koga je ugrizla zmija?', ['Joela', 'Josipa', 'Cirenija'], 0],
      ['Koji dar je Bogu najdraži?', ['Dobro srce', 'Zlato', 'Kolač'], 0],
    ],
  },
  13: {
    isus: 'dojence',
    scene: [
      ['Slijepa djevojka', 'Pred kućom je sjedila slijepa djevojka i prosila. Sanjala je da će je izliječiti voda u kojoj se kupao mali Isus.', 'A poor young blind woman with auburn hair in a worn grey cloak sits begging by the gate of Joseph\'s house, eyes closed, hopeful face.', []],
      ['Progledala je!', 'Marija joj je dala te vode. Djevojka je umila oči i — progledala! Prvi put je vidjela sunce i cvijeće.', 'The young woman splashes water on her eyes from a bowl Mary hands her, and opens her eyes in joyful amazement seeing flowers and sunshine; baby Jesus in Mary\'s arm glowing.', ['sjaj']],
      ['Mogu li ostati?', 'Djevojka se zvala Tulija. Plakala je od sreće i pitala može li ostati živjeti s njima.', 'Tullia kneeling with happy tears before Mary, asking to stay; Joseph arrives home and smiles.', []],
      ['Tulijina priča', 'Ispričala je da je davno ostala bez roditelja. Josip ju je zagrlio: „Ovdje ćeš opet naći obitelj.“', 'Joseph gently embracing Tullia like a father; the whole family around them with tears of compassion; warm evening light.', []],
      ['Nova kći', 'Josip je Tuliju primio kao svoju kćer. Pomagala je Mariji u kući.', 'Tullia, now in a clean rose-colored dress, helps Mary bake bread in the kitchen; both laughing.', []],
      ['Tulija i Isus', 'Tulija je voljela nositi malog Isusa. On joj se smiješio, a njoj je srce bilo puno radosti.', 'Tullia holding baby Jesus in the sunny garden, spinning gently; the baby laughs; flowers around.', []],
    ],
    kviz: [
      ['Kako se zvala djevojka koja je progledala?', ['Tulija', 'Marija', 'Saloma'], 0],
      ['Tko je Tuliju primio kao kćer?', ['Josip', 'Cirenije', 'Kornelije'], 0],
    ],
  },
  14: {
    isus: 'dojence',
    scene: [
      ['Cirenije upoznaje Tuliju', 'Cirenije je došao u posjet i upoznao Tuliju.', 'Cyrenius arrives at Joseph\'s house and meets Tullia in her rose dress at the door; both shy and surprised.', []],
      ['Velika tajna', 'Otkrili su nešto čudesno: Tulija je bila Cirenijeva rođakinja i prijateljica iz djetinjstva!', 'Cyrenius and Tullia recognizing each other with joy; a dreamy memory bubble shows two children playing together in Rome.', []],
      ['Prosidba', 'Cirenije je pitao Tuliju: „Hoćeš li se udati za mene?“ Mali Isus ih je blagoslovio.', 'Cyrenius kneels before Tullia holding her hand; baby Jesus in Mary\'s arms raises a tiny hand in blessing; family smiling.', ['sjaj']],
      ['Eudokija', 'Eudokija, koja je dotad živjela s Cirenijem, bila je tužna. Došla je živjeti u Josipovu kuću i tamo našla novi dom.', 'Eudokia, a young woman with a long black braid in a pale yellow dress, arrives sad at Joseph\'s house; Mary welcomes her with open arms.', []],
      ['Vjenčanje', 'Cirenije i Tulija su se vjenčali. Tulija je bila u prekrasnoj kraljevskoj haljini.', 'A joyful wedding in a Roman garden: Cyrenius in festive toga and Tullia in a splendid royal gown with a flower crown; guests throw petals.', []],
      ['Blagoslov', 'Mali Isus je blagoslovio mladence: „Volite se uvijek od srca!“ Svi su slavili.', 'The newlyweds kneel before baby Jesus who blesses them; Eudokia smiles with joyful tears; festive lamps.', ['sjaj']],
    ],
    kviz: [
      ['Tko se vjenčao?', ['Cirenije i Tulija', 'Josip i Saloma', 'Jakov i Eudokija'], 0],
      ['Gdje je Eudokija našla novi dom?', ['U Josipovoj kući', 'Na brodu', 'U Rimu'], 0],
    ],
  },
  15: {
    isus: 'dojence',
    scene: [
      ['Mladići u bijelom', 'Jednog dana u kuću su došli nepoznati mladići u bijelom. Pomagali su u svim poslovima.', 'Several mysterious young men in shining white robes helping in Joseph\'s courtyard: carrying water, feeding animals, sweeping; the family watches amazed.', []],
      ['To su anđeli!', 'Bili su to anđeli, a među njima i Gabrijel! Klanjali su se malom Isusu.', 'The young men reveal soft wings of light and kneel reverently before baby Jesus in Mary\'s arms; Mary astonished.', ['sjaj', 'andjeli']],
      ['Marija i Gabrijel', 'Marija je razgovarala s anđelom Gabrijelom, onim koji joj je davno donio radosnu vijest.', 'Mary talking happily with archangel Gabriel in the garden; he has golden wings; baby Jesus asleep in a basket nearby.', ['sjaj']],
      ['Noćni čuvari', 'Noću su razbojnici htjeli napasti kuću. Ali anđeli su stajali na straži i otjerali ih.', 'Night: glowing angels stand guard on the roof and at the gate of Joseph\'s house; shadowy robbers run away in fear into the dark.', ['zvijezde', 'sjaj']],
      ['Kupanje', 'Kad su kupali malog Isusa, anđeli su stajali okolo s poštovanjem.', 'Mary bathing baby Jesus in a wooden tub; angels in white kneel around with reverence; soft morning light.', ['sjaj']],
      ['Blistava odjeća', 'Za svadbenu gozbu anđeli su obukli odjeću koja je blistala kao sunce. Svi su zažmirili od sjaja!', 'The angels in dazzling radiant festive garments shining like the sun; the family and Cyrenius shield their eyes and laugh.', ['zrake']],
    ],
    kviz: [
      ['Tko su bili mladići u bijelom?', ['Anđeli', 'Vojnici', 'Ribari'], 0],
      ['Tko je čuvao kuću noću?', ['Anđeli', 'Psi', 'Nitko'], 0],
    ],
  },
  16: {
    isus: 'dojence',
    scene: [
      ['Pohod na brdo', 'Za Uskrs su svi pošli na sveto brdo. „Gdje sam ja, tamo je pravi Uskrs“, rekao je Isus.', 'A festive procession climbing a green hill: Cyrenius, Tullia, soldiers, Joseph with his sons, Mary carrying baby Jesus on a donkey, two angels in white leading.', []],
      ['Lavovi', 'Na putu su izašli lavovi. Dva anđela su ih umirila, i lavovi su postali mirni kao mačke.', 'Several big lions come out of the bushes; two angels in white calmly raise their hands; the lions lie down gently like house cats.', []],
      ['Zmije odlaze', 'Na vrhu brda bilo je mnogo zmija. Kad je Marija s Isusom prošla, zmije su same otišle.', 'At the top of the hill, Mary walks carrying glowing baby Jesus and small snakes slither away into the rocks; Tullia and Eudokia watch amazed.', ['sjaj']],
      ['Stari hram pada', 'Stari poganski hram bio je opasan. Srušio se, a svi su sigurno sjedili pod velikom smokvom.', 'An old crumbling pagan temple collapses into dust in the distance while everyone sits safely under a huge fig tree having a picnic.', []],
      ['Stani, oluja!', 'Došla je oluja i magla. Mali Isus je rekao: „Stani!“ — i oluja je odmah prestala.', 'Stormy fog on the hilltop; baby Jesus raises a tiny hand; the clouds part and sunlight pours down; amazed Romans.', ['zrake']],
      ['Tri lava', 'Tri lava su pošla s njima kući i postala Cirenijevi čuvari.', 'The procession walking home down the hill at sunset, three friendly lions walking beside Cyrenius like loyal guards.', []],
    ],
    kviz: [
      ['Koje životinje su postale mirne kao mačke?', ['Lavovi', 'Ovce', 'Ribe'], 0],
      ['Što je Isus rekao oluji?', ['Stani!', 'Puši jače!', 'Dođi!'], 0],
    ],
  },
  17: {
    isus: 'dojence',
    scene: [
      ['Lavovi čuvaju', 'Noću su tri lava čuvala Cirenijevu kuću.', 'Moonlit night: three majestic lions lying watchfully at the doors of Cyrenius\'s villa.', ['zvijezde']],
      ['Zli plan', 'Neki zli ljudi htjeli su nauditi Cireniju. Ali lavovi su ih zaustavili.', 'Shadowy men sneaking toward the villa freeze in fear as the three lions stand up and roar; nobody is hurt.', ['zvijezde']],
      ['Sluga se kaje', 'Jedan Cirenijev sluga im je pomagao. Sad je plakao i kajao se.', 'A young servant kneeling and crying with regret in front of Cyrenius in the morning; Joseph and Tullia nearby.', []],
      ['Ljubav je bolja', 'Josip je rekao: „Ljubav i oprost bolji su od kazne.“ I lavovi su bili nježni prema slugi.', 'Joseph speaking kindly to Cyrenius; a lion gently nuzzles the crying servant; warm light.', []],
      ['Oprošteno je', 'Cirenije je slugi oprostio i zagrlio ga kao brata.', 'Cyrenius embracing the forgiven servant like a brother; everyone smiles; the lions sit peacefully.', ['sjaj']],
      ['Gozba za siromahe', 'Cirenije je priredio veliki doručak i pozvao sve siromahe iz grada.', 'A long festive breakfast table in the villa garden full of poor people, children and elderly, eating happily; Cyrenius serves them himself.', []],
    ],
    kviz: [
      ['Tko je čuvao Cirenijevu kuću?', ['Tri lava', 'Tri psa', 'Tri mačke'], 0],
      ['Što je bolje od kazne?', ['Ljubav i oprost', 'Ljutnja', 'Bijeg'], 0],
    ],
  },
  18: {
    isus: 'dojence',
    scene: [
      ['Pravi Bog', 'Jedan rimski satnik pitao je Josipa: „Tko je pravi Bog?“ Josip mu je pričao o jednom Bogu koji voli sve ljude.', 'A curious Roman centurion with a helmet under his arm asks Joseph a question in a sunny garden; Joseph points to the sky.', []],
      ['Bolesni ozdravljaju', 'Bolesni ljudi molili su Mariju za pomoć. Marija je pokazala na Isusa — i oni su ozdravili.', 'Sick and blind people kneel before Mary; she points to baby Jesus who glows; a man opens his eyes seeing again, a woman drops her crutch.', ['sjaj']],
      ['Stari brod', 'Cirenije je imao stari, razbijeni brod. Anđeli su ga u jednoj noći popravili.', 'Night in the harbor: angels in white glowing light repairing an old broken ship, boards flying into place.', ['zvijezde', 'sjaj']],
      ['Kao nov!', 'Ujutro je u luci stajao prekrasan brod, kao nov! Cirenije nije mogao vjerovati.', 'Morning in the harbor: a beautiful shiny sailing ship; Cyrenius gapes in amazement; Joseph smiles; seagulls.', []],
      ['Ručak za siromahe', 'Isus je rekao: „Činite dobro siromasima!“ Satnik je doveo sve siromašne iz grada na ručak.', 'The centurion leads a crowd of poor people into the governor\'s palace for lunch; tables full of food; children cheering.', []],
      ['Zbogom!', 'Cirenije je otplovio novim brodom, a svi su mu mahali s obale.', 'The beautiful ship sails away at sunset; the holy family and friends wave from the shore.', []],
    ],
    kviz: [
      ['Tko je popravio brod?', ['Anđeli', 'Lavovi', 'Ribe'], 0],
      ['Koga je satnik doveo na ručak?', ['Siromahe', 'Kraljeve', 'Lavove'], 0],
    ],
  },
  19: {
    isus: 'malisan',
    scene: [
      ['Isus i Jakov', 'Isus je najviše volio biti s Jakovom. Zajedno su se igrali i smijali.', 'Toddler Jesus and his big brother James playing together in the garden, James giving him a piggyback ride, both laughing.', []],
      ['Anđeli i životinje', 'Anđeli su tajno hranili i čistili Josipove životinje. Krave i ovce bile su sretne.', 'Early morning in the stable: gentle angels secretly feed and brush the cows, sheep and donkey; the animals look content.', ['sjaj']],
      ['Isus šuti', 'Jednog dana mali Isus prestao je govoriti. Marija i Josip su se zabrinuli.', 'Mary and Joseph look worried at toddler Jesus who just smiles quietly and holds a finger to his lips.', []],
      ['Jakov iscjeljuje', 'Došao je slijepi čovjek. Jakov je puhnuo u njegove oči, i on je progledao!', 'James gently blows on the eyes of a blind old man, who opens his eyes in wonder; toddler Jesus watches smiling.', ['sjaj']],
      ['Osmero djece', 'Iz Tira je stiglo osmero siromašne djece. Marija im je postala učiteljica.', 'Mary teaching eight children of different ages under a palm tree, drawing letters in the sand; toddler Jesus sits among them.', []],
      ['Mirna godina', 'Prošla je jedna mirna, sretna godina. Isus je rastao kao veseli dječačić.', 'A peaceful sunny day at Joseph\'s home: toddler Jesus running after a butterfly in the garden, family working and smiling.', []],
    ],
    kviz: [
      ['S kim se Isus najviše volio igrati?', ['S Jakovom', 'S lavom', 'S carem'], 0],
      ['Tko je postao učiteljica osmero djece?', ['Marija', 'Tulija', 'Saloma'], 0],
    ],
  },
  20: {
    isus: 'malisan',
    scene: [
      ['Ribar Jonatan', 'Jakov je s Isusom posjetio ribara Jonatana — velikog, snažnog čovjeka dobrog srca.', 'James and toddler Jesus visit big strong fisherman Jonathan at his hut by the sea; nets drying; boats on the beach.', []],
      ['Težak i lagan', 'Jonatan je nosio Isusa. Najprije je bio težak kao planina, a onda lagan kao pero!', 'Big Jonathan carrying toddler Jesus on his shoulders, surprised as the child suddenly feels light as a feather; feathers floating playfully.', []],
      ['Stari prijatelji', 'Jonatan je bio Josipov prijatelj iz mladosti. Zagrlili su se i radovali.', 'Joseph and Jonathan embracing joyfully as old friends in Joseph\'s courtyard; the family smiling.', []],
      ['Kruh i med', 'Navečer na brežuljku Jakov je hranio Isusa kruhom, maslacem i medom.', 'Evening on a small hill: James feeding toddler Jesus bread with butter and honey from a little pot; Mary smiling; sunset over the sea.', []],
      ['Zemlja je okrugla', 'Gledali su pun mjesec. Isus im je objasnio da je Zemlja okrugla kao lopta! Jonatan se jako čudio.', 'Night on the hill under a huge full moon; toddler Jesus holds up a round ball to explain; Jonathan and Joseph listen amazed.', ['zvijezde']],
      ['Spašavanje na moru', 'Jonatan je isplovio na more i spasio ljude s broda koji je tonuo. Među njima je bio — Cirenije!', 'Jonathan in his fishing boat on rough waves pulling shipwrecked people aboard; among them a wet Cyrenius in a red cloak.', []],
    ],
    kviz: [
      ['Čime se bavio Jonatan?', ['Bio je ribar', 'Bio je kralj', 'Bio je pastir'], 0],
      ['Kakvog je oblika Zemlja?', ['Okrugla kao lopta', 'Ravna kao stol', 'Kao kocka'], 0],
    ],
  },
  21: {
    isus: 'malisan',
    scene: [
      ['Opet zajedno', 'Cirenije je opet došao k Josipu. Mali Isus mu je potrčao u zagrljaj.', 'Toddler Jesus running joyfully into the open arms of Cyrenius at the garden gate; family smiling.', []],
      ['Sjenica', 'Svi su sjedili u sjenici na brežuljku. Josip je pričao kako Bog vodi svoju djecu i kroz oluje.', 'Everyone sitting in a vine-covered arbor on a hill overlooking the sea, listening to Joseph telling a story.', []],
      ['Kako moliti', 'Isus ih je naučio: „Najljepša molitva je ljubav u srcu.“', 'Toddler Jesus sitting on Cyrenius\'s knee, touching his chest over his heart; Cyrenius listens deeply moved.', ['sjaj']],
      ['Dječak Siksto', 'Mali Siksto, jedan od osmero djece, održao je predavanje o Zemlji.', 'A small serious boy named Sixtus standing on a stool explaining with a pointer; children and adults listen and smile.', []],
      ['Globus', 'Siksto je Ciriniju poklonio globus — okruglu Zemlju koju možeš vrtjeti. Isus je rekao: „Tako je, Zemlja je okrugla!“', 'Sixtus proudly gives Cyrenius a handmade wooden globe; toddler Jesus claps happily.', []],
      ['Cirenijeva radost', 'Cirenije je bio presretan s darom. Pokazivao ga je svima.', 'Cyrenius spinning the globe and showing it excitedly to soldiers and Tullia; everyone laughs.', []],
    ],
    kviz: [
      ['Što je Siksto poklonio Ciriniju?', ['Globus', 'Mač', 'Brod'], 0],
      ['Koja je najljepša molitva?', ['Ljubav u srcu', 'Najglasnija', 'Najduža'], 0],
    ],
  },
  22: {
    isus: 'malisan',
    scene: [
      ['Igraj se sa mnom!', 'Mali Isus je pozvao Cirenija: „Dođi, igraj se sa mnom!“', 'Toddler Jesus pulling Cyrenius by his red cloak toward the garden to play; Mary and Maronius laugh.', []],
      ['Utrka', 'Isus i Cirenije su se utrkivali. Isus je bio brži! Svi su se smijali.', 'A funny race across the meadow: tiny toddler Jesus runs ahead while big Cyrenius puffs behind; children cheering.', []],
      ['Kuglice i jamice', 'Djeca su igrala igru: bacali su kuglice u male jamice u zemlji.', 'Children and toddler Jesus kneeling around small holes in the sandy ground, throwing colorful marbles; Cyrenius joins in.', []],
      ['Ljutita djevojčica', 'Jedna djevojčica se ljutila jer nije pogodila najbolju jamicu. Isus ju je strpljivo smirio.', 'A little girl pouting with crossed arms; toddler Jesus gently offers her his hand; other children watch.', []],
      ['Svjetleća kuglica', 'Na kraju je Isus bacio svoju kuglicu — i ona je zasjala kao malo sunce!', 'Toddler Jesus\'s marble rolls into a hole and shines like a tiny sun; all the children gasp in wonder.', ['sjaj']],
      ['Kod Oca', 'Isus je rekao: „Najvažnije mjesto je ono kod Oca. Tamo smo svi zajedno.“', 'All the children and adults sit in a circle around the shining marble, holding hands, golden evening light.', ['sjaj']],
    ],
    kviz: [
      ['Tko je pobijedio u utrci?', ['Mali Isus', 'Cirenije', 'Lav'], 0],
      ['Što se dogodilo s Isusovom kuglicom?', ['Zasjala je kao sunce', 'Izgubila se', 'Pala u more'], 0],
    ],
  },
  23: {
    isus: 'malisan',
    scene: [
      ['Josipova pitanja', 'Josip je pitao Isusa: „Što će biti kad odrasteš?“', 'Joseph sitting on a bench in the evening, toddler Jesus on his knee looking up at him; stars appearing.', ['zvijezde']],
      ['Veliki put', 'Isus je rekao da će jednom iz ljubavi prema ljudima mnogo podnijeti, ali da će uskrsnuti i otvoriti vrata neba svima.', 'Toddler Jesus pointing to a dreamy vision in the sky of a radiant open gate of heaven with golden light pouring out.', ['zrake']],
      ['Marija sluša', 'Marija je ozbiljno slušala i sve čuvala u srcu.', 'Mary listening quietly with a hand on her heart, a tear of love on her cheek, toddler Jesus hugging her.', []],
      ['Jakov sluša', 'Isus je rekao Jakovu: „Ti me uvijek pažljivo slušaš. Zato te jako volim.“', 'James sitting attentively in the grass listening to toddler Jesus; a warm glow around them.', ['sjaj']],
      ['Tulija plače', 'Tulija je plakala jer je bila ljubomorna. Marija ju je utješila.', 'Mary comforting crying Tullia in her rose dress, stroking her hair, on a bench in the garden.', []],
      ['Suze radosnice', 'Isus je rekao: „Ima suza tuge i suza radosti. Suze ljubavi su najljepše.“', 'Toddler Jesus wiping a tear from Tullia\'s cheek; she begins to smile; sparkling tears like little stars.', ['sjaj']],
    ],
    kviz: [
      ['Koje su suze najljepše?', ['Suze ljubavi', 'Suze ljutnje', 'Nema lijepih suza'], 0],
      ['Tko je utješio Tuliju?', ['Marija', 'Lav', 'Kornelije'], 0],
    ],
  },
  24: {
    isus: 'malisan',
    scene: [
      ['Ne bojte se', 'Navečer je Isus rekao: „Noćas će biti oluja, ali ne bojte se.“', 'Evening, dark clouds over the sea; toddler Jesus speaks calmly to the family gathered by the lamp.', []],
      ['Eudokija se boji', 'Eudokija se jako bojala. Ali rekla je Isusu: „Gdje god ti budeš, ti ćeš me zaštititi.“', 'Eudokia with her black braid holding toddler Jesus tightly, scared but trusting; lightning outside the window.', []],
      ['Grmljavina', 'Bila je strašna oluja s gromovima. U daljini su zavijale divlje zvijeri.', 'A dramatic night storm with lightning over the house; distant wild animals howling on the hills (not too scary, children\'s book style).', []],
      ['Oluja prestaje', 'Josip se ljutio na oluju. Isus ga je blago ukorio, i oluja je prestala.', 'Toddler Jesus raising a calm hand at the window; the storm clouds break apart revealing stars; Joseph looks surprised.', ['zvijezde']],
      ['Zašto oluja?', 'Ujutro su saznali: oluja je otjerala razbojnike koji su htjeli napasti kuću.', 'Morning: villagers point to the hills where robbers\' tents are blown away; Joseph and Cyrenius understand.', []],
      ['Oko vatre', 'Isus je tri puta obišao vatru i Ciriniju rekao mudre riječi o budućnosti.', 'Toddler Jesus walking around a small campfire at dawn; Cyrenius and the family watch in quiet wonder.', ['sjaj']],
    ],
    kviz: [
      ['Što je oluja otjerala?', ['Razbojnike', 'Ovce', 'Brodove'], 0],
      ['Tko je smirio oluju?', ['Isus', 'Cirenije', 'Joel'], 0],
    ],
  },
  25: {
    isus: 'malisan',
    scene: [
      ['Riblji ručak', 'Isus je bio jako gladan. Svi su zajedno jeli ukusnu ribu.', 'The family and Cyrenius eating a delicious fish lunch at the table; toddler Jesus happily munching.', []],
      ['Zaboravljena molitva', 'Jednom su zaboravili moliti prije jela. Isus i Jakov su ustali i izašli van.', 'Toddler Jesus and James walking out of the door holding hands while the family at the table looks surprised.', []],
      ['Gdje je Isus?', 'Josip i sinovi tražili su Isusa posvuda.', 'Joseph and his sons searching around the house, fields and garden, calling out; sunset.', []],
      ['Stol na brdu', 'Našli su ga na brdu, kraj stola s kruhom i vinom. „Prava je molitva ljubav prema meni“, rekao je Isus.', 'On a hilltop, toddler Jesus and James beside a simple table made from a cedar beam, with bread, wine and food; Joseph arrives breathless and amazed.', ['sjaj']],
      ['Teška greda', 'Josip je nosio tešku gredu od cedra. Isus mu je rekao kako ljubav pomaže nositi teške stvari.', 'Joseph carrying a heavy cedar beam on his shoulder down the hill; toddler Jesus walks beside him encouraging him.', []],
      ['Jonatanove suze', 'Ribar Jonatan je plakao od ljubavi prema Isusu. „Ljubav u srcu čini čovjeka svetim“, rekao je Isus.', 'Big fisherman Jonathan kneeling with tears of love, toddler Jesus hugging his neck; warm glow.', ['sjaj']],
    ],
    kviz: [
      ['Gdje su našli Isusa?', ['Na brdu', 'U moru', 'U Rimu'], 0],
      ['Što je prava molitva?', ['Ljubav', 'Vika', 'Šutnja za stolom'], 0],
    ],
  },
  26: {
    isus: 'malisan',
    scene: [
      ['Komet', 'Jedne večeri na nebu se pojavio komet s dugim, svijetlim repom.', 'Night sky over the town with a bright comet with a long glowing tail; the family on the roof terrace looking up.', ['zvijezde']],
      ['Ljudi se boje', 'Ljudi su se bojali: „Komet donosi nesreću!“', 'Townspeople in the street pointing at the comet, looking worried and whispering.', ['zvijezde']],
      ['Zdjelica mlijeka', 'Isus je uzeo zdjelicu mlijeka i pokazao kako izgleda komet.', 'Toddler Jesus demonstrating with a bowl of milk and a spoon making a swirl with a tail; Cyrenius and Joseph lean in curiously.', []],
      ['Ne treba se bojati', 'Objasnio je da je komet samo zvijezda lutalica s repom od svjetla. Ne treba ga se bojati.', 'Children and adults smiling up at the comet now, no longer afraid; toddler Jesus pointing up.', ['zvijezde']],
      ['Divimo se', '„Bog nam je dao da se divimo, a ne da sve istražujemo do kraja“, rekao je Isus.', 'Everyone lying on blankets on the roof gazing at the starry sky in wonder.', ['zvijezde']],
      ['Laku noć', 'Svi su mirno legli spavati, a komet je tiho svijetlio na nebu.', 'Peaceful night: the house asleep under the stars and the gentle comet; a cat on the roof.', ['zvijezde']],
    ],
    kviz: [
      ['Što ima komet?', ['Dugi svijetli rep', 'Kotače', 'Krila'], 0],
      ['Čime je Isus pokazao komet?', ['Zdjelicom mlijeka', 'Kamenom', 'Lopatom'], 0],
    ],
  },
  27: {
    isus: 'malisan',
    scene: [
      ['Prazna smočnica', 'Jednog jutra Josip je otvorio smočnicu — a ona prazna! Što će jesti?', 'Joseph opening an empty pantry with empty jars and baskets, scratching his head worriedly; morning light.', []],
      ['Jonatan stiže', 'Baš tada stigao je Jonatan s velikom košarom ribe! Bog se pobrinuo.', 'Jonathan arriving at the door with huge baskets full of fresh fish, grinning; Joseph overjoyed.', []],
      ['Veseli doručak', 'Svi su sjeli za stol. Mali Isus se šalio s Cirenijem.', 'A cheerful breakfast; toddler Jesus playfully feeding Cyrenius a bite; everyone laughing.', []],
      ['Cirenijev dar', 'Cirenije je donio darove i zahvalio Josipu na svemu.', 'Cyrenius presenting gifts (fabrics, tools, a basket of fruit) to Joseph and Mary with a bow.', []],
      ['Ne brini', 'Josip se brinuo da će mu netko ukrasti novac. Isus mu je rekao: „Ne brini, Bog nas čuva.“', 'Joseph anxiously holding a small wooden money chest; toddler Jesus pats his hand reassuringly.', []],
      ['Pomažemo jedni drugima', 'Jonatan je pomagao Josipu, a Josip Jonatanu. Tako su svi bili sretni.', 'Joseph and Jonathan working together repairing a boat and nets on the beach, smiling; children play nearby.', []],
    ],
    kviz: [
      ['Što je Jonatan donio?', ['Ribu', 'Kamenje', 'Pijesak'], 0],
      ['Tko se brine za nas?', ['Bog', 'Nitko', 'Samo car'], 0],
    ],
  },
  28: {
    isus: 'malisan',
    scene: [
      ['Važni gosti', 'U Josipovu kuću došli su važni gosti iz grada.', 'Important city officials in fancy robes arriving at Joseph\'s modest house; Cyrenius welcomes them.', []],
      ['Najbolje za goste', 'Isus je primijetio da je stol siromašan. Rekao je da gosti trebaju dobiti najbolje.', 'Toddler Jesus pointing at a simple table, then Mary and the sons bringing more food and the best fish.', []],
      ['Zli jezici', 'Neki zavidni susjedi govorili su ružne stvari o Josipu.', 'Two jealous neighbors whispering and frowning behind a wall while looking at Joseph\'s house.', []],
      ['Požar', 'Noću je u gradu izbio veliki požar.', 'Night: a big fire glowing in part of the town in the distance; people running with buckets (not frightening).', []],
      ['Pomoć svima', 'Josip i Cirenije pomogli su svima koji su ostali bez kuće — čak i onima koji su govorili ružno.', 'Morning: Joseph and Cyrenius handing out blankets and bread to families who lost their homes, including the two neighbors who look ashamed and grateful.', []],
      ['Večera kod Jonatana', 'Navečer su svi otišli Jonatanu na večeru. Bili su umorni, ali sretni što su pomogli.', 'Cozy evening dinner in Jonathan\'s fisherman hut with lanterns, everyone tired but smiling.', []],
    ],
    kviz: [
      ['Kome su Josip i Cirenije pomogli?', ['Svima', 'Samo prijateljima', 'Nikome'], 0],
      ['Kod koga su išli na večeru?', ['Kod Jonatana', 'Kod Heroda', 'Kod cara'], 0],
    ],
  },
  29: {
    isus: 'malisan',
    scene: [
      ['Brod je spreman', 'Cirenije je spremio brod za put kući.', 'Cyrenius\'s ship being loaded in the harbor; sailors carry barrels; Cyrenius gives orders.', []],
      ['Ne zaboravi globus', 'Jakov ga je podsjetio da ne zaboravi svoj globus.', 'James running to Cyrenius holding the wooden globe; Cyrenius laughs and takes it.', []],
      ['Tri dječaka', 'Cirenije je sa sobom poveo tri dječaka da im bude otac.', 'Cyrenius holding the hands of three happy boys walking up the ship plank.', []],
      ['Blagoslov', 'Cirenije je kleknuo, a mali Isus ga je blagoslovio: „Gdje je tvoje srce, tamo je tvoje blago.“', 'Cyrenius kneeling on the pier; toddler Jesus places his little hand on his head in blessing; soft glow.', ['sjaj']],
      ['Zagrljaj', 'Josip i Cirenije su se zagrlili. „Uvijek ćemo biti zajedno u ljubavi“, rekao je Isus.', 'Joseph and Cyrenius in a heartfelt goodbye hug; Mary holding toddler Jesus, both smiling with tears.', []],
      ['Brod odlazi', 'Brod je otplovio, a obitelj je mahala s obale dok se nije izgubio iza obzora.', 'The ship sailing into the sunset; the holy family and Jonathan waving from the shore.', []],
    ],
    kviz: [
      ['Koliko je dječaka Cirenije poveo?', ['Tri', 'Deset', 'Nijednog'], 0],
      ['Što je Jakov podsjetio Cirenija da ponese?', ['Globus', 'Lava', 'Kuću'], 0],
    ],
  },
  30: {
    isus: 'malisan',
    scene: [
      ['Spašeni brod', 'Josip i Jonatan su rano ujutro ribarili i spasili jedan brod u opasnosti.', 'Dawn at sea: Joseph and Jonathan in a fishing boat throwing a rope to a ship in trouble on the rocks.', []],
      ['Puna mreža', 'Isus je rekao: „Bacite mrežu!“ — i mreža je bila puna riba.', 'Toddler Jesus on the beach pointing; Jonathan pulls a net overflowing with shiny fish; everyone amazed.', []],
      ['Pokradena kuća', 'Kad su se vratili, kuća je bila prazna. Lopovi su ukrali odjeću!', 'The family coming home to find empty wardrobes and open doors; Joseph looks shocked.', []],
      ['Jonatan pomaže', 'Marija je plakala. Jonatan ju je utješio i donio im novu odjeću.', 'Jonathan arriving with arms full of new clothes and fabrics for Mary who smiles through tears.', []],
      ['Lopovi se vraćaju', 'Lopovi su se vratili, uplašeni i tužni. Isus im je govorio, i oni su vratili sve što su uzeli.', 'Three sorry-looking thieves kneeling at Joseph\'s door returning bundles of clothes; toddler Jesus speaks to them gently.', []],
      ['Marijina dobrota', 'Marija je oprostila lopovima i dala im jesti. Isus je rekao: „Mama, ti si tako lijepa jer voliš kao Bog.“', 'Mary kindly serving bread and soup to the former thieves at the table; toddler Jesus hugs Mary; warm glow.', ['sjaj']],
    ],
    kviz: [
      ['Što su lopovi ukrali?', ['Odjeću', 'Lavove', 'Brod'], 0],
      ['Što je Marija učinila lopovima?', ['Oprostila im je', 'Vikala je', 'Pobjegla je'], 0],
    ],
  },
  31: {
    isus: 'dijete',
    scene: [
      ['Anđeo javlja', 'Anđeo je javio Josipu: „Herod više nije živ. Vratite se kući!“', 'Night: an angel appears to sleeping Joseph in a glow, pointing north; Mary asleep beside little Jesus.', ['zvijezde', 'sjaj']],
      ['Oproštaj s Egiptom', 'Josip je dao kuću Jonatanu i oprostio se od Egipta.', 'Joseph handing the house key to Jonathan; the packed donkey and cart; tears and hugs; palm trees.', []],
      ['Dug put', 'Putovali su dugo, preko pustinje, natrag u zemlju Izrael.', 'The holy family travelling through the desert with donkey and cart, little Jesus riding on the donkey with Mary, sunset dunes.', []],
      ['Saloma i Kornelije', 'Kod Nazareta, na trijemu svoje kuće, sjedili su Saloma i Kornelije. Ugledali su malu karavanu...', 'Salome and Cornelius sitting on the porch of a house near Nazareth, looking curiously at a small caravan approaching in the distance.', []],
      ['Dobro došli kući!', 'Prepoznali su obitelj! Grlili su se i plakali od radosti.', 'Joyful reunion: Salome and Cornelius embracing Joseph, Mary and little Jesus; the sons cheering.', []],
      ['Najdraže jelo', 'Saloma ih je pozvala na doručak i spremila Isusovo najdraže jelo. Isus je bio presretan.', 'Salome serving a big breakfast; little Jesus happily eating his favorite dish of honey and bread; everyone smiling.', []],
    ],
    kviz: [
      ['Tko je javio Josipu da se vrate?', ['Anđeo', 'Car', 'Ribar'], 0],
      ['Tko ih je dočekao kod Nazareta?', ['Saloma i Kornelije', 'Herod', 'Mudraci'], 0],
    ],
  },
  32: {
    isus: 'dijete',
    scene: [
      ['Zemlja drhti', 'Kad je Isus zakoračio, zemlja je zadrhtala. Josip i Marija su se uplašili.', 'Little Jesus stepping on the ground and small cracks and shaking around him; Joseph and Mary startled; dust.', []],
      ['Prijatelj liječnik', 'U gradu ih je dočekao Josipov prijatelj, liječnik.', 'A friendly doctor with a satchel of herbs welcoming the holy family into his house.', []],
      ['Bolesna djevojčica', 'Liječnik je imao bolesnu djevojčicu koja nije mogla hodati. Ona je jako vjerovala.', 'A little girl lying on a cot, unable to walk, but smiling hopefully at little Jesus.', []],
      ['Ustani!', 'Isus joj je rekao: „Ustani!“ — i djevojčica je ustala i potrčala!', 'The little girl jumping off the cot and running joyfully; little Jesus smiling; the doctor amazed.', ['sjaj']],
      ['Učitelj Dumas', 'Posjetili su učitelja Dumasa i njegovu školu. Isus se igrao s djecom.', 'A schoolyard with a kind teacher named Dumas; little Jesus playing with schoolchildren.', []],
      ['Kući u Nazaret', 'Vratili su se kući u Nazaret, a djevojčica je sada živjela s njima.', 'The family walking home to Nazareth at sunset, the healed girl holding Mary\'s hand and skipping.', []],
    ],
    kviz: [
      ['Što je djevojčica učinila kad je Isus rekao „Ustani!“?', ['Potrčala je', 'Zaspala je', 'Zaplakala je'], 0],
      ['Kako se zvao učitelj?', ['Dumas', 'Herod', 'Joel'], 0],
    ],
  },
  33: {
    isus: 'djecak',
    scene: [
      ['Jonatan stiže', 'Iz Egipta je došao Jonatan i postao ribar na Galilejskom moru.', 'Jonathan arriving in Nazareth with his bags, hugging Joseph; little 5-year-old Jesus jumping with joy.', []],
      ['Ptice od gline', 'Petogodišnji Isus igrao se na potoku. Napravio je dvanaest ptičica od gline.', 'Five-year-old Jesus kneeling by a little stream, shaping twelve small clay sparrows in a row; sunshine.', []],
      ['Letite!', 'Isus je pljesnuo rukama: „Letite!“ — i ptičice su oživjele i odletjele!', 'Five-year-old Jesus clapping his hands as twelve sparrows come alive and fly up into the sky; amazed children nearby.', []],
      ['Voda u plaštu', 'Isus je slučajno razbio Marijin vrč. Ali donio je mami vodu u svom malom crvenom plaštu!', 'Six-year-old Jesus carrying water in his small red cloak without spilling, smiling at Mary; a broken jug on the ground.', ['sjaj']],
      ['Žito za sve', 'Bila je glad. Isus je sam posijao sjeme, i izraslo je mnogo žita za sve.', 'Eight-year-old Jesus sowing seeds in a field; behind him a golden wheat field growing tall; Joseph amazed.', []],
      ['Isus u školi', 'Isus je otišao u školu. Znao je čitati i objašnjavati Sveto pismo bolje od učitelja!', 'Ten-year-old Jesus reading from a scroll in a small school; the teacher listens amazed.', []],
      ['Jakov i zmija', 'Kad su skupljali drva, Jakova je ugrizla zmija. Isus je puhnuo na ranu, i Jakov je ozdravio.', 'Eleven-year-old Jesus blowing gently on James\'s hand in the forest; bundles of firewood; James smiling, healed.', ['sjaj']],
      ['Isus u Hramu', 'Kad mu je bilo dvanaest godina, Isus je ostao u Hramu i razgovarao s učiteljima. Svi su se čudili njegovoj mudrosti. KRAJ', 'Twelve-year-old Jesus sitting among old teachers in the Temple of Jerusalem, speaking wisely; the teachers amazed; Mary and Joseph arriving at the door, relieved.', ['zrake']],
    ],
    kviz: [
      ['Od čega je Isus napravio ptičice?', ['Od gline', 'Od papira', 'Od kamena'], 0],
      ['U čemu je Isus donio vodu?', ['U plaštu', 'U šeširu', 'U cipeli'], 0],
      ['Gdje je Isus razgovarao s učiteljima s dvanaest godina?', ['U Hramu', 'Na brodu', 'U špilji'], 0],
    ],
  },
};
