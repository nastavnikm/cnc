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
  // M-Codes
  {
    id: 'm03',
    title: 'M03 - Rotacija vretena',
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
];
