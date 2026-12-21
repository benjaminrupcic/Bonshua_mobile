// Osrednje teme, mere in zaobljenosti aplikacije Bonshua.
// Vsaka tema je tipizirana paleta z enakimi semantičnimi tokeni, da vsi
// zasloni in komponente ob spremembi teme takoj dobijo nove barve.

export type IdTeme = 'default' | 'light' | 'blue' | 'pink';

export type BarveTeme = {
  // Osnovna paleta
  ozadje: string;
  kartica: string;
  povrsina: string;
  obroba: string;
  primarna: string;
  poudarek: string;
  tekst: string;
  tekstMehki: string;
  opozorilo: string;

  // Pomožni odtenki iste palete
  poudarekTekst: string;
  sekundarna: string;
  ozadjeGloboko: string;
  vnos: string;
  obrobaMocna: string;
  obrobaSibka: string;
  tekstTemen: string;
  tekstNaPrimarni: string;
};

export type Tema = {
  id: IdTeme;
  naziv: string;
  opis: string;
  temna: boolean;
  barve: BarveTeme;
};

export const PRIVZETA_TEMA: IdTeme = 'default';

export const TEME: Record<IdTeme, Tema> = {
  default: {
    id: 'default',
    naziv: 'Bonshua',
    opis: 'Gozdno zelena',
    temna: true,
    barve: {
      ozadje: '#0C110F',
      kartica: '#141C18',
      povrsina: '#1B2721',
      obroba: '#26382F',
      primarna: '#2E8B57',
      poudarek: '#45B06E',
      tekst: '#E8F1EC',
      tekstMehki: '#95A89E',
      opozorilo: '#D96B52',
      poudarekTekst: '#45B06E',
      sekundarna: '#2E8B57',
      ozadjeGloboko: '#080B0A',
      vnos: '#0C110F',
      obrobaMocna: '#3B5948',
      obrobaSibka: '#1F2E26',
      tekstTemen: '#6F8379',
      tekstNaPrimarni: '#0C110F',
    },
  },
  light: {
    id: 'light',
    naziv: 'Bela',
    opis: 'Svetla in visokokontrastna',
    temna: false,
    barve: {
      ozadje: '#FFFFFF',
      kartica: '#F4F5F7',
      povrsina: '#FFFFFF',
      obroba: '#E5E7EB',
      primarna: '#18181B',
      poudarek: '#18181B',
      tekst: '#111827',
      tekstMehki: '#6B7280',
      opozorilo: '#B91C1C',
      poudarekTekst: '#18181B',
      sekundarna: '#71717A',
      ozadjeGloboko: '#FFFFFF',
      vnos: '#FFFFFF',
      obrobaMocna: '#D1D5DB',
      obrobaSibka: '#E2E5EA',
      tekstTemen: '#5F6875',
      tekstNaPrimarni: '#FFFFFF',
    },
  },
  blue: {
    id: 'blue',
    naziv: 'Modra',
    opis: 'Temno modri odtenki',
    temna: true,
    barve: {
      ozadje: '#09111B',
      kartica: '#111F30',
      povrsina: '#172A40',
      obroba: '#1E3552',
      primarna: '#3B82F6',
      poudarek: '#3B82F6',
      tekst: '#EFF6FF',
      tekstMehki: '#93A9C7',
      opozorilo: '#F87171',
      poudarekTekst: '#60A5FA',
      sekundarna: '#93C5FD',
      ozadjeGloboko: '#060C14',
      vnos: '#09111B',
      obrobaMocna: '#2B4C72',
      obrobaSibka: '#16283C',
      tekstTemen: '#7D96B8',
      tekstNaPrimarni: '#06101F',
    },
  },
  pink: {
    id: 'pink',
    naziv: 'Roza',
    opis: 'Hot pink in svetlo roza',
    temna: true,
    barve: {
      ozadje: '#2A1320',
      kartica: '#3D1D30',
      povrsina: '#4F2540',
      obroba: '#6E3757',
      primarna: '#FF2D87',
      poudarek: '#FF2D87',
      tekst: '#FFF5F9',
      tekstMehki: '#F3C6DC',
      opozorilo: '#FFB4A8',
      poudarekTekst: '#F9A8D4',
      sekundarna: '#F9A8D4',
      ozadjeGloboko: '#1F0C18',
      vnos: '#2A1320',
      obrobaMocna: '#8A4A6C',
      obrobaSibka: '#552A45',
      tekstTemen: '#D9A3BE',
      tekstNaPrimarni: '#1F0C18',
    },
  },
};

// Vrstni red možnosti v izbirniku teme na zaslonu Profil.
export const SEZNAM_TEM: readonly Tema[] = [
  TEME.default,
  TEME.light,
  TEME.blue,
  TEME.pink,
];

export function jeIdTeme(vrednost: unknown): vrednost is IdTeme {
  return (
    vrednost === 'default' ||
    vrednost === 'light' ||
    vrednost === 'blue' ||
    vrednost === 'pink'
  );
}

export const razmiki = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export const zaobljenost = {
  sm: 10,
  md: 14,
  lg: 18,
  polna: 999,
} as const;

// Usklajeni gozdni odtenki za vektorsko rastlino in logotip.
export const barveBambusa = {
  stebloGloboko: '#143D26',
  stebloTemno: '#1B4D30',
  stebloSrednje: '#2E8B57',
  stebloZeleno: '#45B06E',
  stebloSvetlo: '#5EC281',
  stebloVrh: '#7AD497',
  stebloOdsev: '#69CB8B',
  stebloObroba: '#123522',
  stebloNotranjiRob: '#0E2A1B',
  listTemen: '#1D5F3A',
  listSrednji: '#2E8B57',
  listSvetel: '#45B06E',
  listSvetelVrh: '#63C486',
  listObroba: '#16452B',
  listZila: '#143C26',
  lonecGloboko: '#1B2721',
  lonecTemen: '#131C18',
  lonecSrednji: '#26382F',
  lonecSvetel: '#365142',
  lonecRob: '#2E8B57',
  senca: '#080B0A',
  iskrica: '#45B06E',
} as const;
