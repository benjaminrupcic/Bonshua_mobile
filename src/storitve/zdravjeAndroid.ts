import { PermissionsAndroid, Platform } from 'react-native';
import { isRunningInExpoGo } from 'expo';
import { lokalniDatum } from '../podatki/datum';
import type { Permission } from 'react-native-health-connect';
import type {
  KoledarskiAdapter,
  KoledarskiDogodek,
  PlatformniAdapter,
  RezultatVira,
  StanjeVira,
  SuroviZdravstveniPodatki,
  ZdravstveniAdapter,
} from './zdravjeMost';

type ModulHealthConnect = typeof import('react-native-health-connect');
type ModulKoledar = typeof import('expo-calendar');

// Vse vrste zapisov, ki jih beremo iz Health Connecta.
// Manifest v app.json mora vsebovati ustrezna dovoljenja READ_*.
const ZAHTEVANA_DOVOLJENJA: readonly Permission[] = [
  { accessType: 'read', recordType: 'Steps' },
  { accessType: 'read', recordType: 'SleepSession' },
  { accessType: 'read', recordType: 'ExerciseSession' },
  { accessType: 'read', recordType: 'Hydration' },
  { accessType: 'read', recordType: 'HeartRate' },
  { accessType: 'read', recordType: 'Nutrition' },
];

const SPOROCILO_DOVOLJENJE_HEALTH =
  'Dovoljenje ni podeljeno. Pritisni »Sinhroniziraj« in omogoči branje podatkov.';
const SPOROCILO_DOVOLJENJE_KOLEDAR =
  'Dovoljenje za koledar ni podeljeno. Pritisni »Sinhroniziraj« in omogoči dostop.';

// Nativna modula naložimo šele ob prvem klicu in znotraj try/catch.
// Tako aplikacija v Expo Go ali starejšem APK-ju brez modulov ne pade,
// ampak vir preprosto prikaže kot "Ni na voljo".
let nalozenHealthConnect: ModulHealthConnect | null | undefined;
let nalozenKoledar: ModulKoledar | null | undefined;

function pridobiHealthConnect(): ModulHealthConnect | null {
  if (nalozenHealthConnect !== undefined) return nalozenHealthConnect;

  if (Platform.OS !== 'android' || isRunningInExpoGo()) {
    nalozenHealthConnect = null;
    return null;
  }

  try {
    const modul = require('react-native-health-connect') as ModulHealthConnect;
    nalozenHealthConnect =
      modul && typeof modul.getSdkStatus === 'function' ? modul : null;
  } catch (napaka) {
    console.warn('Bonshua: modul Health Connect ni na voljo.', napaka);
    nalozenHealthConnect = null;
  }
  return nalozenHealthConnect;
}

function pridobiKoledar(): ModulKoledar | null {
  if (nalozenKoledar !== undefined) return nalozenKoledar;

  if (Platform.OS !== 'android' || isRunningInExpoGo()) {
    nalozenKoledar = null;
    return null;
  }

  try {
    const modul = require('expo-calendar') as ModulKoledar;
    nalozenKoledar =
      modul &&
      typeof modul.getCalendars === 'function' &&
      typeof modul.listEvents === 'function'
        ? modul
        : null;
  } catch (napaka) {
    console.warn('Bonshua: modul Koledar ni na voljo.', napaka);
    nalozenKoledar = null;
  }
  return nalozenKoledar;
}

function napakaVira<T>(
  stanje: StanjeVira,
  sporocilo: string
): RezultatVira<T> {
  return { uspeh: false, stanje, sporocilo, source: 'none' };
}

function jeDovoljenjePodeljeno(
  podeljena: ReadonlyArray<{ accessType: string; recordType: string }>,
  recordType: string
): boolean {
  return podeljena.some(
    (dovoljenje) =>
      dovoljenje.accessType === 'read' &&
      dovoljenje.recordType === recordType
  );
}

type CasovnaOkna = {
  zacetekDneva: Date;
  konecObdobja: Date;
  spanecZacetek: Date;
  spanecKonec: Date;
};

function izracunajCasovnaOkna(datum: string): CasovnaOkna {
  const deli = datum.split('-').map(Number);
  const leto = deli[0] ?? new Date().getFullYear();
  const mesec = deli[1] ?? 1;
  const dan = deli[2] ?? 1;

  const zacetekDneva = new Date(leto, mesec - 1, dan, 0, 0, 0, 0);
  const konecDneva = new Date(leto, mesec - 1, dan, 23, 59, 59, 999);
  const zdaj = new Date();
  const jeDanes = lokalniDatum(zdaj) === lokalniDatum(zacetekDneva);

  // Podatki za današnji dan segajo od polnoči do zdaj (oziroma do konca dneva).
  const konecObdobja =
    jeDanes && zdaj.getTime() < konecDneva.getTime() ? zdaj : konecDneva;

  // Spanec ponoči: seje, ki se končajo danes in segajo v noč od včeraj 18:00.
  const spanecZacetek = new Date(leto, mesec - 1, dan - 1, 18, 0, 0, 0);
  const spanecKonecNaRocno = new Date(leto, mesec - 1, dan, 12, 0, 0, 0);
  const spanecKonec =
    jeDanes && zdaj.getTime() < spanecKonecNaRocno.getTime()
      ? zdaj
      : spanecKonecNaRocno;

  return { zacetekDneva, konecObdobja, spanecZacetek, spanecKonec };
}

function ustvariFilterObdobja(zacetek: Date, konec: Date) {
  return {
    operator: 'between' as const,
    startTime: zacetek.toISOString(),
    endTime: konec.toISOString(),
  };
}

// ---------- Health Connect ----------

async function zahtevajHealthConnectDovoljenje(): Promise<boolean> {
  const modul = pridobiHealthConnect();
  if (!modul) return false;

  try {
    const status = await modul.getSdkStatus();
    if (status !== modul.SdkAvailabilityStatus.SDK_AVAILABLE) return false;

    const inicializiran = await modul.initialize();
    if (!inicializiran) return false;

    const podeljena = await modul.getGrantedPermissions();
    const manjkajoca = ZAHTEVANA_DOVOLJENJA.filter(
      (dovoljenje) =>
        !jeDovoljenjePodeljeno(podeljena, dovoljenje.recordType)
    );
    if (manjkajoca.length === 0) return true;

    await modul.requestPermission(manjkajoca);

    const poProsnji = await modul.getGrantedPermissions();
    return ZAHTEVANA_DOVOLJENJA.some((dovoljenje) =>
      jeDovoljenjePodeljeno(poProsnji, dovoljenje.recordType)
    );
  } catch (napaka) {
    console.warn(
      'Bonshua: prošnja za dovoljenje Health Connect ni uspela.',
      napaka
    );
    return false;
  }
}

async function preberiHealthConnect(
  datum: string
): Promise<RezultatVira<SuroviZdravstveniPodatki>> {
  const modul = pridobiHealthConnect();
  if (!modul) {
    return napakaVira(
      'ni_na_voljo',
      'Health Connect ni na voljo v tej različici aplikacije.'
    );
  }

  try {
    const status = await modul.getSdkStatus();
    if (
      status === modul.SdkAvailabilityStatus.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED
    ) {
      return napakaVira(
        'ni_na_voljo',
        'Health Connect je treba posodobiti, da bo deloval.'
      );
    }
    if (status !== modul.SdkAvailabilityStatus.SDK_AVAILABLE) {
      return napakaVira(
        'ni_na_voljo',
        'Health Connect ni nameščen ali podprt na tej napravi (potreben je Android 8 ali novejši).'
      );
    }

    const inicializiran = await modul.initialize();
    if (!inicializiran) {
      return napakaVira(
        'napaka',
        'Health Connect se ni mogel zagnati. Poskusi znova.'
      );
    }

    const podeljena = await modul.getGrantedPermissions();
    const dovoljeneVrste = new Set(
      podeljena
        .filter((dovoljenje) => dovoljenje.accessType === 'read')
        .map((dovoljenje) => dovoljenje.recordType)
    );
    const uporabnaDovoljenja = ZAHTEVANA_DOVOLJENJA.filter((dovoljenje) =>
      dovoljeneVrste.has(dovoljenje.recordType)
    );
    if (uporabnaDovoljenja.length === 0) {
      return napakaVira('dovoljenje_zavrnjeno', SPOROCILO_DOVOLJENJE_HEALTH);
    }

    const okna = izracunajCasovnaOkna(datum);
    const filterDanes = ustvariFilterObdobja(
      okna.zacetekDneva,
      okna.konecObdobja
    );
    const filterSpanec = ustvariFilterObdobja(
      okna.spanecZacetek,
      okna.spanecKonec
    );

    const podatki: SuroviZdravstveniPodatki = {
      koraki: null,
      spanecMinut: null,
      vadbe: null,
      vodaMl: null,
      srceBpm: null,
      prehranaKcal: null,
    };

    const opravila: Promise<void>[] = [];
    let uspelo = 0;

    const dodajOpravilo = (
      recordType: Permission['recordType'],
      delo: () => Promise<void>
    ) => {
      if (!dovoljeneVrste.has(recordType)) return;
      opravila.push(
        delo()
          .then(() => {
            uspelo += 1;
          })
          .catch((napaka) => {
            console.warn(
              `Bonshua: branje Health Connect (${recordType}) ni uspelo.`,
              napaka
            );
          })
      );
    };

    dodajOpravilo('Steps', async () => {
      const rezultat = await modul.aggregateRecord({
        recordType: 'Steps',
        timeRangeFilter: filterDanes,
      });
      podatki.koraki =
        Number.isFinite(rezultat.COUNT_TOTAL) && rezultat.COUNT_TOTAL >= 0
          ? rezultat.COUNT_TOTAL
          : null;
    });

    dodajOpravilo('SleepSession', async () => {
      // Seje, ki segajo v današnji dan (konec po lokalni polnoči), seštejemo
      // v celoti, da spanec ponoči zajame tudi sejo od včeraj zvečer.
      const { records } = await modul.readRecords('SleepSession', {
        timeRangeFilter: filterSpanec,
      });
      const zacetekDnevaMs = okna.zacetekDneva.getTime();
      const skupajMs = records.reduce((vsota, seja) => {
        const zacetek = new Date(seja.startTime).getTime();
        const konec = new Date(seja.endTime).getTime();
        if (
          !Number.isFinite(zacetek) ||
          !Number.isFinite(konec) ||
          konec <= zacetek ||
          konec <= zacetekDnevaMs
        ) {
          return vsota;
        }
        return vsota + (konec - zacetek);
      }, 0);
      const minute = skupajMs / 60000;
      podatki.spanecMinut =
        Number.isFinite(minute) && minute > 0 ? minute : null;
    });

    dodajOpravilo('ExerciseSession', async () => {
      const { records } = await modul.readRecords('ExerciseSession', {
        timeRangeFilter: filterDanes,
      });
      podatki.vadbe = records.length;
    });

    dodajOpravilo('Hydration', async () => {
      const rezultat = await modul.aggregateRecord({
        recordType: 'Hydration',
        timeRangeFilter: filterDanes,
      });
      const ml = rezultat.VOLUME_TOTAL.inMilliliters;
      podatki.vodaMl = Number.isFinite(ml) && ml > 0 ? ml : null;
    });

    dodajOpravilo('HeartRate', async () => {
      const rezultat = await modul.aggregateRecord({
        recordType: 'HeartRate',
        timeRangeFilter: filterDanes,
      });
      const meritve = rezultat.MEASUREMENTS_COUNT;
      const povprecje = rezultat.BPM_AVG;
      podatki.srceBpm =
        Number.isFinite(meritve) &&
        meritve > 0 &&
        Number.isFinite(povprecje) &&
        povprecje > 0
          ? Math.round(povprecje)
          : null;
    });

    dodajOpravilo('Nutrition', async () => {
      const rezultat = await modul.aggregateRecord({
        recordType: 'Nutrition',
        timeRangeFilter: filterDanes,
      });
      const kcal = rezultat.ENERGY_TOTAL.inKilocalories;
      podatki.prehranaKcal =
        Number.isFinite(kcal) && kcal > 0 ? kcal : null;
    });

    await Promise.all(opravila);

    if (opravila.length > 0 && uspelo === 0) {
      return napakaVira(
        'napaka',
        'Podatkov iz Health Connect ni bilo mogoče prebrati. Poskusi znova.'
      );
    }

    return { uspeh: true, podatki, source: 'health_connect' };
  } catch (napaka) {
    console.warn('Bonshua: branje Health Connect ni uspelo.', napaka);
    return napakaVira(
      'napaka',
      'Sinhronizacija Health Connect ni uspela. Poskusi znova.'
    );
  }
}

export const healthConnectAdapter: ZdravstveniAdapter = {
  id: 'health_connect',
  naziv: 'Health Connect',
  jeNaVoljo: () => pridobiHealthConnect() !== null,
  zahtevajDovoljenje: zahtevajHealthConnectDovoljenje,
  preberiDanes: preberiHealthConnect,
};

// ---------- Sistemski koledar ----------

async function imaDovoljenjeZaKoledar(): Promise<boolean> {
  try {
    return await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.READ_CALENDAR
    );
  } catch (napaka) {
    console.warn(
      'Bonshua: preverjanje dovoljenja za koledar ni uspelo.',
      napaka
    );
    return false;
  }
}

async function zahtevajKoledarDovoljenje(): Promise<boolean> {
  if (!pridobiKoledar()) return false;

  try {
    if (await imaDovoljenjeZaKoledar()) return true;

    const rezultat = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.READ_CALENDAR,
      {
        title: 'Dostop do koledarja',
        message:
          'Bonshua potrebuje dostop do koledarja, da na domačem zaslonu prikaže današnje dogodke.',
        buttonPositive: 'Dovoli',
        buttonNegative: 'Zavrni',
      }
    );
    return rezultat === PermissionsAndroid.RESULTS.GRANTED;
  } catch (napaka) {
    console.warn(
      'Bonshua: prošnja za dovoljenje koledarja ni uspela.',
      napaka
    );
    return false;
  }
}

function vIsoZapis(vrednost: string | Date): string {
  const datum = vrednost instanceof Date ? vrednost : new Date(vrednost);
  return Number.isNaN(datum.getTime())
    ? String(vrednost)
    : datum.toISOString();
}

function izracunajDan(datum: string): { zacetek: Date; konec: Date } {
  const deli = datum.split('-').map(Number);
  const leto = deli[0] ?? new Date().getFullYear();
  const mesec = deli[1] ?? 1;
  const dan = deli[2] ?? 1;
  return {
    zacetek: new Date(leto, mesec - 1, dan, 0, 0, 0, 0),
    konec: new Date(leto, mesec - 1, dan, 23, 59, 59, 999),
  };
}

async function preberiDogodkeKoledarja(
  datum: string
): Promise<RezultatVira<KoledarskiDogodek[]>> {
  const modul = pridobiKoledar();
  if (!modul) {
    return napakaVira(
      'ni_na_voljo',
      'Sistemski koledar ni na voljo v tej različici aplikacije.'
    );
  }

  try {
    if (!(await imaDovoljenjeZaKoledar())) {
      return napakaVira('dovoljenje_zavrnjeno', SPOROCILO_DOVOLJENJE_KOLEDAR);
    }

    const koledarji = await modul.getCalendars();
    const vidniKoledarji = koledarji.filter(
      (koledar) => koledar.isVisible !== false
    );
    if (vidniKoledarji.length === 0) {
      return { uspeh: true, podatki: [], source: 'calendar' };
    }

    const { zacetek, konec } = izracunajDan(datum);
    const dogodki = await modul.listEvents(vidniKoledarji, zacetek, konec);

    const pretvorjeni: KoledarskiDogodek[] = dogodki.map(
      (dogodek, indeks) => {
        const zacetekIso = vIsoZapis(dogodek.startDate);
        const konecIso = vIsoZapis(dogodek.endDate);
        const naslov =
          typeof dogodek.title === 'string' ? dogodek.title.trim() : '';
        const lokacija =
          typeof dogodek.location === 'string'
            ? dogodek.location.trim()
            : '';

        return {
          id: `${dogodek.id || 'dogodek'}-${indeks}-${zacetekIso}`,
          naslov: naslov || 'Brez naslova',
          zacetek: zacetekIso,
          konec: konecIso,
          celDan: Boolean(dogodek.allDay),
          ...(lokacija ? { lokacija } : {}),
        };
      }
    );

    return { uspeh: true, podatki: pretvorjeni, source: 'calendar' };
  } catch (napaka) {
    console.warn(
      'Bonshua: branje dogodkov iz sistemskega koledarja ni uspelo.',
      napaka
    );
    return napakaVira(
      'napaka',
      'Sinhronizacija koledarja ni uspela. Poskusi znova.'
    );
  }
}

export const koledarskiAdapter: KoledarskiAdapter = {
  id: 'calendar',
  naziv: 'Sistemski koledar',
  jeNaVoljo: () => pridobiKoledar() !== null,
  zahtevajDovoljenje: zahtevajKoledarDovoljenje,
  preberiDogodkeDanes: preberiDogodkeKoledarja,
};

export function ustvariAndroidPlatformniAdapter(): PlatformniAdapter {
  return {
    platforma: 'android',
    zdravje: healthConnectAdapter,
    koledar: koledarskiAdapter,
  };
}
