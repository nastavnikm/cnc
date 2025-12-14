import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  if (!img) {
    return {
      id: 'fallback',
      description: 'fallback image',
      imageUrl: 'https://picsum.photos/seed/fallback/800/450',
      imageHint: 'abstract',
    };
  }
  return img;
};


export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

export type Lesson = {
  id: string;
  title: string;
  category: 'G-kôd' | 'M-kôd';
  description: string;
  theory: string;
  syntax: {
    name: string;
    description: string;
  }[];
  examples: {
    title: string;
    code: string;
    explanation: string;
  }[];
  quiz: QuizQuestion[];
  visualization: ImagePlaceholder;
};

export const lessons: Lesson[] = [
  // G-Codes
  {
    id: 'g00',
    title: 'G00 - Brzi hod',
    category: 'G-kôd',
    description: 'Naučite kako koristiti G00 za brzo pozicioniranje alata bez uklanjanja materijala.',
    theory:
      'G00, poznat kao brzi hod, koristi se za pomeranje alata na željenu poziciju maksimalnom brzinom mašine. Ova naredba se ne koristi za obradu materijala (rezanje), već isključivo za brzo pozicioniranje. Putanja alata nije uvek prava linija, jer se ose (X, Z) kreću istovremeno svojim maksimalnim brzinama, pa alat stiže do krajnje tačke najbržim mogućim putem.',
    syntax: [
      { name: 'G00', description: 'Naredba za brzi hod.' },
      { name: 'X...', description: 'Apsolutna ili inkrementalna koordinata za X osu.' },
      { name: 'Z...', description: 'Apsolutna ili inkrementalna koordinata za Z osu.' },
    ],
    examples: [
      {
        title: 'Primer pozicioniranja',
        code: 'N10 G00 X50 Z100',
        explanation: 'Alat se brzo pomera na poziciju X=50 i Z=100.',
      },
    ],
    quiz: [
      {
        question: 'Za šta se koristi G00 naredba?',
        options: [
          'Za finu obradu',
          'Za brzo pozicioniranje alata',
          'Za kružnu interpolaciju',
          'Za uključivanje hlađenja',
        ],
        correctAnswer: 'Za brzo pozicioniranje alata',
        explanation: 'G00 služi za brzo kretanje alata do pozicije bez obrade materijala.',
      },
    ],
    visualization: getImage('g00-visualization'),
  },
  {
    id: 'g01',
    title: 'G01 - Linearna interpolacija',
    category: 'G-kôd',
    description: 'Savladajte G01 za pravolinijsko kretanje alata uz definisanu brzinu pomaka.',
    theory:
      'G01, ili linearna interpolacija, pomera alat po pravoj liniji od početne do krajnje tačke definisanom brzinom pomaka (F). Ova naredba je osnova za većinu operacija struganja, kao što su uzdužno i poprečno struganje, izrada konusa itd. Brzina pomaka (feed rate) mora biti zadata pre ili u istom bloku kao G01.',
    syntax: [
        { name: 'G01', description: 'Naredba za linearnu interpolaciju.' },
        { name: 'X...', description: 'Krajnja koordinata za X osu.' },
        { name: 'Z...', description: 'Krajnja koordinata za Z osu.' },
        { name: 'F...', description: 'Brzina pomaka (feed rate).' },
    ],
    examples: [
      {
        title: 'Primer uzdužnog struganja',
        code: 'N20 G01 Z-50 F0.2',
        explanation: 'Alat se pomera pravolinijski po Z osi do Z=-50 brzinom pomaka od 0.2 mm/obrtaju.',
      },
       {
        title: 'Primer izrade konusa',
        code: 'N30 G01 X40 Z-80 F0.15',
        explanation: 'Alat se pomera istovremeno po X i Z osi, stvarajući konusnu površinu.',
      },
    ],
    quiz: [
      {
        question: 'Koji parametar je OBAVEZAN uz G01 naredbu?',
        options: [
          'M03 (Rotacija vretena)',
          'G90 (Apsolutne koordinate)',
          'F (Brzina pomaka)',
          'M08 (Hlađenje)',
        ],
        correctAnswer: 'F (Brzina pomaka)',
        explanation: 'Bez definisane brzine pomaka (F), mašina ne zna kojom brzinom da izvrši kretanje u G01 modu.',
      },
    ],
    visualization: getImage('g01-visualization'),
  },
   {
    id: 'g02',
    title: 'G02/G03 - Kružna interpolacija',
    category: 'G-kôd',
    description: 'Kreirajte kružne putanje i radijuse koristeći G02 (u smeru kazaljke na satu) i G03 (suprotno od kazaljke na satu).',
    theory:
      'G02 i G03 se koriste za izradu kružnih lukova. G02 kreira luk u smeru kretanja kazaljke na satu, dok G03 kreira luk u smeru suprotnom od kretanja kazaljke na satu. Pored krajnje tačke (X, Z), potrebno je definisati i centar kruga (pomoću I i K) ili radijus (pomoću CR).',
    syntax: [
        { name: 'G02/G03', description: 'Naredba za kružnu interpolaciju.' },
        { name: 'X...', description: 'Krajnja X koordinata luka.' },
        { name: 'Z...', description: 'Krajnja Z koordinata luka.' },
        { name: 'CR=...', description: 'Vrednost radijusa luka (alternativa I, K).' },
        { name: 'I...', description: 'Udaljenost centra luka od početne tačke po X osi.' },
        { name: 'K...', description: 'Udaljenost centra luka od početne tačke po Z osi.' },
    ],
    examples: [
      {
        title: 'Primer sa radijusom (CR)',
        code: 'N40 G02 X50 Z-30 CR=25',
        explanation: 'Alat pravi kružni luk u smeru kazaljke na satu do tačke X50 Z-30 sa radijusom od 25mm.',
      },
    ],
    quiz: [
      {
        question: 'Koja naredba se koristi za kružno kretanje u smeru suprotnom od kazaljke na satu?',
        options: [
          'G01',
          'G02',
          'G03',
          'G00',
        ],
        correctAnswer: 'G03',
        explanation: 'G03 se koristi za interpolaciju suprotnu od smera kazaljke na satu, dok je G02 za interpolaciju u smeru kazaljke na satu.',
      },
    ],
    visualization: getImage('g02-visualization'),
  },
  {
    id: 'g04',
    title: 'G04 - Zadržavanje (pauza)',
    category: 'G-kôd',
    description: 'Naučite kako da privremeno zaustavite kretanje osa u programu na određeno vreme.',
    theory:
      'G04 se koristi za uvođenje pauze u izvršavanju programa. Sva kretanja se zaustavljaju na specificirano vreme, dok ostale funkcije poput rotacije vretena ili hlađenja ostaju aktivne. Korisno je za prekidanje reza, lomljenje strugotine ili čekanje da se vreteno ubrza do pune brzine.',
    syntax: [
      { name: 'G04 F...', description: 'Zadržavanje u sekundama (npr. G04 F2.5 za 2.5 sekunde).' },
      { name: 'G04 X...', description: 'Alternativni način zadavanja vremena u sekundama na nekim upravljačkim jedinicama.' },
    ],
    examples: [
      {
        title: 'Primer pauze za lomljenje strugotine',
        code: 'N50 G01 Z-30 F0.2\nN60 G04 F1\nN70 G01 Z-60 F0.2',
        explanation: 'Nakon što alat dođe do Z-30, pravi pauzu od 1 sekunde da bi se dugačka strugotina prekinula, a zatim nastavlja sa obradom.',
      },
    ],
    quiz: [
      {
        question: 'Ako napišete `G04 F3`, šta će se desiti?',
        options: [
          'Alat će se pomeriti 3mm',
          'Program će se zaustaviti na 3 minuta',
          'Program će pauzirati 3 sekunde',
          'Brzina pomaka će biti 3 mm/min',
        ],
        correctAnswer: 'Program će pauzirati 3 sekunde',
        explanation: 'Uz G04, parametar F definiše vreme zadržavanja u sekundama.',
      },
    ],
    visualization: getImage('g04-visualization'),
  },
  {
    id: 'g28',
    title: 'G28 - Povratak u referentnu tačku',
    category: 'G-kôd',
    description: 'Bezbedno pošaljite alat u mašinsku nultu tačku (referentnu tačku) radi zamene ili kraja programa.',
    theory:
      'G28 je naredba za automatski povratak u referentnu tačku mašine (Machine Zero). Ovo je fiksna tačka definisana od strane proizvođača. Izvršavanje G28 se obično dešava preko posredne tačke. Na primer, `G28 U0 W0` će prvo pomeriti X (U) i Z (W) osu na nulu u trenutnom koordinatnom sistemu, a zatim će obe ose poslati u referentnu tačku.',
    syntax: [
      { name: 'G28 U0 W0', description: 'Šalje X i Z osu direktno u referentnu tačku preko trenutne pozicije.' },
    ],
    examples: [
      {
        title: 'Primer povratka na kraju programa',
        code: 'N100 G00 X150 Z200\nN110 G28 U0 W0\nN120 M30',
        explanation: 'Alat se prvo pomera na sigurnu poziciju (X150 Z200), a zatim se šalje u referentnu tačku pre kraja programa.',
      },
    ],
    quiz: [
      {
        question: 'Gde naredba G28 U0 W0 šalje alat?',
        options: [
          'U nultu tačku radnog komada (G54)',
          'U poslednju programiranu poziciju',
          'U referentnu tačku mašine',
          'U tačku za zamenu alata',
        ],
        correctAnswer: 'U referentnu tačku mašine',
        explanation: 'G28 se uvek odnosi na mašinsku nultu tačku, ne na radnu (G54, G55...).',
      },
    ],
    visualization: getImage('g28-visualization'),
  },
  {
    id: 'g41-g42',
    title: 'G41/G42 - Kompenzacija radijusa alata',
    category: 'G-kôd',
    description: 'Precizno praćenje konture kompenzacijom radijusa vrha reznog alata.',
    theory: 'Vrh reznog alata nije idealno oštar, već ima mali radijus. Prilikom programiranja konture, mi programiramo putanju centra tog radijusa. Da bi stvarna obrađena površina odgovarala crtežu, moramo uključiti kompenzaciju radijusa. G41 aktivira kompenzaciju sa leve strane konture (gledano u smeru kretanja), a G42 sa desne. G40 isključuje kompenzaciju.',
    syntax: [
      { name: 'G42', description: 'Uključuje kompenzaciju radijusa alata (alat desno od konture).' },
      { name: 'G41', description: 'Uključuje kompenzaciju radijusa alata (alat levo od konture).' },
      { name: 'G40', description: 'Isključuje kompenzaciju radijusa alata.' },
    ],
    examples: [
      {
        title: 'Primer spoljašnje obrade sa G42',
        code: 'N50 G42 G01 X20 Z0 F0.2; (Početak kompenzacije)\nN60 G01 Z-50\nN70 G40 G00 X100 Z100; (Kraj kompenzacije)',
        explanation: 'Mašina automatski pomera putanju alata za vrednost njegovog radijusa (definisanog u registrima alata) tako da rezna ivica prati programiranu konturu.'
      }
    ],
    quiz: [
      {
        question: 'Koju naredbu koristite da bi alat bio sa desne strane konture, gledano u smeru obrade?',
        options: ['G40', 'G41', 'G42', 'G01'],
        correctAnswer: 'G42',
        explanation: 'G42 je za desnu kompenzaciju, G41 za levu. Zamislite da "vozite" po konturi - da li je alat sa vaše leve ili desne strane.'
      }
    ],
    visualization: getImage('g41-g42-visualization')
  },
   {
    id: 'g54',
    title: 'G54 - Radna nulta tačka',
    category: 'G-kôd',
    description: 'Naučite kako da postavite i koristite G54 za definisanje nulte tačke radnog komada.',
    theory:
      'Dok mašina ima svoju fiksnu nultu tačku (referentnu tačku), nama je potrebna nulta tačka na samom radnom komadu. G54 je prva i najčešće korišćena "radna nulta tačka" (Work Coordinate System - WCS). Pre početka programa, operater meri poziciju radnog komada i unosi vrednosti (pomak od mašinske nule) u G54 registar. Program se zatim piše u odnosu na tu, G54 nultu tačku. Mogu se koristiti i G55, G56, itd. za više različitih nultih tačaka.',
    syntax: [
      { name: 'G54', description: 'Aktivira prvu radnu nultu tačku. Obično je podrazumevana.' },
    ],
    examples: [
      {
        title: 'Aktivacija G54 na početku programa',
        code: 'N10 T1 D1\nN20 G95 G97 S1000 M03\nN30 G54 G00 X100 Z50',
        explanation: 'Naredba G54 osigurava da se sve naredne koordinate (X100 Z50) odnose na nultu tačku definisanu u G54 registrima, a ne na mašinsku nulu.',
      },
    ],
    quiz: [
      {
        question: 'Čemu služi G54?',
        options: [
          'Definisanju brzine vretena',
          'Definisanju nulte tačke radnog komada',
          'Definisanju dimenzija alata',
          'Definisanju kraja programa',
        ],
        correctAnswer: 'Definisanju nulte tačke radnog komada',
        explanation: 'G54 (i G55-G59) sadrži vrednosti pomaka od mašinske nule do nule radnog komada, omogućavajući programiranje u odnosu na komad.',
      },
    ],
    visualization: getImage('g54-visualization'),
  },
  {
    id: 'g70',
    title: 'G70 - Ciklus fine obrade',
    category: 'G-kôd',
    description: 'Upotreba ciklusa G70 za završnu obradu konture koja je prethodno obrađena ciklusom G71.',
    theory: 'Nakon što G71 ukloni većinu materijala, koristi se G70 da izvrši jedan završni prolaz. G70 prati istu konturu definisanu za G71 (koristeći iste P i Q brojeve) kako bi uklonio ostatak materijala (dodatke U i W) i postigao finalne dimenzije i kvalitet površine.',
    syntax: [
      { name: 'G70 P... Q...', description: 'P - broj prvog bloka konture, Q - broj poslednjeg bloka konture.' }
    ],
    examples: [
      {
        title: 'Završna obrada nakon G71',
        code: '... (prethodni G71 ciklus)\nN160 G70 P120 Q150 F0.1',
        explanation: 'Alat za finu obradu prolazi jednom putanjom definisanom od N120 do N150, koristeći manji pomak (F0.1) za bolji kvalitet površine.'
      }
    ],
    quiz: [
      {
        question: 'G70 ciklus se najčešće koristi nakon kog ciklusa?',
        options: ['G01', 'G76', 'G71', 'G00'],
        correctAnswer: 'G71',
        explanation: 'G70 je dizajniran da radi u paru sa G71, gde G71 radi grubu obradu, a G70 radi finu (završnu) obradu iste konture.'
      }
    ],
    visualization: getImage('g70-visualization')
  },
  {
    id: 'g71',
    title: 'G71 - Ciklus grubog struganja',
    category: 'G-kôd',
    description: 'Automatizacija procesa grubog skidanja materijala duž konture definisane podprogramom.',
    theory: 'G71 je moćan ciklus koji automatski generiše više prolaza za uklanjanje velike količine materijala. Programer definiše samo krajnju konturu komada, a ciklus sam izračunava i izvršava sve potrebne rezove.',
    syntax: [
      { name: 'G71 U... R...', description: 'Prvi blok: U - dubina reza po prolazu, R - odstupanje alata nakon prolaza.' },
      { name: 'G71 P... Q... U... W... F...', description: 'Drugi blok: P - broj prvog bloka konture, Q - broj poslednjeg bloka konture, U - dodatak za finu obradu po X, W - dodatak za finu obradu po Z, F - pomak.' }
    ],
    examples: [
      {
        title: 'Primer ciklusa G71',
        code: 'N100 G71 U2 R1\nN110 G71 P120 Q150 U0.5 W0.1 F0.25\nN120 G00 X20\nN130 G01 Z-40\nN140 X50 Z-60\nN150 Z-80',
        explanation: 'Ciklus skida materijal u slojevima od 2mm (U2), prateći konturu definisanu od bloka N120 do N150, ostavljajući 0.5mm po X i 0.1mm po Z za finu obradu.'
      }
    ],
    quiz: [
      {
        question: 'Šta definiše parametar "P" u drugom bloku G71 ciklusa?',
        options: ['Dubinu reza', 'Pomak', 'Početni blok konture', 'Krajnji blok konture'],
        correctAnswer: 'Početni blok konture',
        explanation: 'P definiše broj (sekvencu) linije koda gde počinje opis konture koju ciklus treba da prati.'
      }
    ],
    visualization: getImage('g71-visualization')
  },
  {
    id: 'g75',
    title: 'G75 - Ciklus žlebljenja',
    category: 'G-kôd',
    description: 'Efikasno pravljenje žlebova i odsecanje komada pomoću automatizovanog ciklusa G75.',
    theory:
      'G75 je ciklus za usecanje žlebova ili za odsecanje. Umesto programiranja svakog pojedinačnog pokreta, G75 automatizuje proces "kljucanja" - postepenog usecanja u materijal sa povlačenjem radi lomljenja i izbacivanja strugotine.',
    syntax: [
      { name: 'G75 R...', description: 'Prvi blok: R - vrednost povlačenja alata nakon svakog useka.' },
      { name: 'G75 X... Z... P... Q... F...', description: 'Drugi blok: X/Z - krajnja tačka žleba, P - dubina useka po X osi (u mikronima), Q - bočni pomak za šire žlebove (u mikronima), F - brzina pomaka.' },
    ],
    examples: [
      {
        title: 'Primer usecanja žleba',
        code: 'N80 G00 X55 Z-30\nN90 G75 R1\nN100 G75 X40 Z-30 P1500 Q0 F0.1',
        explanation: 'Alat useca žleb do prečnika X40 na poziciji Z-30. Ulazi u materijal 1.5mm (P1500) po prolazu, povlači se 1mm (R1) da slomi strugotinu, i tako sve dok ne dostigne X40.',
      },
    ],
    quiz: [
      {
        question: 'U kojim jedinicama se zadaje parametar P (dubina useka) u G75 ciklusu?',
        options: ['Milimetrima', 'Inčima', 'Stepenima', 'Mikronima'],
        correctAnswer: 'Mikronima',
        explanation: 'Parametri P i Q u G75 ciklusu se zadaju u mikronima (hiljaditim delovima milimetra), npr. P1000 = 1mm.',
      },
    ],
    visualization: getImage('g75-visualization'),
  },
  {
    id: 'g76',
    title: 'G76 - Ciklus izrade navoja',
    category: 'G-kôd',
    description: 'Automatizovani ciklus za preciznu izradu navoja u više prolaza.',
    theory: 'G76 pojednostavljuje proces rezanja navoja, koji zahteva više prolaza sa postepenim povećanjem dubine. Ciklus automatski kontroliše broj prolaza, dubinu svakog reza i kretanje alata, sve na osnovu nekoliko ključnih parametara.',
    syntax: [
      { name: 'G76 P(m, f, a) Q... R...', description: 'Prvi blok: P(m-broj završnih prolaza, f-izlazak iz navoja, a-ugao navoja), Q-minimalna dubina reza, R-dodatak za fino sečenje.' },
      { name: 'G76 X... Z... R... P... Q... F...', description: 'Drugi blok: X/Z-krajnje dimenzije, R-konus (ako postoji), P-visina navoja, Q-dubina prvog reza, F-korak navoja.' }
    ],
    examples: [
      {
        title: 'Primer izrade metričkog navoja',
        code: 'N200 G76 P010060 Q100 R0.05\nN210 G76 X28.1 Z-50 P950 Q350 F1.5',
        explanation: 'Ovaj dvoredni ciklus definiše izradu metričkog navoja prečnika 30mm (X28.1 je prečnik jezgra) sa korakom 1.5mm (F1.5).'
      }
    ],
    quiz: [
      {
        question: 'Koji parametar u G76 ciklusu definiše korak navoja?',
        options: ['P', 'Q', 'R', 'F'],
        correctAnswer: 'F',
        explanation: 'Parametar F (Feed) se u G76 ciklusu koristi za definisanje koraka (pitch) navoja.'
      }
    ],
    visualization: getImage('g76-visualization')
  },
  {
    id: 'g90-g91',
    title: 'G90/G91 - Apsolutno i Inkrementalno',
    category: 'G-kôd',
    description: 'Razumevanje razlike između apsolutnog (G90) i inkrementalnog (G91) sistema koordinata.',
    theory: 'G90 (Apsolutno programiranje) znači da su sve koordinate date u odnosu na nultu tačku radnog komada (WCS). G91 (Inkrementalno programiranje) znači da je svaka koordinata data kao rastojanje od prethodne tačke. G90 je najčešće podrazumevani mod.',
    syntax: [
      { name: 'G90', description: 'Postavlja apsolutni koordinatni sistem.' },
      { name: 'G91', description: 'Postavlja inkrementalni (relativni) koordinatni sistem.' }
    ],
    examples: [
      {
        title: 'Apsolutno kretanje',
        code: 'G90\nN10 G00 X10 Z20\nN20 G00 X30 Z40',
        explanation: 'Prvo se alat pomera na (10,20), a zatim na (30,40) u odnosu na nultu tačku.'
      },
      {
        title: 'Inkrementalno kretanje',
        code: 'G90 G00 X10 Z20\nG91\nN30 G00 X20 Z20',
        explanation: 'Alat se prvo pomera na apsolutnu poziciju (10,20). Zatim se, iz te tačke, pomera za 20mm po X i 20mm po Z, završavajući na apsolutnoj poziciji (30,40).'
      }
    ],
    quiz: [
      {
        question: 'Ako je alat na X50 i izvrši se naredba G91 G01 X-10, koja će biti nova X pozicija?',
        options: ['X-10', 'X40', 'X60', 'X50'],
        correctAnswer: 'X40',
        explanation: 'G91 koristi inkrementalno kretanje, pa se alat pomera za -10mm od trenutne pozicije (50 - 10 = 40).'
      }
    ],
    visualization: getImage('g90-g91-visualization')
  },
  {
    id: 'g96-g97',
    title: 'G96/G97 - Kontrola brzine rezanja',
    category: 'G-kôd',
    description: 'Upravljanje brzinom vretena pomoću konstantne brzine rezanja (G96) i konstantnog broja obrtaja (G97).',
    theory: 'G97 održava konstantan broj obrtaja vretena (RPM) bez obzira na prečnik obrade. G96 (Konstantna brzina rezanja) automatski prilagođava broj obrtaja vretena kako se menja prečnik obrade, kako bi brzina rezanja (u m/min) ostala ista. Ovo je ključno za postizanje ujednačenog kvaliteta obrađene površine.',
    syntax: [
      { name: 'G96 S...', description: 'Aktivira konstantnu brzinu rezanja (npr. S150 m/min).' },
      { name: 'G97 S...', description: 'Aktivira konstantan broj obrtaja (npr. S1500 o/min).' },
      { name: 'G95', description: 'Pomak se zadaje u mm/obrtaju (neophodno za G96).' }
    ],
    examples: [
      {
        title: 'Čeono struganje sa G96',
        code: 'G95 G96 S200 M03\nG01 X0 F0.15',
        explanation: 'Mašina održava brzinu rezanja od 200 m/min. Kako se alat približava centru (X0), broj obrtaja se povećava da bi se održala zadata brzina rezanja.'
      }
    ],
    quiz: [
      {
        question: 'Koja naredba se koristi da bi se postigao ujednačen kvalitet obrade na različitim prečnicima?',
        options: ['G97', 'G90', 'G96', 'G01'],
        correctAnswer: 'G96',
        explanation: 'G96 održava konstantnu brzinu rezanja, što rezultira boljim i ujednačenijim kvalitetom površine.'
      }
    ],
    visualization: getImage('g96-g97-visualization')
  },
  // M-Codes
  {
    id: 'm00',
    title: 'M00 - Programirano zaustavljanje',
    category: 'M-kôd',
    description: 'Naučite kako bezuslovno zaustaviti program u određenoj tački.',
    theory: 'M00 je naredba za bezuslovno, programirano zaustavljanje. Kada mašina naiđe na M00, zaustavlja sve pokrete osa i rotaciju vretena. Program se neće nastaviti dok operater ne pritisne dugme za nastavak ciklusa (Cycle Start). Koristi se za zaustavljanje radi merenja, čišćenja strugotine, ili vizuelne inspekcije.',
    syntax: [
      { name: 'M00', description: 'Bezuslovno zaustavlja izvršavanje programa.' },
    ],
    examples: [
      {
        title: 'Zaustavljanje radi provere dimenzije',
        code: 'N50 G01 X30 Z-40\nN60 G00 X100 Z100\nN70 M00; (Zaustavi program radi merenja prečnika X30)',
        explanation: 'Nakon grube obrade, alat se udaljava, a program se zaustavlja kako bi operater mogao da proveri dimenziju pre nastavka sa finom obradom.',
      },
    ],
    quiz: [
      {
        question: 'Šta se dešava kada program naiđe na M00?',
        options: [
          'Program se završava',
          'Program se zaustavlja i čeka intervenciju operatera',
          'Vreteno menja smer',
          'Uključuje se hlađenje',
        ],
        correctAnswer: 'Program se zaustavlja i čeka intervenciju operatera',
        explanation: 'M00 je pauza koja zahteva manuelni nastavak od strane operatera.',
      },
    ],
    visualization: getImage('m00-visualization'),
  },
  {
    id: 'm01',
    title: 'M01 - Opciono zaustavljanje',
    category: 'M-kôd',
    description: 'Koristite M01 za zaustavljanje programa samo ako je operater aktivirao tu opciju na kontrolnoj tabli.',
    theory: 'M01 radi identično kao M00 (zaustavlja program i čeka Cycle Start), ali samo ako je na kontrolnoj tabli mašine uključena opcija "Optional Stop". Ako opcija nije aktivna, mašina će ignoristi M01 naredbu i nastaviti sa izvršavanjem programa. Ovo je izuzetno korisno jer omogućava operateru da odluči da li želi proveru između operacija ili ne, bez menjanja samog koda.',
    syntax: [
      { name: 'M01', description: 'Opciono zaustavlja izvršavanje programa.' },
    ],
    examples: [
      {
        title: 'Opciona provera nakon svake operacije',
        code: '... (Prva operacija - grubo struganje)\nN100 G00 X100 Z100\nN110 T2 D2; (Zamena alata za finu obradu)\nN120 M01; (Opciono stani pre fine obrade)',
        explanation: 'Ako je "Optional Stop" dugme aktivno, program će se zaustaviti nakon zamene alata, omogućavajući proveru. Ako nije, program odmah nastavlja sa finom obradom.',
      },
    ],
    quiz: [
      {
        question: 'Kada će se program zaustaviti na M01 naredbi?',
        options: [
          'Uvek',
          'Nikad',
          'Samo ako je aktivirana "Optional Stop" opcija',
          'Samo na kraju programa',
        ],
        correctAnswer: 'Samo ako je aktivirana "Optional Stop" opcija',
        explanation: 'Funkcionalnost M01 naredbe zavisi od statusa "Optional Stop" prekidača na upravljačkoj jedinici mašine.',
      },
    ],
    visualization: getImage('m01-visualization'),
  },
  {
    id: 'm03',
    title: 'M03 - Rotacija vretena (desno)',
    category: 'M-kôd',
    description: 'Naučite kako pokrenuti rotaciju glavnog vretena u smeru kazaljke na satu.',
    theory:
      'M03 je pomoćna funkcija koja pokreće glavno vreteno da se okreće u smeru kazaljke na satu (desni smer). Ova naredba se obično koristi zajedno sa naredbom S, koja definiše brzinu obrtanja vretena (broj obrtaja u minuti).',
    syntax: [
        { name: 'M03', description: 'Pokreće vreteno u smeru kazaljke na satu.' },
        { name: 'S...', description: 'Definiše brzinu obrtanja vretena (npr. S1200 je 1200 obrtaja/min).' },
    ],
    examples: [
      {
        title: 'Primer pokretanja vretena',
        code: 'N10 S1500 M03',
        explanation: 'Vreteno počinje da se okreće brzinom od 1500 obrtaja u minuti, u smeru kazaljke na satu.',
      },
    ],
    quiz: [
      {
        question: 'Šta radi naredba M03?',
        options: [
          'Zaustavlja vreteno',
          'Uključuje hlađenje',
          'Pokreće vreteno u smeru kazaljke na satu',
          'Pokreće vreteno suprotno od smera kazaljke na satu',
        ],
        correctAnswer: 'Pokreće vreteno u smeru kazaljke na satu',
        explanation: 'M03 je standardna naredba za pokretanje vretena u desnom smeru.',
      },
    ],
    visualization: getImage('m03-visualization'),
  },
  {
    id: 'm04',
    title: 'M04 - Rotacija vretena (levo)',
    category: 'M-kôd',
    description: 'Naučite kako pokrenuti rotaciju glavnog vretena suprotno od smera kazaljke na satu.',
    theory:
      'M04 je komplementarna naredba M03. Ona pokreće glavno vreteno da se okreće u smeru suprotnom od kazaljke na satu (levi smer). Koristi se za specifične alate (npr. levi noževi, burgije sa levim rezom) ili u određenim operacijama.',
    syntax: [
        { name: 'M04', description: 'Pokreće vreteno suprotno od smera kazaljke na satu.' },
        { name: 'S...', description: 'Definiše brzinu obrtanja vretena.' },
    ],
    examples: [
      {
        title: 'Primer pokretanja vretena ulevo',
        code: 'N10 S1000 M04',
        explanation: 'Vreteno počinje da se okreće brzinom od 1000 obrtaja u minuti, suprotno od smera kazaljke na satu.',
      },
    ],
    quiz: [
      {
        question: 'Koja je razlika između M03 i M04?',
        options: [
          'Nema razlike',
          'M03 je brže od M04',
          'Definišu suprotne smerove rotacije vretena',
          'M03 uključuje hlađenje, a M04 ne',
        ],
        correctAnswer: 'Definišu suprotne smerove rotacije vretena',
        explanation: 'M03 je rotacija u smeru kazaljke na satu (desno), dok je M04 rotacija suprotno od smera kazaljke na satu (levo).',
      },
    ],
    visualization: getImage('m04-visualization'),
  },
  {
    id: 'm05',
    title: 'M05 - Zaustavljanje vretena',
    category: 'M-kôd',
    description: 'Saznajte kako i kada koristiti M05 za zaustavljanje rotacije glavnog vretena.',
    theory: 'M05 je naredba koja odmah zaustavlja rotaciju glavnog vretena. Koristi se pre operacija kao što su merenje, promena alata (ako nije automatska), ili na kraju programa.',
    syntax: [
      { name: 'M05', description: 'Zaustavlja rotaciju glavnog vretena.' }
    ],
    examples: [
      {
        title: 'Zaustavljanje pre kraja programa',
        code: 'N100 G00 X200 Z200\nN110 M05\nN120 M30',
        explanation: 'Nakon završetka obrade, alat se udaljava na sigurnu poziciju, vreteno se zaustavlja sa M05, a zatim se program završava sa M30.'
      }
    ],
    quiz: [
      {
        question: 'Koja je funkcija M05 naredbe?',
        options: [
          'Pokretanje vretena ulevo',
          'Uključivanje hlađenja',
          'Kraj programa',
          'Zaustavljanje rotacije vretena'
        ],
        correctAnswer: 'Zaustavljanje rotacije vretena',
        explanation: 'M05 se isključivo koristi za zaustavljanje obrtanja vretena.'
      }
    ],
    visualization: getImage('m05-visualization')
  },
  {
    id: 'm08',
    title: 'M08 - Uključivanje hlađenja',
    category: 'M-kôd',
    description: 'Saznajte kako i kada koristiti M08 za aktiviranje sistema za hlađenje.',
    theory:
      'M08 je naredba koja uključuje dovod sredstva za hlađenje i podmazivanje (SHP). Hlađenje je ključno za smanjenje temperature u zoni rezanja, produžavanje veka trajanja alata i poboljšanje kvaliteta obrađene površine. Isključuje se naredbom M09.',
    syntax: [
      { name: 'M08', description: 'Uključuje sistem za hlađenje.' },
    ],
    examples: [
      {
        title: 'Primer uključivanja hlađenja',
        code: 'N20 M08',
        explanation: 'Ovaj blok aktivira pumpu za hlađenje.',
      },
    ],
    quiz: [
      {
        question: 'Koja naredba isključuje sistem za hlađenje?',
        options: [
          'M08',
          'M05',
          'M09',
          'M30',
        ],
        correctAnswer: 'M09',
        explanation: 'M09 je komplementarna naredba M08 i služi za zaustavljanje dovoda sredstva za hlađenje.',
      },
    ],
    visualization: getImage('m08-visualization'),
  },
  {
    id: 'm09',
    title: 'M09 - Isključivanje hlađenja',
    category: 'M-kôd',
    description: 'Naučite kako da isključite sistem za hlađenje koristeći M09.',
    theory: 'M09 je pomoćna funkcija koja zaustavlja dovod sredstva za hlađenje koje je prethodno uključeno sa M08. Obično se poziva pre zamene alata ili pre kraja programa kako bi se sprečilo nepotrebno prskanje.',
    syntax: [
      { name: 'M09', description: 'Isključuje sistem za hlađenje.' },
    ],
    examples: [
      {
        title: 'Primer isključivanja hlađenja',
        code: 'N90 G00 X100 Z100 ; Povlačenje alata\nN100 M09 ; Isključi hlađenje\nN110 M05 ; Zaustavi vreteno',
        explanation: 'Nakon što se alat odmakne od radnog komada, hlađenje se isključuje.',
      },
    ],
    quiz: [
      {
        question: 'Koja naredba je parnjak naredbi M09?',
        options: [
          'M05',
          'M03',
          'M08',
          'M30',
        ],
        correctAnswer: 'M08',
        explanation: 'M08 uključuje hlađenje, dok ga M09 isključuje. One rade u paru.',
      },
    ],
    visualization: getImage('m09-visualization'),
  },
  {
    id: 'm30',
    title: 'M30 - Kraj programa',
    category: 'M-kôd',
    description: 'Pravilno završavanje CNC programa i resetovanje za novi početak.',
    theory: 'M30 je naredba koja označava kraj glavnog programa. Kada se izvrši, ona zaustavlja sve pokrete, zaustavlja vreteno (kao M05), isključuje hlađenje (kao M09) i premotava program na početak, spreman za ponovno izvršavanje na sledećem komadu.',
    syntax: [
      { name: 'M30', description: 'Završava program i resetuje ga.' }
    ],
    examples: [
      {
        title: 'Kraj programa',
        code: '... (poslednje operacije obrade)\nN200 G00 X200 Z200\nN210 M30',
        explanation: 'Nakon što se alat povuče na sigurnu poziciju, M30 završava program.'
      }
    ],
    quiz: [
      {
        question: 'Šta M30 radi pored završetka programa?',
        options: [
          'Samo zaustavlja program',
          'Premotava program na početak',
          'Uključuje svetlo na mašini',
          'Otvara vrata mašine'
        ],
        correctAnswer: 'Premotava program na početak',
        explanation: 'Ključna funkcionalnost M30, pored završetka, je i premotavanje programa na početak, što ga čini idealnim za serijsku proizvodnju.'
      }
    ],
    visualization: getImage('m30-visualization')
  }
];
