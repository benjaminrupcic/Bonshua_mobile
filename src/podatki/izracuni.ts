import type {
  DnevniPregled,
  DnevniZapis,
  NalogaStatistika,
  Zgodovina,
} from '../vrste';
import { NALOGE, STEVILO_NALOG } from './naloge';
import { dodajDni } from './datum';

// Prešteje opravljene naloge v enem dnevu (0–7).
export function steviloOpravljenih(zapis?: DnevniZapis): number {
  if (!zapis) return 0;
  return NALOGE.reduce(
    (vsota, naloga) => vsota + (zapis[naloga.id] === true ? 1 : 0),
    0
  );
}

// Odstotek opravljenih nalog v enem dnevu (0–100).
export function odstotekOpravljenih(zapis?: DnevniZapis): number {
  return Math.round((steviloOpravljenih(zapis) / STEVILO_NALOG) * 100);
}

// Dan je zaključen, ko je opravljenih vseh 7 nalog.
export function jeDanZakljucen(zapis?: DnevniZapis): boolean {
  return steviloOpravljenih(zapis) === STEVILO_NALOG;
}

// Zaporedni zaključeni dnevi, ki segajo do danes (ali do včeraj, če danes še ni zaključen).
export function izracunajZaporedje(zgodovina: Zgodovina, danes: string): number {
  let stevec = 0;
  let datum = jeDanZakljucen(zgodovina[danes]) ? danes : dodajDni(danes, -1);

  while (jeDanZakljucen(zgodovina[datum])) {
    stevec += 1;
    datum = dodajDni(datum, -1);
  }

  return stevec;
}

// Skupno število dni, ko so bile opravljene vse naloge.
export function skupajZakljucenihDni(zgodovina: Zgodovina): number {
  return Object.keys(zgodovina).filter((datum) =>
    jeDanZakljucen(zgodovina[datum])
  ).length;
}

// Dnevi, ko je bila opravljena vsaj ena naloga.
export function steviloAktivnihDni(zgodovina: Zgodovina): number {
  return Object.keys(zgodovina).filter(
    (datum) => steviloOpravljenih(zgodovina[datum]) > 0
  ).length;
}

// Skupno število vseh opravljenih nalog skozi vso zgodovino.
export function skupajOpravljenihNalog(zgodovina: Zgodovina): number {
  return Object.keys(zgodovina).reduce(
    (vsota, datum) => vsota + steviloOpravljenih(zgodovina[datum]),
    0
  );
}

// Povprečni odstotek opravljenih nalog na aktivni dan (0–100).
export function povprecjeAktivnihDni(zgodovina: Zgodovina): number {
  const aktivniDnevi = steviloAktivnihDni(zgodovina);
  if (aktivniDnevi === 0) return 0;
  return Math.round(
    (skupajOpravljenihNalog(zgodovina) / (aktivniDnevi * STEVILO_NALOG)) * 100
  );
}

// Podatki za graf zadnjih 7 dni (od najstarejšega do današnjega).
export function zadnjihSedemDni(
  zgodovina: Zgodovina,
  danes: string
): DnevniPregled[] {
  const dnevi: DnevniPregled[] = [];

  for (let odmik = 6; odmik >= 0; odmik -= 1) {
    const datum = dodajDni(danes, -odmik);
    const zapis = zgodovina[datum];
    dnevi.push({
      datum,
      opravljenih: steviloOpravljenih(zapis),
      odstotek: odstotekOpravljenih(zapis),
      jeDanes: odmik === 0,
    });
  }

  return dnevi;
}

// Za vsako od 7 nalog: kolikokrat je bila opravljena in delež aktivnih dni.
export function statistikaPoNalogah(zgodovina: Zgodovina): NalogaStatistika[] {
  const aktivniDnevi = steviloAktivnihDni(zgodovina);
  const datumi = Object.keys(zgodovina);

  return NALOGE.map((naloga) => {
    const stevilo = datumi.reduce(
      (vsota, datum) =>
        vsota + (zgodovina[datum]?.[naloga.id] === true ? 1 : 0),
      0
    );
    const odstotek =
      aktivniDnevi > 0 ? Math.round((stevilo / aktivniDnevi) * 100) : 0;
    return { naloga, stevilo, odstotek };
  });
}
