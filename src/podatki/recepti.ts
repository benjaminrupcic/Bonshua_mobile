// Predlogi zdravih zajtrkov po vzoru spletne aplikacije Bonshua.

export type Recept = {
  id: string;
  naziv: string;
  opis: string;
  casPriprave: string;
  oznake: string[];
};

export const RECEPTI: Recept[] = [
  {
    id: 'ovseni-kosmicni',
    naziv: 'Ovseni kosmiči z banano in oreščki',
    opis: 'Zmešaj ovsene kosmiče z mandljevim mlekom, dodaj narezano banano, ščepec cimeta in pest oreščkov.',
    casPriprave: '5 min',
    oznake: ['Vlaknine', 'Energija'],
  },
  {
    id: 'avokadov-toast',
    naziv: 'Avokadov toast z jajcem',
    opis: 'Polnozrnat kruh prepeči, nanesi pretlačen avokado s soljo in limoninim sokom ter nanj položi jajce na oko.',
    casPriprave: '7 min',
    oznake: ['Beljakovine', 'Zdrave maščobe'],
  },
  {
    id: 'grski-jogurt',
    naziv: 'Beljakovinski grški jogurt z jagodičjem',
    opis: 'Grški jogurt zmešaj z žličko medu, dodaj sveže ali zamrznjene borovnice in chia semena.',
    casPriprave: '3 min',
    oznake: ['Beljakovine', 'Lahko prebavljivo'],
  },
];
