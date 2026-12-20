// Jutranje raztezne vaje in dihalne tehnike po vzoru spletne aplikacije.
// V spletni različici je naslov omenjal 4 dihalne tehnike, zato so tu štiri.

export type Vaja = {
  id: string;
  naziv: string;
  opis: string;
  trajanje: string;
};

export const RAZTEZNE_VAJE: Vaja[] = [
  {
    id: 'vrat-in-ramena',
    naziv: 'Kroženje z vratom in rameni',
    opis: 'Počasi zaokroži z glavo v obe smeri (5x), nato naredi 10 krogov z rameni nazaj za sprostitev vratu.',
    trajanje: '1 min',
  },
  {
    id: 'raztezanje-rok',
    naziv: 'Raztezanje obeh rok navzgor (Full Body Stretch)',
    opis: 'Stoj pokončno, prepleti prste in se z rokami iztegni visoko proti stropu. Zdrži 15–20 sekund.',
    trajanje: '20 s',
  },
  {
    id: 'predklon-do-tal',
    naziv: 'Predklon do tal (Standing Forward Fold)',
    opis: 'Z rahlo pokrčenimi koleni se nagni naprej in poskusi z dlanmi doseči tla ali gležnje. Sprosti glavo.',
    trajanje: '30 s',
  },
  {
    id: 'macka-krava',
    naziv: 'Mačka–krava (Cat-Cow Pose)',
    opis: 'Na vseh štirih ob vdihu usloči hrbet navzdol in poglej gor, ob izdihu pa zaokroži hrbet proti stropu (8 ponovitev).',
    trajanje: '1 min',
  },
  {
    id: 'razteg-prsnega-kosa',
    naziv: 'Razteg prsnega koša na zidu',
    opis: 'Postavi podlaket ob steno in se rahlo obrni stran, da začutiš razteg v prsnih mišicah in sprednjem delu ramen.',
    trajanje: '30 s na stran',
  },
  {
    id: 'nizki-izpadni-korak',
    naziv: 'Raztegovanje kolčnih upogibalk (Low Lunge)',
    opis: 'Naredi korak naprej v izpadni korak, zadnje koleno spusti na tla in medenico potisni naprej. Zdrži 20 sekund na vsaki strani.',
    trajanje: '20 s na stran',
  },
  {
    id: 'otroska-poza',
    naziv: 'Otroški položaj (Child’s Pose)',
    opis: 'Klekni na tla, sedi na pete in iztegni roke daleč naprej po tleh. Sprosti celoten hrbet za 30 sekund.',
    trajanje: '30 s',
  },
];

export const DIHALNE_TEHNIKE: Vaja[] = [
  {
    id: 'kvadratno-dihanje',
    naziv: 'Kvadratno dihanje (Box Breathing)',
    opis: 'Vdihni 4 sekunde, zadrži dih 4 sekunde, izdihni 4 sekunde in znova zadrži 4 sekunde. Ponovi 4-krat.',
    trajanje: '1 min',
  },
  {
    id: 'dihanje-4-7-8',
    naziv: 'Dihanje 4–7–8 za globoko umiritev',
    opis: 'Vdihni skozi nos za 4 sekunde, zadrži dih za 7 sekund in počasi z zvokom izdihni skozi usta za 8 sekund.',
    trajanje: '2 min',
  },
  {
    id: 'energijsko-dihanje',
    naziv: 'Energijsko dihanje skozi nos (Wim Hof stil)',
    opis: 'Naredi 15 hitrih, globokih vdihov skozi nos in sproščenih izdihov skozi usta za takojšnji dvig kisika in budnosti.',
    trajanje: '1 min',
  },
  {
    id: 'trebusno-dihanje',
    naziv: 'Trebušno dihanje za umirjenost',
    opis: 'Položi roko na trebuh. Vdihni 4 sekunde skozi nos, tako da se trebuh dvigne, nato počasi izdihni 6 sekund skozi usta. Ponovi 5-krat.',
    trajanje: '1 min',
  },
];
