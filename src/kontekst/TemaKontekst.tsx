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
import {
  PRIVZETA_TEMA,
  TEME,
  type BarveTeme,
  type IdTeme,
  type Tema,
} from '../teme';
import { naloziTemo, shraniTemo } from '../podatki/shramba';

type VrednostTeme = {
  idTeme: IdTeme;
  tema: Tema;
  barve: BarveTeme;
  nastaviTemo: (idTeme: IdTeme) => void;
};

const Kontekst = createContext<VrednostTeme | null>(null);

type Props = {
  children: ReactNode;
};

// Skrbi za aktivno temo: ob zagonu naloži shranjeno izbiro iz AsyncStorage,
// vsaka sprememba pa se takoj uveljavi in shrani lokalno.
export function TemaPonudnik({ children }: Props) {
  const [idTeme, setIdTeme] = useState<IdTeme>(PRIVZETA_TEMA);
  const uporabniskaIzbira = useRef(false);

  useEffect(() => {
    let aktiven = true;

    naloziTemo()
      .then((shranjenaTema) => {
        if (aktiven && !uporabniskaIzbira.current) {
          setIdTeme(shranjenaTema);
        }
      })
      .catch((napaka) => {
        console.warn('Bonshua: teme ob zagonu ni bilo mogoče naložiti.', napaka);
      });

    return () => {
      aktiven = false;
    };
  }, []);

  const nastaviTemo = useCallback((novaTema: IdTeme) => {
    uporabniskaIzbira.current = true;
    setIdTeme((trenutna) => (trenutna === novaTema ? trenutna : novaTema));
    shraniTemo(novaTema).catch((napaka) => {
      console.warn('Bonshua: izbrane teme ni bilo mogoče shraniti.', napaka);
    });
  }, []);

  const tema = TEME[idTeme];

  const vrednost = useMemo<VrednostTeme>(
    () => ({
      idTeme,
      tema,
      barve: tema.barve,
      nastaviTemo,
    }),
    [idTeme, tema, nastaviTemo]
  );

  return <Kontekst.Provider value={vrednost}>{children}</Kontekst.Provider>;
}

export function useTema(): VrednostTeme {
  const vrednost = useContext(Kontekst);
  if (!vrednost) {
    throw new Error('useTema je treba uporabiti znotraj TemaPonudnik.');
  }
  return vrednost;
}

// Pomožni hook: iz tovarniške funkcije stilov ustvari in obdrži stile
// za trenutno paleto, hkrati pa vrne tudi barve aktivne teme.
export function useTemaStile<T>(
  ustvariStile: (barve: BarveTeme) => T
): { barve: BarveTeme; stili: T } {
  const { barve } = useTema();
  const stili = useMemo(() => ustvariStile(barve), [barve, ustvariStile]);
  return { barve, stili };
}
