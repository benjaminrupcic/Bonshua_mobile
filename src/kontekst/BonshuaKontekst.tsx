import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AppState } from 'react-native';
import type {
  DnevniZapis,
  IdNaloge,
  Uporabnik,
  Zgodovina,
} from '../vrste';
import { lokalniDatum } from '../podatki/datum';
import {
  izracunajZaporedje,
  odstotekOpravljenih,
  skupajOpravljenihNalog,
  skupajZakljucenihDni,
  steviloOpravljenih,
} from '../podatki/izracuni';
import {
  izbrisiDnevniZapis,
  izbrisiUporabnika,
  naloziUporabnika,
  naloziZgodovino,
  shraniDnevniZapis,
  shraniUporabnika,
} from '../podatki/shramba';

type VrednostKonteksta = {
  pripravljeno: boolean;
  uporabnik: Uporabnik | null;
  danes: string;
  dnevniZapis: DnevniZapis;
  zgodovina: Zgodovina;
  opravljenihDanes: number;
  odstotekDanes: number;
  zaporedje: number;
  zakljuceniDnevi: number;
  skupajNalog: number;
  prijava: (ime: string) => Promise<void>;
  odjava: () => Promise<void>;
  preklopiNalogo: (id: IdNaloge) => void;
  ponastaviDan: () => void;
};

const Kontekst = createContext<VrednostKonteksta | null>(null);

const PRAZEN_ZAPIS: DnevniZapis = {};

type Props = {
  children: ReactNode;
};

export function BonshuaPonudnik({ children }: Props) {
  const [pripravljeno, setPripravljeno] = useState(false);
  const [uporabnik, setUporabnik] = useState<Uporabnik | null>(null);
  const [zgodovina, setZgodovina] = useState<Zgodovina>({});
  const [danes, setDanes] = useState<string>(() => lokalniDatum());

  // Ref vedno drži najnovejšo zgodovino, tudi če se dva dotika zgodita
  // hitro zaporedoma (pred ponovnim izrisom zaslona).
  const zgodovinaRef = useRef<Zgodovina>({});

  // Ob zagonu iz AsyncStorage naložimo prijavljenega uporabnika in njegove dneve.
  useEffect(() => {
    let seNalaga = true;

    const nalozi = async () => {
      try {
        const shranjeniUporabnik = await naloziUporabnika();
        const shranjenaZgodovina = shranjeniUporabnik
          ? await naloziZgodovino(shranjeniUporabnik.ime)
          : {};

        if (!seNalaga) return;

        setUporabnik(shranjeniUporabnik);
        zgodovinaRef.current = shranjenaZgodovina;
        setZgodovina(shranjenaZgodovina);
        setDanes(lokalniDatum());
      } catch (napaka) {
        console.warn('Bonshua: podatkov ob zagonu ni bilo mogoče naložiti.', napaka);
      } finally {
        if (seNalaga) setPripravljeno(true);
      }
    };

    nalozi();

    return () => {
      seNalaga = false;
    };
  }, []);

  // Ko se aplikacija vrne v ospredje, preverimo, ali je morda že nov dan.
  useEffect(() => {
    const narocnina = AppState.addEventListener('change', (stanje) => {
      if (stanje === 'active') setDanes(lokalniDatum());
    });
    return () => narocnina.remove();
  }, []);

  const dnevniZapis = zgodovina[danes] ?? PRAZEN_ZAPIS;

  const prijava = useCallback(async (ime: string) => {
    const ociscenoIme = ime.trim();
    if (ociscenoIme === '') {
      throw new Error('Vnesi svoje ime.');
    }

    const novUporabnik: Uporabnik = {
      ime: ociscenoIme,
      casPrijave: new Date().toISOString(),
    };

    await shraniUporabnika(novUporabnik);
    const shranjenaZgodovina = await naloziZgodovino(ociscenoIme);

    zgodovinaRef.current = shranjenaZgodovina;
    setZgodovina(shranjenaZgodovina);
    setDanes(lokalniDatum());
    setUporabnik(novUporabnik);
  }, []);

  const odjava = useCallback(async () => {
    await izbrisiUporabnika();
    zgodovinaRef.current = {};
    setZgodovina({});
    setUporabnik(null);
  }, []);

  const imeUporabnika = uporabnik?.ime ?? null;

  const preklopiNalogo = useCallback(
    (id: IdNaloge) => {
      if (!imeUporabnika) return;

      // Vsak preklop preveri še trenutni lokalni datum (npr. če je ura čez polnoč).
      const trenutniDanes = lokalniDatum();
      const trenutnaZgodovina = zgodovinaRef.current;
      const trenutniZapis = trenutnaZgodovina[trenutniDanes] ?? {};
      const novZapis: DnevniZapis = {
        ...trenutniZapis,
        [id]: trenutniZapis[id] !== true,
      };

      const novaZgodovina: Zgodovina = {
        ...trenutnaZgodovina,
        [trenutniDanes]: novZapis,
      };

      zgodovinaRef.current = novaZgodovina;
      if (trenutniDanes !== danes) setDanes(trenutniDanes);
      setZgodovina(novaZgodovina);

      shraniDnevniZapis(imeUporabnika, trenutniDanes, novZapis).catch((napaka) =>
        console.warn('Bonshua: napaka pri shranjevanju dnevnika.', napaka)
      );
    },
    [imeUporabnika, danes]
  );

  const ponastaviDan = useCallback(() => {
    if (!imeUporabnika) return;

    const trenutniDanes = lokalniDatum();
    const trenutnaZgodovina = zgodovinaRef.current;
    const novaZgodovina: Zgodovina = { ...trenutnaZgodovina };
    delete novaZgodovina[trenutniDanes];

    zgodovinaRef.current = novaZgodovina;
    if (trenutniDanes !== danes) setDanes(trenutniDanes);
    setZgodovina(novaZgodovina);

    izbrisiDnevniZapis(imeUporabnika, trenutniDanes).catch((napaka) =>
      console.warn('Bonshua: napaka pri ponastavitvi dneva.', napaka)
    );
  }, [imeUporabnika, danes]);

  const opravljenihDanes = steviloOpravljenih(dnevniZapis);
  const odstotekDanes = odstotekOpravljenih(dnevniZapis);
  const zaporedje = izracunajZaporedje(zgodovina, danes);
  const zakljuceniDnevi = skupajZakljucenihDni(zgodovina);
  const skupajNalog = skupajOpravljenihNalog(zgodovina);

  const vrednost: VrednostKonteksta = {
    pripravljeno,
    uporabnik,
    danes,
    dnevniZapis,
    zgodovina,
    opravljenihDanes,
    odstotekDanes,
    zaporedje,
    zakljuceniDnevi,
    skupajNalog,
    prijava,
    odjava,
    preklopiNalogo,
    ponastaviDan,
  };

  return <Kontekst.Provider value={vrednost}>{children}</Kontekst.Provider>;
}

// Katerikoli zaslon lahko prebere skupno stanje s to kratko funkcijo.
export function useBonshua(): VrednostKonteksta {
  const vrednost = useContext(Kontekst);
  if (!vrednost) {
    throw new Error('useBonshua je treba uporabiti znotraj BonshuaPonudnik.');
  }
  return vrednost;
}
