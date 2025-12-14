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
  // M-Codes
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
