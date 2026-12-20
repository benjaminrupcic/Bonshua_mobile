// Slovenske sklonitve in kratka besedila za vmesnik.

// 1 dan, 2 dneva, 3 dnevi, 4 dnevi, 5 dni ...
export function oblikaDni(stevilo: number): string {
  const n = Math.abs(stevilo);
  const zadnjiDve = n % 100;
  if (zadnjiDve === 1) return 'dan';
  if (zadnjiDve === 2) return 'dneva';
  if (zadnjiDve === 3 || zadnjiDve === 4) return 'dnevi';
  return 'dni';
}

// 1 naloga, 2 nalogi, 3 naloge, 4 naloge, 5 nalog ...
export function oblikaNalog(stevilo: number): string {
  const n = Math.abs(stevilo);
  const zadnjiDve = n % 100;
  if (zadnjiDve === 1) return 'naloga';
  if (zadnjiDve === 2) return 'nalogi';
  if (zadnjiDve === 3 || zadnjiDve === 4) return 'naloge';
  return 'nalog';
}

// 1 člen, 2 člena, 3 členi, 4 členi, 5 členov ...
export function oblikaClenov(stevilo: number): string {
  const n = Math.abs(stevilo);
  const zadnjiDve = n % 100;
  if (zadnjiDve === 1) return 'člen';
  if (zadnjiDve === 2) return 'člena';
  if (zadnjiDve === 3 || zadnjiDve === 4) return 'členi';
  return 'členov';
}

// Pozdrav glede na uro v dnevu.
export function pozdravGledeNaUro(datum: Date = new Date()): string {
  const ura = datum.getHours();
  if (ura >= 4 && ura < 10) return 'Dobro jutro';
  if (ura >= 10 && ura < 18) return 'Dober dan';
  return 'Dober večer';
}

// Prva črka imena za avatar.
export function zacetnica(ime: string): string {
  const ocisceno = ime.trim();
  return ocisceno.length > 0 ? ocisceno.charAt(0).toUpperCase() : '?';
}
