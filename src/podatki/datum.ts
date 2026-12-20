// Pomožne funkcije za delo z datumi v lokalnem času (brez UTC zapletov).

const DNEVI_V_TEDNU = [
  'nedelja',
  'ponedeljek',
  'torek',
  'sreda',
  'četrtek',
  'petek',
  'sobota',
];

const KRATKI_DNEVI = ['ned', 'pon', 'tor', 'sre', 'čet', 'pet', 'sob'];

const MESECI = [
  'januar',
  'februar',
  'marec',
  'april',
  'maj',
  'junij',
  'julij',
  'avgust',
  'september',
  'oktober',
  'november',
  'december',
];

// Ključ dneva v obliki YYYY-MM-DD po lokalnem času.
export function lokalniDatum(datum: Date = new Date()): string {
  const leto = datum.getFullYear();
  const mesec = String(datum.getMonth() + 1).padStart(2, '0');
  const dan = String(datum.getDate()).padStart(2, '0');
  return `${leto}-${mesec}-${dan}`;
}

// Iz ključa YYYY-MM-DD naredi Date, nastavljen na lokalno poldne.
// Poldne prepreči, da bi se datum zaradi poletnega/zimskega časa premaknil za en dan.
export function razcleniDatum(zapis: string): Date {
  const deli = zapis.split('-');
  const leto = Number(deli[0] ?? 0);
  const mesec = Number(deli[1] ?? 1);
  const dan = Number(deli[2] ?? 1);
  return new Date(leto, mesec - 1, dan, 12, 0, 0, 0);
}

// Prišteje ali odšteje dneve in vrne nov ključ YYYY-MM-DD.
export function dodajDni(zapis: string, dni: number): string {
  const datum = razcleniDatum(zapis);
  datum.setDate(datum.getDate() + dni);
  return lokalniDatum(datum);
}

// "sobota, 20. december 2026"
export function dolgiDatum(zapis: string): string {
  const datum = razcleniDatum(zapis);
  return `${DNEVI_V_TEDNU[datum.getDay()]}, ${datum.getDate()}. ${MESECI[datum.getMonth()]} ${datum.getFullYear()}`;
}

// "20. december 2026"
export function datumBrezDneva(zapis: string): string {
  const datum = razcleniDatum(zapis);
  return `${datum.getDate()}. ${MESECI[datum.getMonth()]} ${datum.getFullYear()}`;
}

// Iz ISO zapisa (npr. casPrijave) naredi "20. december 2026".
export function datumIzIso(isoZapis: string): string {
  const datum = new Date(isoZapis);
  if (Number.isNaN(datum.getTime())) return '';
  return `${datum.getDate()}. ${MESECI[datum.getMonth()]} ${datum.getFullYear()}`;
}

// "pon", "tor", ...
export function kratekDan(zapis: string): string {
  return KRATKI_DNEVI[razcleniDatum(zapis).getDay()];
}

// "20."
export function stevilkaDneva(zapis: string): string {
  return `${razcleniDatum(zapis).getDate()}.`;
}

// Zaporedna številka dneva v letu (0 = 1. januar), uporabno za izbiro misli dneva.
export function danVLetu(zapis: string): number {
  const datum = razcleniDatum(zapis);
  const zacetekLeta = new Date(datum.getFullYear(), 0, 1, 12, 0, 0, 0);
  return Math.floor((datum.getTime() - zacetekLeta.getTime()) / 86400000);
}
