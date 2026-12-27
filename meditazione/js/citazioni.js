// Le frasi, nell'ordine in cui l'app le consegna: una per ogni giorno di pratica.
// id: non cambiarlo mai (il calendario lo ricorda). Si possono aggiungere frasi in fondo.
// fonte: pagina su cui il testo è stato controllato.
const CITAZIONI = [
{id:"teeteto",t:"Il dio mi costringe a fare da levatrice, ma mi ha sempre impedito di generare.",a:"Socrate, in Platone",o:"Teeteto, 150c",tr:"Filosofia greca",fonte:"https://atlas.perseus.tufts.edu/library/passage/urn:cts:greekLit:tlg0059.tlg006.perseus-eng2:147-151/text"},
{id:"mose",t:"Va’, siediti nella tua cella, e la tua cella ti insegnerà ogni cosa.",a:"Abba Mosè",o:"Detti dei Padri del deserto",tr:"Cristianesimo del deserto",fonte:"https://renovare.org/articles/desert-cell-and-tomb"},
{id:"bahiya",t:"In ciò che vedi ci sia solo ciò che è visto. In ciò che ascolti, solo ciò che è ascoltato.",a:"Il Buddha a Bāhiya",o:"Udāna 1.10",tr:"Buddhismo delle origini",fonte:"https://accesstoinsight.org/tipitaka/kn/ud/ud.1.10.irel.html"},
{id:"tommaso42",t:"Siate di passaggio.",a:"Vangelo di Tommaso",o:"Detto 42",tr:"Cristianesimo apocrifo",fonte:"https://sacred-texts.com/chr/thomas.htm"},
{id:"tao11",t:"Trenta raggi convergono in un mozzo, ma è dal vuoto al centro che dipende l’uso della ruota.",a:"Laozi",o:"Daodejing, 11",tr:"Taoismo",fonte:"https://gutenberg.org/cache/epub/216/pg216-images.html"},
{id:"rosa",t:"La rosa è senza perché: fiorisce perché fiorisce. A sé non bada, non chiede se qualcuno la guarda.",a:"Angelus Silesius",o:"Il pellegrino cherubico, I 289",tr:"Mistica barocca",fonte:"https://www.upf.edu/en/web/cercca/cherub/textos"},
{id:"weil",t:"L’attenzione assolutamente senza mescolanza è preghiera.",a:"Simone Weil",o:"L’ombra e la grazia",tr:"Mistica del Novecento",fonte:"https://www.themarginalian.org/2015/08/19/simone-weil-attention-gravity-and-grace/"},
{id:"issa",t:"Mondo di rugiada, è un mondo di rugiada. Eppure, eppure.",a:"Kobayashi Issa",o:"Haiku, 1817-1820",tr:"Buddhismo della Terra Pura",fonte:"https://luminousemptiness.co.uk/this-world-of-dew-issa/"},
{id:"kena",t:"Non lo comprende chi lo comprende. Lo comprende chi non lo comprende.",a:"Kena Upaniṣad",o:"II, 3",tr:"Induismo",fonte:"https://sacred-texts.com/hin/sbe01/sbe01177.htm"},
{id:"elia",t:"Dopo il fuoco, una voce di silenzio sottile.",a:"Primo libro dei Re",o:"19, 12, resa letterale",tr:"Bibbia ebraica",fonte:"https://www.avvenire.it/agora/cultura/ravasi-quando-dio-tace-e-il-mistero-della-parola_66295"},
{id:"linji",t:"Vai di corpo, piscia, vestiti, mangia il tuo riso e, se sei stanco, sdraiati. Gli stolti rideranno di me, ma chi è saggio capirà.",a:"Linji Yixuan",o:"Raccolta di Linji, 13",tr:"Buddhismo Chan",fonte:"https://terebess.hu/zen/Lin-chi.pdf"},
{id:"cruz",t:"Per arrivare a ciò che non sai, devi passare per dove non sai.",a:"Giovanni della Croce",o:"Salita del monte Carmelo, I 13, 11",tr:"Mistica carmelitana",fonte:"https://selfdefinition.org/christian/espanol-San-Juan-de-la-Cruz-Subida-del-Monte-Carmelo%20.pdf"},
{id:"dogen",t:"Studiare il sé è dimenticare il sé. Dimenticare il sé è essere confermati da tutte le cose.",a:"Eihei Dōgen",o:"Genjōkōan",tr:"Buddhismo Zen",fonte:"https://pages.uoregon.edu/munno/OregonCourses/REL407F14/Genjokoan.htm"},
{id:"eraclito45",t:"I confini dell’anima non li troverai, qualunque direzione tu prenda: tanto è profonda la sua misura.",a:"Eraclito",o:"Frammento B 45",tr:"Filosofia greca",fonte:"https://sourcebooks.web.fordham.edu/ancient/heraklitos-fragments.asp"},
{id:"norwich",t:"Una cosa piccola, quanto una nocciola, nel palmo della mia mano […] È tutto ciò che è creato.",a:"Giuliana di Norwich",o:"Rivelazioni dell’amore divino, 5",tr:"Mistica inglese",fonte:"https://ccel.org/ccel/julian/revelations.ii.ii.html"},
{id:"rabia",t:"Se ti adoro per paura dell’inferno, bruciami nell’inferno. Se ti adoro per speranza del paradiso, escludimi dal paradiso.",a:"Attribuita a Rābiʿa al-ʿAdawiyya",o:"Tramandata da ʿAṭṭār, Memoriale dei santi",tr:"Sufismo",fonte:"https://www.hitchhikersguidetoreligion.com/lore/rabia-two-buckets/"},
{id:"zhuangzi",t:"Le parole servono per il senso. Quando hai colto il senso, puoi dimenticare le parole.",a:"Zhuangzi",o:"Capitolo 26",tr:"Taoismo",fonte:"https://wikiwand.com/en/quotes/Zhuangzi"},
{id:"nube",t:"Con l’amore lo si può afferrare e tenere. Con il pensiero, mai.",a:"Anonimo inglese del Trecento",o:"La nube della non conoscenza, 6",tr:"Mistica inglese",fonte:"https://sacred-texts.com/chr/cou/cou11.htm"},
{id:"tao48",t:"Chi si dedica allo studio, ogni giorno aggiunge. Chi si dedica al Tao, ogni giorno toglie.",a:"Laozi",o:"Daodejing, 48",tr:"Taoismo",fonte:"https://gutenberg.org/cache/epub/216/pg216-images.html"},
{id:"avot",t:"Non spetta a te finire l’opera, ma non sei libero di abbandonarla.",a:"Rabbi Tarfon",o:"Pirkei Avot, 2:16",tr:"Ebraismo rabbinico",fonte:"https://voices.sefaria.org/sheets/7196"},
{id:"eckhart",t:"L’occhio con cui vedo Dio è lo stesso occhio con cui Dio vede me.",a:"Meister Eckhart",o:"Sermone «Qui audit me»",tr:"Mistica renana",fonte:"https://headless.org/Biographies/eckhart.htm"},
{id:"rumi",t:"Ascolta il flauto di canna, come si lamenta: racconta le separazioni.",a:"Jalāl al-Dīn Rūmī",o:"Masnavī, I 1",tr:"Sufismo",fonte:"https://dar-al-masnavi.org/n-I-0001.html"},
{id:"plotino",t:"Ritirati in te stesso e guarda […] e non smettere mai di scolpire la tua statua.",a:"Plotino",o:"Enneadi, I 6, 9",tr:"Neoplatonismo",fonte:"https://sacred-texts.com/cla/plotenn/enn069.htm"},
{id:"giuseppe",t:"Se vuoi, puoi diventare tutto fuoco.",a:"Abba Giuseppe",o:"Detti dei Padri del deserto",tr:"Cristianesimo del deserto",fonte:"https://www.ancientfaith.com/podcasts/holyfathers/if_you_would_you_could_become_all_flame"},
{id:"eraclito93",t:"Il signore il cui oracolo è a Delfi non dice e non nasconde: dà un segno.",a:"Eraclito",o:"Frammento B 93",tr:"Filosofia greca",fonte:"https://sourcebooks.web.fordham.edu/ancient/heraklitos-fragments.asp"},
{id:"tao76",t:"Alla nascita l’uomo è morbido e debole. Alla morte è duro e forte.",a:"Laozi",o:"Daodejing, 76",tr:"Taoismo",fonte:"https://gutenberg.org/cache/epub/216/pg216-images.html"},
{id:"tesoro",t:"Ero un tesoro nascosto e amai essere conosciuto.",a:"Detto divino caro ai sufi",o:"Hadith qudsi del tesoro nascosto",tr:"Sufismo",fonte:"https://en.wikipedia.org/wiki/A_Hidden_Treasure"},
{id:"tommaso113",t:"Il regno del Padre è disteso sulla terra, e gli uomini non lo vedono.",a:"Vangelo di Tommaso",o:"Detto 113",tr:"Cristianesimo apocrifo",fonte:"https://sacred-texts.com/chr/thomas.htm"},
{id:"zarathustra",t:"Ciò che è grande nell’uomo è che è un ponte e non uno scopo. Ciò che si può amare nell’uomo è che è un passaggio e un tramonto.",a:"Friedrich Nietzsche",o:"Così parlò Zarathustra, Prologo 4",tr:"Filosofia",fonte:"https://www.owleyes.org/text/thus-spake-zarathustra-a-book-for-all-and-none/read/first-part-zarathustras-prologue-iv"}
];
// Righe del manifesto e del reel: aprono la sessione.
const SOGLIA = [
"Non abbiamo una testa, quindi non possiamo giudicarti.",
"Non siamo noi a creare le cose. Le riconosciamo per quello che sono.",
"Apparteniamo a nessuna e a tutte queste tradizioni.",
"I pezzi ci sono già.",
"I protocolli agiscono sull’ineffabile."
];
