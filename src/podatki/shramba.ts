import AsyncStorage from '@react-native-async-storage/async-storage';
import type { DnevniZapis, Uporabnik, Zgodovina } from '../vrste';
import {
  jeIdTeme,
  PRIVZETA_TEMA,
  type IdTeme,
} from '../teme';
import {
  PRIVZETE_NASTAVITVE,
  type NastavitveVirov,
} from '../storitve/zdravjeMost';
import { NALOGE } from './naloge';

// Ključi so usklajeni s spletno različico Bonshua:
// - bonshua_uporabnik: JSON { ime, casPrijave }
// - bonshua_aktivnosti_<kodirano ime>_<YYYY-MM-DD>: JSON { idNaloge: true/false }
const KLJUC_UPORABNIK = 'bonshua_uporabnik';
const PREDPONA_AKTIVNOSTI = 'bonshua_aktivnosti_';
const KLJUC_TEMA = 'bonshua_tema';
const KLJUC_NASTAVITVE_VIROV = 'bonshua_zdravje_nastavitve';
const GOSCI = 'gost';

// Starejša ključa prejšnje različice te Android aplikacije (za migracijo).
const STAR_KLJUC_UPORABNIK = 'bonshua_uporabnik_v1';
const STAR_KLJUC_DNEVNIKI = 'bonshua_dnevniki_v1';

const VZOREC_DATUMA = /^\d{4}-\d{2}-\d{2}$/;

function jeObjekt(vrednost: unknown): vrednost is Record<string, unknown> {
  return typeof vrednost === 'object' && vrednost !== null && !Array.isArray(vrednost);
}

// Ime normaliziramo v male črke brez presledkov na robu.
export function normalizirajIme(ime: string): string {
  return ime.trim().toLowerCase();
}

// Ime v ključu kodirano z encodeURIComponent (enako kot v spletni različici).
function kodirajIme(ime: string): string {
  return encodeURIComponent(normalizirajIme(ime) || GOSCI);
}

// Skupni ključ za posamezen dan uporabnika v lokalni shrambi.
export function kljucAktivnosti(ime: string, datum: string): string {
  return `${PREDPONA_AKTIVNOSTI}${kodirajIme(ime)}_${datum}`;
}

// Prebere zapis uporabnika; podpremo tudi starejše polje uporabniskoIme.
function preberiUporabnika(surovo: string | null): Uporabnik | null {
  if (!surovo) return null;

  try {
    const podatki: unknown = JSON.parse(surovo);
    if (!jeObjekt(podatki)) return null;

    const ime =
      typeof podatki.ime === 'string'
        ? podatki.ime
        : typeof podatki.uporabniskoIme === 'string'
          ? podatki.uporabniskoIme
          : '';

    if (ime.trim() === '') return null;

    return {
      ime: ime.trim(),
      casPrijave:
        typeof podatki.casPrijave === 'string'
          ? podatki.casPrijave
          : new Date().toISOString(),
    };
  } catch (napaka) {
    console.warn('Bonshua: uporabnika ni bilo mogoče prebrati.', napaka);
    return null;
  }
}

// Iz poljubnega zapisa dneva obdržimo samo znane naloge z logičnimi vrednostmi.
function ocistiZapis(podatki: unknown): DnevniZapis | null {
  if (!jeObjekt(podatki)) return null;

  const zapis: DnevniZapis = {};
  for (const naloga of NALOGE) {
    const vrednost = podatki[naloga.id];
    if (typeof vrednost === 'boolean') {
      zapis[naloga.id] = vrednost;
    }
  }
  return zapis;
}

function preberiZapis(surovo: string | null): DnevniZapis | null {
  if (!surovo) return null;
  try {
    return ocistiZapis(JSON.parse(surovo));
  } catch (napaka) {
    console.warn('Bonshua: dnevnega zapisa ni bilo mogoče prebrati.', napaka);
    return null;
  }
}

// ---------- Migracija starejših zapisov ----------

let migracijaObljuba: Promise<void> | null = null;

async function izvediMigracijo(): Promise<void> {
  // 1. Uporabnik: bonshua_uporabnik_v1 -> bonshua_uporabnik
  const novUporabnik = await AsyncStorage.getItem(KLJUC_UPORABNIK);
  if (novUporabnik === null) {
    const stariSurovi = await AsyncStorage.getItem(STAR_KLJUC_UPORABNIK);
    const stari = preberiUporabnika(stariSurovi);
    if (stari) {
      await AsyncStorage.setItem(KLJUC_UPORABNIK, JSON.stringify(stari));
    }
    if (stariSurovi !== null) {
      await AsyncStorage.removeItem(STAR_KLJUC_UPORABNIK);
    }
  }

  // 2. Dnevniki iz zbirke bonshua_dnevniki_v1 -> posamezni dnevni ključi
  const stariDnevnikiSurovi = await AsyncStorage.getItem(STAR_KLJUC_DNEVNIKI);
  if (stariDnevnikiSurovi !== null) {
    try {
      const vsiDnevniki: unknown = JSON.parse(stariDnevnikiSurovi);
      if (jeObjekt(vsiDnevniki)) {
        for (const [surovoIme, surovaZgodovina] of Object.entries(vsiDnevniki)) {
          const ime = normalizirajIme(surovoIme);
          if (ime === '' || !jeObjekt(surovaZgodovina)) continue;

          for (const [datum, surovZapis] of Object.entries(surovaZgodovina)) {
            if (!VZOREC_DATUMA.test(datum)) continue;

            const kljuc = kljucAktivnosti(ime, datum);
            const obstojeci = await AsyncStorage.getItem(kljuc);
            if (obstojeci !== null) continue;

            const zapis = ocistiZapis(surovZapis);
            if (zapis) {
              await AsyncStorage.setItem(kljuc, JSON.stringify(zapis));
            }
          }
        }
      }
    } catch (napaka) {
      console.warn('Bonshua: starih dnevnikov ni bilo mogoče prebrati.', napaka);
    }
    await AsyncStorage.removeItem(STAR_KLJUC_DNEVNIKI);
  }

  // 3. Ključi, kjer je bilo ime v ključu celoten JSON niz ali ne-kodirano ime
  const kljuci = await AsyncStorage.getAllKeys();
  for (const kljuc of kljuci) {
    if (!kljuc.startsWith(PREDPONA_AKTIVNOSTI)) continue;

    const ostanek = kljuc.slice(PREDPONA_AKTIVNOSTI.length);
    const locilo = ostanek.lastIndexOf('_');
    if (locilo <= 0) continue;

    const delIme = ostanek.slice(0, locilo);
    const datum = ostanek.slice(locilo + 1);
    if (!VZOREC_DATUMA.test(datum)) continue;

    let ime: string | null = null;
    if (delIme.trim().startsWith('{')) {
      const stari = preberiUporabnika(delIme);
      ime = stari ? stari.ime : null;
    } else {
      try {
        ime = decodeURIComponent(delIme);
      } catch {
        ime = delIme;
      }
    }
    if (!ime) continue;

    const praviKljuc = kljucAktivnosti(ime, datum);
    if (praviKljuc === kljuc) continue;

    const obstojeci = await AsyncStorage.getItem(praviKljuc);
    if (obstojeci === null) {
      const zapis = preberiZapis(await AsyncStorage.getItem(kljuc));
      if (zapis) {
        await AsyncStorage.setItem(praviKljuc, JSON.stringify(zapis));
      }
    }
    await AsyncStorage.removeItem(kljuc);
  }
}

// Migracijo zaženemo največ enkrat na zagon aplikacije.
export function migrirajPodatke(): Promise<void> {
  if (!migracijaObljuba) {
    migracijaObljuba = izvediMigracijo().catch((napaka) => {
      migracijaObljuba = null;
      console.warn('Bonshua: migracija starih podatkov ni uspela.', napaka);
    });
  }
  return migracijaObljuba;
}

// ---------- Tema ----------

// Shranjena izbira teme; ob manjkajoči ali neveljavni vrednosti vrne privzeto.
export async function naloziTemo(): Promise<IdTeme> {
  try {
    const shranjena = await AsyncStorage.getItem(KLJUC_TEMA);
    return jeIdTeme(shranjena) ? shranjena : PRIVZETA_TEMA;
  } catch (napaka) {
    console.warn('Bonshua: izbrane teme ni bilo mogoče naložiti.', napaka);
    return PRIVZETA_TEMA;
  }
}

export async function shraniTemo(tema: IdTeme): Promise<void> {
  await AsyncStorage.setItem(KLJUC_TEMA, tema);
}

// ---------- Povezani viri (Health Connect, koledar) ----------

// Shranjene vklopljene/izklopljene povezave; ob napaki uporabi privzete.
export async function naloziNastavitveVirov(): Promise<NastavitveVirov> {
  try {
    const surovo = await AsyncStorage.getItem(KLJUC_NASTAVITVE_VIROV);
    if (!surovo) return PRIVZETE_NASTAVITVE;

    const podatki: unknown = JSON.parse(surovo);
    if (!jeObjekt(podatki)) return PRIVZETE_NASTAVITVE;

    return {
      healthConnect:
        typeof podatki.healthConnect === 'boolean'
          ? podatki.healthConnect
          : PRIVZETE_NASTAVITVE.healthConnect,
      koledar:
        typeof podatki.koledar === 'boolean'
          ? podatki.koledar
          : PRIVZETE_NASTAVITVE.koledar,
    };
  } catch (napaka) {
    console.warn(
      'Bonshua: nastavitev povezanih virov ni bilo mogoče naložiti.',
      napaka
    );
    return PRIVZETE_NASTAVITVE;
  }
}

export async function shraniNastavitveVirov(
  nastavitve: NastavitveVirov
): Promise<void> {
  await AsyncStorage.setItem(
    KLJUC_NASTAVITVE_VIROV,
    JSON.stringify(nastavitve)
  );
}

// ---------- Uporabnik ----------

export async function naloziUporabnika(): Promise<Uporabnik | null> {
  try {
    await migrirajPodatke();
    const surovo = await AsyncStorage.getItem(KLJUC_UPORABNIK);
    return preberiUporabnika(surovo);
  } catch (napaka) {
    console.warn('Bonshua: uporabnika ni bilo mogoče naložiti.', napaka);
    return null;
  }
}

export async function shraniUporabnika(uporabnik: Uporabnik): Promise<void> {
  await AsyncStorage.setItem(KLJUC_UPORABNIK, JSON.stringify(uporabnik));
  await AsyncStorage.removeItem(STAR_KLJUC_UPORABNIK);
}

export async function izbrisiUporabnika(): Promise<void> {
  // Dnevniki in aktivnosti namenoma ostanejo shranjeni na napravi.
  await AsyncStorage.removeItem(KLJUC_UPORABNIK);
  await AsyncStorage.removeItem(STAR_KLJUC_UPORABNIK);
}

// ---------- Zgodovina in dnevni zapisi ----------

// Naloži vse dneve izbranega uporabnika iz ključev bonshua_aktivnosti_<ime>_<datum>.
export async function naloziZgodovino(ime: string): Promise<Zgodovina> {
  try {
    await migrirajPodatke();

    const predpona = `${PREDPONA_AKTIVNOSTI}${kodirajIme(ime)}_`;
    const kljuci = await AsyncStorage.getAllKeys();
    const ustrezni = kljuci.filter((kljuc) => {
      if (!kljuc.startsWith(predpona)) return false;
      return VZOREC_DATUMA.test(kljuc.slice(predpona.length));
    });

    if (ustrezni.length === 0) return {};

    const pari = await AsyncStorage.multiGet(ustrezni);
    const zgodovina: Zgodovina = {};

    for (const [kljuc, vrednost] of pari) {
      const zapis = preberiZapis(vrednost);
      if (!zapis) continue;
      const datum = kljuc.slice(predpona.length);
      zgodovina[datum] = zapis;
    }

    return zgodovina;
  } catch (napaka) {
    console.warn('Bonshua: zgodovine ni bilo mogoče naložiti.', napaka);
    return {};
  }
}

export async function shraniDnevniZapis(
  ime: string,
  datum: string,
  zapis: DnevniZapis
): Promise<void> {
  const kljuc = kljucAktivnosti(ime, datum);
  const ociscen = ocistiZapis(zapis) ?? {};

  // Če ni nobene opravljene naloge, ključ odstranimo, da shramba ostane čista.
  const imaOpravljeno = NALOGE.some(
    (naloga) => ociscen[naloga.id] === true
  );
  if (!imaOpravljeno) {
    await AsyncStorage.removeItem(kljuc);
    return;
  }

  await AsyncStorage.setItem(kljuc, JSON.stringify(ociscen));
}

export async function izbrisiDnevniZapis(
  ime: string,
  datum: string
): Promise<void> {
  await AsyncStorage.removeItem(kljucAktivnosti(ime, datum));
}
