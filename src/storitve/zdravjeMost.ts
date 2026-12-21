import { Platform } from 'react-native';
import type { DnevniPregled } from '../vrste';
import { ustvariAndroidPlatformniAdapter } from './zdravjeAndroid';

// Enoten podatkovni model za statistiko na domačem zaslonu.
// Vsaka metrika nosi podatek o razpoložljivosti, viru in vrednosti.
// Zasloni ne poznajo posameznih platform, zato je kasneje mogoče dodati
// iOS adapter (HealthKit + EventKit) brez sprememb zaslonov.

export type VirPodatkov =
  | 'health_connect'
  | 'health_kit'
  | 'calendar'
  | 'event_kit'
  | 'local'
  | 'none';

export type IdVira = 'health_connect' | 'koledar';

export type StanjeVira =
  | 'ni_na_voljo'
  | 'izklopljeno'
  | 'ni_povezano'
  | 'povezano'
  | 'dovoljenje_zavrnjeno'
  | 'napaka';

export type VirAdapterja = Exclude<VirPodatkov, 'none' | 'local'>;

export type Metrika<TVrednost = number> = {
  id: string;
  naslov: string;
  vrednost: TVrednost | null;
  available: boolean;
  source: VirPodatkov;
  enota?: string;
  opis?: string;
};

export type VidnaMetrika<TVrednost> = Metrika<TVrednost> & {
  available: true;
  vrednost: TVrednost;
};

export type KoledarskiDogodek = {
  id: string;
  naslov: string;
  zacetek: string;
  konec: string;
  celDan: boolean;
  lokacija?: string;
};

export type SuroviZdravstveniPodatki = {
  koraki: number | null;
  spanecMinut: number | null;
  vadbe: number | null;
  vodaMl: number | null;
  srceBpm: number | null;
  prehranaKcal: number | null;
};

export type RezultatVira<T> =
  | { uspeh: true; podatki: T; source: VirAdapterja }
  | { uspeh: false; stanje: StanjeVira; sporocilo: string; source: 'none' };

export interface ZdravstveniAdapter {
  readonly id: 'health_connect' | 'health_kit';
  readonly naziv: string;
  jeNaVoljo(): boolean;
  zahtevajDovoljenje(): Promise<boolean>;
  preberiDanes(datum: string): Promise<RezultatVira<SuroviZdravstveniPodatki>>;
}

export interface KoledarskiAdapter {
  readonly id: 'calendar' | 'event_kit';
  readonly naziv: string;
  jeNaVoljo(): boolean;
  zahtevajDovoljenje(): Promise<boolean>;
  preberiDogodkeDanes(
    datum: string
  ): Promise<RezultatVira<KoledarskiDogodek[]>>;
}

export type PlatformniAdapter = {
  platforma: 'android' | 'ios' | 'web' | 'drugo';
  zdravje: ZdravstveniAdapter | null;
  koledar: KoledarskiAdapter | null;
};

export type NastavitveVirov = {
  healthConnect: boolean;
  koledar: boolean;
};

export const PRIVZETE_NASTAVITVE: NastavitveVirov = {
  healthConnect: true,
  koledar: true,
};

export type StatusVira = {
  id: IdVira;
  naziv: string;
  opis: string;
  vklopljen: boolean;
  naVoljo: boolean;
  stanje: StanjeVira;
  sporocilo: string;
};

export type RezultatSinhronizacije = {
  zdravje: RezultatVira<SuroviZdravstveniPodatki>;
  koledar: RezultatVira<KoledarskiDogodek[]>;
  statusi: StatusVira[];
  casSinhronizacije: string;
};

export type LokalniPodatki = {
  uporabnikPrijavljen: boolean;
  opravljenihDanes: number;
  zaporedje: number;
  dnevi: DnevniPregled[];
};

export type ZdravjeMetrike = {
  koraki: Metrika<number>;
  spanec: Metrika<number>;
  vadbe: Metrika<number>;
  voda: Metrika<number>;
  srce: Metrika<number>;
  prehrana: Metrika<number>;
  koledar: Metrika<KoledarskiDogodek[]>;
  naloge: Metrika<number>;
  zaporedje: Metrika<number>;
  sedemDni: Metrika<DnevniPregled[]>;
};

// ---------- Registracija platformnih adapterjev ----------

let platformniAdapter: PlatformniAdapter | null = null;

// Za teste oziroma prihodnji iOS adapter (HealthKit + EventKit).
export function nastaviPlatformniAdapter(
  adapter: PlatformniAdapter | null
): void {
  platformniAdapter = adapter;
}

// Na Androidu vrnemo prava adapterja za Health Connect in sistemski koledar.
// Modula se naložita šele ob klicu (glej zdravjeAndroid.ts), zato ta funkcija
// deluje tudi v Expo Go in na platformah brez nativnih modulov.
export function ustvariPrivzetiPlatformniAdapter(): PlatformniAdapter {
  const platforma: PlatformniAdapter['platforma'] =
    Platform.OS === 'android'
      ? 'android'
      : Platform.OS === 'ios'
        ? 'ios'
        : Platform.OS === 'web'
          ? 'web'
          : 'drugo';

  if (platforma === 'android') {
    return ustvariAndroidPlatformniAdapter();
  }

  return {
    platforma,
    zdravje: null,
    koledar: null,
  };
}

export function pridobiPlatformniAdapter(): PlatformniAdapter {
  return platformniAdapter ?? ustvariPrivzetiPlatformniAdapter();
}

function varnoNaVoljo(adapter: { jeNaVoljo(): boolean } | null): boolean {
  if (!adapter) return false;
  try {
    return adapter.jeNaVoljo();
  } catch (napaka) {
    console.warn('Bonshua: preverjanje nativnega modula ni uspelo.', napaka);
    return false;
  }
}

function nazivVira(id: IdVira): string {
  return id === 'health_connect' ? 'Health Connect' : 'Sistemski koledar';
}

function opisVira(id: IdVira): string {
  return id === 'health_connect'
    ? 'Koraki, spanec, vadbe, voda, srce in prehrana (samo branje).'
    : 'Današnji dogodki iz sistemskega koledarja (samo branje).';
}

function sporociloNiNaVoljo(id: IdVira): string {
  return id === 'health_connect'
    ? 'Ni na voljo v tej različici aplikacije (nativni modul Health Connect manjka).'
    : 'Ni na voljo v tej različici aplikacije (nativni modul Koledar manjka).';
}

function narediStatus(
  id: IdVira,
  vklopljen: boolean,
  naVoljo: boolean,
  stanje: StanjeVira,
  sporocilo: string
): StatusVira {
  return {
    id,
    naziv: nazivVira(id),
    opis: opisVira(id),
    vklopljen,
    naVoljo,
    stanje,
    sporocilo,
  };
}

// Statusi pred prvo sinhronizacijo (ali ko uporabnik še ni prijavljen).
export function ustvariZacetneStatuse(
  nastavitve: NastavitveVirov,
  adapter: PlatformniAdapter = pridobiPlatformniAdapter()
): StatusVira[] {
  const zdravjeNaVoljo = varnoNaVoljo(adapter.zdravje);
  const koledarNaVoljo = varnoNaVoljo(adapter.koledar);

  const zdravje: StatusVira = !nastavitve.healthConnect
    ? narediStatus(
        'health_connect',
        false,
        zdravjeNaVoljo,
        'izklopljeno',
        'Vir je izklopljen.'
      )
    : zdravjeNaVoljo
      ? narediStatus(
          'health_connect',
          true,
          true,
          'ni_povezano',
          'Čaka na sinhronizacijo.'
        )
      : narediStatus(
          'health_connect',
          true,
          false,
          'ni_na_voljo',
          sporociloNiNaVoljo('health_connect')
        );

  const koledar: StatusVira = !nastavitve.koledar
    ? narediStatus(
        'koledar',
        false,
        koledarNaVoljo,
        'izklopljeno',
        'Vir je izklopljen.'
      )
    : koledarNaVoljo
      ? narediStatus(
          'koledar',
          true,
          true,
          'ni_povezano',
          'Čaka na sinhronizacijo.'
        )
      : narediStatus(
          'koledar',
          true,
          false,
          'ni_na_voljo',
          sporociloNiNaVoljo('koledar')
        );

  return [zdravje, koledar];
}

function statusIzRezultata(
  id: IdVira,
  vklopljen: boolean,
  naVoljo: boolean,
  rezultat: RezultatVira<unknown>
): StatusVira {
  if (!vklopljen) {
    return narediStatus(id, false, naVoljo, 'izklopljeno', 'Vir je izklopljen.');
  }
  if (!naVoljo) {
    return narediStatus(id, true, false, 'ni_na_voljo', sporociloNiNaVoljo(id));
  }
  if (rezultat.uspeh) {
    return narediStatus(
      id,
      true,
      true,
      'povezano',
      'Povezano. Podatki so osveženi.'
    );
  }
  return narediStatus(id, true, true, rezultat.stanje, rezultat.sporocilo);
}

// Hkrati prebere Health Connect in sistemski koledar (če sta vklopljena).
// Vsaka napaka ali manjkajoč nativni modul se spremeni v available: false,
// zato aplikacija nikoli ne pade zaradi nedosegljivega vira.
export async function sinhronizirajVire(vhod: {
  datum: string;
  nastavitve: NastavitveVirov;
  adapter?: PlatformniAdapter;
  // Prošnje za dovoljenja sprožimo le ob uporabnikovi akciji (gumb Sinhroniziraj),
  // ne ob samodejni sinhronizaciji ob zagonu.
  zahtevajDovoljenja?: boolean;
}): Promise<RezultatSinhronizacije> {
  const adapter = vhod.adapter ?? pridobiPlatformniAdapter();
  const healthAdapter = adapter.zdravje;
  const koledarAdapter = adapter.koledar;
  const zdravjeNaVoljo = varnoNaVoljo(healthAdapter);
  const koledarNaVoljo = varnoNaVoljo(koledarAdapter);

  let zdravje: RezultatVira<SuroviZdravstveniPodatki>;
  if (!vhod.nastavitve.healthConnect) {
    zdravje = {
      uspeh: false,
      stanje: 'izklopljeno',
      sporocilo: 'Health Connect je izklopljen.',
      source: 'none',
    };
  } else if (!healthAdapter || !zdravjeNaVoljo) {
    zdravje = {
      uspeh: false,
      stanje: 'ni_na_voljo',
      sporocilo: sporociloNiNaVoljo('health_connect'),
      source: 'none',
    };
  } else {
    try {
      if (vhod.zahtevajDovoljenja) {
        await healthAdapter.zahtevajDovoljenje();
      }
      zdravje = await healthAdapter.preberiDanes(vhod.datum);
    } catch (napaka) {
      console.warn(
        'Bonshua: branje podatkov Health Connect ni uspelo.',
        napaka
      );
      zdravje = {
        uspeh: false,
        stanje: 'napaka',
        sporocilo:
          'Sinhronizacija Health Connect ni uspela. Poskusi znova.',
        source: 'none',
      };
    }
  }

  let koledar: RezultatVira<KoledarskiDogodek[]>;
  if (!vhod.nastavitve.koledar) {
    koledar = {
      uspeh: false,
      stanje: 'izklopljeno',
      sporocilo: 'Sistemski koledar je izklopljen.',
      source: 'none',
    };
  } else if (!koledarAdapter || !koledarNaVoljo) {
    koledar = {
      uspeh: false,
      stanje: 'ni_na_voljo',
      sporocilo: sporociloNiNaVoljo('koledar'),
      source: 'none',
    };
  } else {
    try {
      if (vhod.zahtevajDovoljenja) {
        await koledarAdapter.zahtevajDovoljenje();
      }
      koledar = await koledarAdapter.preberiDogodkeDanes(vhod.datum);
    } catch (napaka) {
      console.warn(
        'Bonshua: branje dogodkov iz koledarja ni uspelo.',
        napaka
      );
      koledar = {
        uspeh: false,
        stanje: 'napaka',
        sporocilo:
          'Sinhronizacija koledarja ni uspela. Poskusi znova.',
        source: 'none',
      };
    }
  }

  const statusi = [
    statusIzRezultata(
      'health_connect',
      vhod.nastavitve.healthConnect,
      zdravjeNaVoljo,
      zdravje
    ),
    statusIzRezultata(
      'koledar',
      vhod.nastavitve.koledar,
      koledarNaVoljo,
      koledar
    ),
  ];

  return {
    zdravje,
    koledar,
    statusi,
    casSinhronizacije: new Date().toISOString(),
  };
}

// ---------- Gradnja enotnih metrik ----------

function praznaMetrika<T>(
  id: string,
  naslov: string,
  opis?: string
): Metrika<T> {
  return {
    id,
    naslov,
    vrednost: null,
    available: false,
    source: 'none',
    ...(opis ? { opis } : {}),
  };
}

export function ustvariPrazneMetrike(): ZdravjeMetrike {
  return {
    koraki: praznaMetrika<number>('koraki', 'Koraki', 'Današnji koraki'),
    spanec: praznaMetrika<number>('spanec', 'Spanec', 'Spanec ponoči'),
    vadbe: praznaMetrika<number>('vadbe', 'Vadbe', 'Vadbe danes'),
    voda: praznaMetrika<number>('voda', 'Voda', 'Popita voda danes'),
    srce: praznaMetrika<number>('srce', 'Srce', 'Povprečni utrip danes'),
    prehrana: praznaMetrika<number>(
      'prehrana',
      'Prehrana',
      'Energija hrane danes'
    ),
    koledar: praznaMetrika<KoledarskiDogodek[]>(
      'koledar',
      'Današnji dogodki',
      'Dogodki iz sistemskega koledarja'
    ),
    naloge: praznaMetrika<number>(
      'naloge',
      'Današnje naloge',
      'Opravljene jutranje naloge'
    ),
    zaporedje: praznaMetrika<number>(
      'zaporedje',
      'Zaporedni dnevi',
      'Zaporedni zaključeni dnevi'
    ),
    sedemDni: praznaMetrika<DnevniPregled[]>(
      'sedemDni',
      'Zadnjih 7 dni',
      'Odstotek opravljenih nalog po dnevih'
    ),
  };
}

function razporediDogodke(
  dogodki: KoledarskiDogodek[]
): KoledarskiDogodek[] {
  return [...dogodki].sort((a, b) => {
    if (a.celDan !== b.celDan) return a.celDan ? -1 : 1;
    return new Date(a.zacetek).getTime() - new Date(b.zacetek).getTime();
  });
}

export function sestaviMetrike(vhod: {
  lokalno: LokalniPodatki;
  rezultat: RezultatSinhronizacije | null;
  nastavitve: NastavitveVirov;
}): ZdravjeMetrike {
  const { lokalno, rezultat, nastavitve } = vhod;
  const zdravje =
    rezultat && nastavitve.healthConnect && rezultat.zdravje.uspeh
      ? rezultat.zdravje
      : null;
  const koledar =
    rezultat && nastavitve.koledar && rezultat.koledar.uspeh
      ? rezultat.koledar
      : null;

  const korakiRaw = zdravje?.podatki.koraki ?? null;
  const koraki: Metrika<number> =
    zdravje && korakiRaw !== null && Number.isFinite(korakiRaw)
      ? {
          id: 'koraki',
          naslov: 'Koraki',
          vrednost: Math.max(0, Math.round(korakiRaw)),
          available: true,
          source: zdravje.source,
          enota: 'korakov',
          opis: 'Današnji koraki',
        }
      : praznaMetrika<number>('koraki', 'Koraki', 'Današnji koraki');

  const spanecRaw = zdravje?.podatki.spanecMinut ?? null;
  const spanec: Metrika<number> =
    zdravje && spanecRaw !== null && spanecRaw > 0
      ? {
          id: 'spanec',
          naslov: 'Spanec',
          vrednost: Math.round(spanecRaw),
          available: true,
          source: zdravje.source,
          enota: 'min',
          opis: 'Spanec ponoči',
        }
      : praznaMetrika<number>('spanec', 'Spanec', 'Spanec ponoči');

  const vadbeRaw = zdravje?.podatki.vadbe ?? null;
  const vadbe: Metrika<number> =
    zdravje && vadbeRaw !== null && vadbeRaw > 0
      ? {
          id: 'vadbe',
          naslov: 'Vadbe',
          vrednost: Math.round(vadbeRaw),
          available: true,
          source: zdravje.source,
          opis: 'Vadbe danes',
        }
      : praznaMetrika<number>('vadbe', 'Vadbe', 'Vadbe danes');

  const vodaRaw = zdravje?.podatki.vodaMl ?? null;
  const voda: Metrika<number> =
    zdravje && vodaRaw !== null && vodaRaw > 0
      ? {
          id: 'voda',
          naslov: 'Voda',
          vrednost: Math.round(vodaRaw),
          available: true,
          source: zdravje.source,
          enota: 'ml',
          opis: 'Popita voda danes',
        }
      : praznaMetrika<number>('voda', 'Voda', 'Popita voda danes');

  const srceRaw = zdravje?.podatki.srceBpm ?? null;
  const srce: Metrika<number> =
    zdravje && srceRaw !== null && srceRaw > 0
      ? {
          id: 'srce',
          naslov: 'Srce',
          vrednost: Math.round(srceRaw),
          available: true,
          source: zdravje.source,
          enota: 'bpm',
          opis: 'Povprečni utrip danes',
        }
      : praznaMetrika<number>('srce', 'Srce', 'Povprečni utrip danes');

  const prehranaRaw = zdravje?.podatki.prehranaKcal ?? null;
  const prehrana: Metrika<number> =
    zdravje && prehranaRaw !== null && prehranaRaw > 0
      ? {
          id: 'prehrana',
          naslov: 'Prehrana',
          vrednost: Math.round(prehranaRaw),
          available: true,
          source: zdravje.source,
          enota: 'kcal',
          opis: 'Energija hrane danes',
        }
      : praznaMetrika<number>(
          'prehrana',
          'Prehrana',
          'Energija hrane danes'
        );

  const koledarMetrika: Metrika<KoledarskiDogodek[]> = koledar
    ? {
        id: 'koledar',
        naslov: 'Današnji dogodki',
        vrednost: razporediDogodke(koledar.podatki),
        available: true,
        source: koledar.source,
        opis: 'Dogodki iz sistemskega koledarja',
      }
    : praznaMetrika<KoledarskiDogodek[]>(
        'koledar',
        'Današnji dogodki',
        'Dogodki iz sistemskega koledarja'
      );

  const naloge: Metrika<number> = lokalno.uporabnikPrijavljen
    ? {
        id: 'naloge',
        naslov: 'Današnje naloge',
        vrednost: lokalno.opravljenihDanes,
        available: true,
        source: 'local',
        opis: 'Opravljene jutranje naloge',
      }
    : praznaMetrika<number>(
        'naloge',
        'Današnje naloge',
        'Opravljene jutranje naloge'
      );

  const zaporedje: Metrika<number> = lokalno.uporabnikPrijavljen
    ? {
        id: 'zaporedje',
        naslov: 'Zaporedni dnevi',
        vrednost: lokalno.zaporedje,
        available: true,
        source: 'local',
        enota: 'dni',
        opis: 'Zaporedni zaključeni dnevi',
      }
    : praznaMetrika<number>(
        'zaporedje',
        'Zaporedni dnevi',
        'Zaporedni zaključeni dnevi'
      );

  const imaTedenskihPodatkov =
    lokalno.uporabnikPrijavljen &&
    lokalno.dnevi.some((dan) => dan.opravljenih > 0);
  const sedemDni: Metrika<DnevniPregled[]> = imaTedenskihPodatkov
    ? {
        id: 'sedemDni',
        naslov: 'Zadnjih 7 dni',
        vrednost: lokalno.dnevi,
        available: true,
        source: 'local',
        opis: 'Odstotek opravljenih nalog po dnevih',
      }
    : praznaMetrika<DnevniPregled[]>(
        'sedemDni',
        'Zadnjih 7 dni',
        'Odstotek opravljenih nalog po dnevih'
      );

  return {
    koraki,
    spanec,
    vadbe,
    voda,
    srce,
    prehrana,
    koledar: koledarMetrika,
    naloge,
    zaporedje,
    sedemDni,
  };
}

// Kartica/graf se izriše le, če je vir razpoložljiv in vrednost vsebuje podatke.
export function jeMetrikaVidna<T>(
  metrika: Metrika<T>
): metrika is VidnaMetrika<T> {
  if (
    !metrika.available ||
    metrika.vrednost === null ||
    metrika.vrednost === undefined
  ) {
    return false;
  }
  const vrednost: unknown = metrika.vrednost;
  if (Array.isArray(vrednost)) return vrednost.length > 0;
  if (typeof vrednost === 'number') return Number.isFinite(vrednost);
  if (typeof vrednost === 'string') return vrednost.trim().length > 0;
  return true;
}

export function oznakaVira(source: VirPodatkov): string {
  switch (source) {
    case 'health_connect':
      return 'Health Connect';
    case 'health_kit':
      return 'Apple Health';
    case 'calendar':
    case 'event_kit':
      return 'Koledar';
    case 'local':
      return 'Bonshua';
    default:
      return '';
  }
}
