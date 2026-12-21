import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useBonshua } from './BonshuaKontekst';
import { zadnjihSedemDni } from '../podatki/izracuni';
import {
  naloziNastavitveVirov,
  shraniNastavitveVirov,
} from '../podatki/shramba';
import {
  PRIVZETE_NASTAVITVE,
  pridobiPlatformniAdapter,
  sestaviMetrike,
  sinhronizirajVire,
  ustvariPrazneMetrike,
  ustvariZacetneStatuse,
  type IdVira,
  type NastavitveVirov,
  type RezultatSinhronizacije,
  type StatusVira,
  type ZdravjeMetrike,
} from '../storitve/zdravjeMost';

type VrednostZdravja = {
  pripravljeno: boolean;
  nastavitve: NastavitveVirov;
  metrike: ZdravjeMetrike;
  statusi: StatusVira[];
  sinhroniziraSe: boolean;
  nazadnjaSinhronizacija: string | null;
  nastaviVir: (id: IdVira, vklopljen: boolean) => void;
  sinhronizirajZdaj: () => Promise<void>;
};

const Kontekst = createContext<VrednostZdravja | null>(null);

type Props = {
  children: ReactNode;
};

// Združuje lokalne podatke (Bonshua/AsyncStorage) s sistemskimi viri.
// Če nativni modul manjka ali dovoljenje ni podeljeno, vrne metrike z
// available: false, zato se manjkajoče kartice na zaslonih sploh ne izrišejo.
export function ZdravjePonudnik({ children }: Props) {
  const {
    uporabnik,
    danes,
    zgodovina,
    opravljenihDanes,
    zaporedje,
  } = useBonshua();

  const [nastavitve, setNastavitve] =
    useState<NastavitveVirov>(PRIVZETE_NASTAVITVE);
  const [nastavitveNalozene, setNastavitveNalozene] = useState(false);
  const [statusi, setStatusi] = useState<StatusVira[]>(() =>
    ustvariZacetneStatuse(PRIVZETE_NASTAVITVE)
  );
  const [rezultat, setRezultat] =
    useState<RezultatSinhronizacije | null>(null);
  const [sinhroniziraSe, setSinhroniziraSe] = useState(false);
  const [nazadnjaSinhronizacija, setNazadnjaSinhronizacija] = useState<
    string | null
  >(null);

  // Zaporedna številka prepreči, da bi starejša sinhronizacija povozila novejšo.
  const zaporednaSinhronizacija = useRef(0);

  // Ob zagonu naložimo izbrane povezave iz AsyncStorage.
  useEffect(() => {
    let aktiven = true;

    naloziNastavitveVirov()
      .then((shranjene) => {
        if (!aktiven) return;
        setNastavitve(shranjene);
        setStatusi(ustvariZacetneStatuse(shranjene));
        setNastavitveNalozene(true);
      })
      .catch((napaka) => {
        console.warn(
          'Bonshua: nastavitev povezanih virov ni bilo mogoče naložiti.',
          napaka
        );
        if (aktiven) setNastavitveNalozene(true);
      });

    return () => {
      aktiven = false;
    };
  }, []);

  const izvediSinhronizacijo = useCallback(
    async (zahtevajDovoljenja = false) => {
      if (!uporabnik) return;

      const zaporedna = zaporednaSinhronizacija.current + 1;
      zaporednaSinhronizacija.current = zaporedna;
      setSinhroniziraSe(true);

      try {
        const adapter = pridobiPlatformniAdapter();
        const novRezultat = await sinhronizirajVire({
          datum: danes,
          nastavitve,
          adapter,
          zahtevajDovoljenja,
        });

        if (zaporedna !== zaporednaSinhronizacija.current) return;

        setRezultat(novRezultat);
        setStatusi(novRezultat.statusi);
        setNazadnjaSinhronizacija(novRezultat.casSinhronizacije);
      } catch (napaka) {
        console.warn(
          'Bonshua: sinhronizacija zdravja in koledarja ni uspela.',
          napaka
        );
      } finally {
        if (zaporedna === zaporednaSinhronizacija.current) {
          setSinhroniziraSe(false);
        }
      }
    },
    [uporabnik, danes, nastavitve]
  );

  const imeUporabnika = uporabnik?.ime ?? null;

  // Samodejna sinhronizacija ob prijavi, zagonu, novem dnevu ali spremembi virov.
  useEffect(() => {
    if (!nastavitveNalozene) return;

    if (!imeUporabnika) {
      zaporednaSinhronizacija.current += 1;
      setRezultat(null);
      setStatusi(ustvariZacetneStatuse(nastavitve));
      setNazadnjaSinhronizacija(null);
      setSinhroniziraSe(false);
      return;
    }

    izvediSinhronizacijo().catch((napaka) => {
      console.warn(
        'Bonshua: samodejna sinhronizacija virov ni uspela.',
        napaka
      );
    });
  }, [
    nastavitveNalozene,
    imeUporabnika,
    danes,
    nastavitve,
    izvediSinhronizacijo,
  ]);

  const nastaviVir = useCallback((id: IdVira, vklopljen: boolean) => {
    setNastavitve((prej) => {
      const kljuc = id === 'health_connect' ? 'healthConnect' : 'koledar';
      if (prej[kljuc] === vklopljen) return prej;

      const novo: NastavitveVirov = { ...prej, [kljuc]: vklopljen };
      shraniNastavitveVirov(novo).catch((napaka) => {
        console.warn(
          'Bonshua: nastavitve povezanih virov ni bilo mogoče shraniti.',
          napaka
        );
      });
      return novo;
    });
  }, []);

  const sinhronizirajZdaj = useCallback(async () => {
    // Ročna sinhronizacija edina sproži prošnje za manjkajoča dovoljenja.
    await izvediSinhronizacijo(true);
  }, [izvediSinhronizacijo]);

  const lokalno = useMemo(() => {
    const dnevi = zadnjihSedemDni(zgodovina, danes);
    return {
      uporabnikPrijavljen: Boolean(uporabnik),
      opravljenihDanes,
      zaporedje,
      dnevi,
    };
  }, [uporabnik, zgodovina, danes, opravljenihDanes, zaporedje]);

  const metrike = useMemo<ZdravjeMetrike>(() => {
    if (!uporabnik) return ustvariPrazneMetrike();
    return sestaviMetrike({ lokalno, rezultat, nastavitve });
  }, [uporabnik, lokalno, rezultat, nastavitve]);

  const vrednost = useMemo<VrednostZdravja>(
    () => ({
      pripravljeno: nastavitveNalozene,
      nastavitve,
      metrike,
      statusi,
      sinhroniziraSe,
      nazadnjaSinhronizacija,
      nastaviVir,
      sinhronizirajZdaj,
    }),
    [
      nastavitveNalozene,
      nastavitve,
      metrike,
      statusi,
      sinhroniziraSe,
      nazadnjaSinhronizacija,
      nastaviVir,
      sinhronizirajZdaj,
    ]
  );

  return <Kontekst.Provider value={vrednost}>{children}</Kontekst.Provider>;
}

export function useZdravje(): VrednostZdravja {
  const vrednost = useContext(Kontekst);
  if (!vrednost) {
    throw new Error('useZdravje je treba uporabiti znotraj ZdravjePonudnik.');
  }
  return vrednost;
}
