// Osrednje barve, mere in zaobljenosti aplikacije Bonshua.
// Globoka temno zelena / gozdna tema s poudarki iz nasičenih zelenih odtenkov.

export const barve = {
  // Osnovna paleta
  ozadje: '#0C110F',
  kartica: '#131C18',
  povrsina: '#1B2721',
  obroba: '#26382F',
  primarna: '#2E8B57',
  poudarek: '#45B06E',
  tekst: '#E8F1EC',
  tekstMehki: '#95A89E',
  opozorilo: '#D96B52',

  // Pomožni odtenki iste palete (brez prosojnih prekrivalnih slojev)
  ozadjeGloboko: '#080B0A',
  vnos: '#0C110F',
  obrobaMocna: '#3B5948',
  obrobaSibka: '#1F2E26',
  tekstTemen: '#6F8379',
  tekstNaPrimarni: '#0C110F',
} as const;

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
