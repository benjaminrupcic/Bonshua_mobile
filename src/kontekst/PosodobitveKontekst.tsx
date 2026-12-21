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
import { AppState, Platform } from 'react-native';
import * as Updates from 'expo-updates';

// Najkrajši presledek med samodejnimi preverjanji ob vrnitvi v ospredje.
const PRESLEDEK_PREVERJANJA_MS = 60_000;

// Kratek zamik ob zagonu, da preverjanje ne ovira prvega izrisa.
const ZAMIK_OB_ZAGONU_MS = 1_500;

type VrednostPosodobitev = {
  naVoljo: boolean;
  kanal: string | null;
  razlicicaIzvajanja: string | null;
  vgrajenaIzdaja: boolean;
  datumPosodobitve: Date | null;
  preverjam: boolean;
  prenasam: boolean;
  znovaZaganjam: boolean;
  zadnjePreverjanje: Date | null;
  sporocilo: string;
  preveriZdaj: () => Promise<void>;
};

const Kontekst = createContext<VrednostPosodobitev | null>(null);

type Props = {
  children: ReactNode;
};

// Skrbi za samodejne OTA posodobitve (expo-updates):
// - ob zagonu in vrnitvi v ospredje preveri, ali je na voljo nova posodobitev,
// - prenese jo in po potrebi samodejno znova zažene aplikacijo,
// - v razvojnem načinu / Expo Go / spletu se preverjanje ne izvaja.
export function PosodobitvePonudnik({ children }: Props) {
  const { isUpdatePending, isChecking, isDownloading } = Updates.useUpdates();

  const naVoljo =
    !__DEV__ && Platform.OS !== 'web' && Updates.isEnabled;

  const [preverjam, setPreverjam] = useState(false);
  const [prenasam, setPrenasam] = useState(false);
  const [znovaZaganjam, setZnovaZaganjam] = useState(false);
  const [zadnjePreverjanje, setZadnjePreverjanje] = useState<Date | null>(
    null
  );
  const [sporocilo, setSporocilo] = useState<string>(() =>
    naVoljo
      ? 'Preverjanje posodobitev se izvede samodejno.'
      : 'Na voljo samo v nameščeni aplikaciji (release build).'
  );

  // Prepreči podvajanje hkratnih preverjanj in večkratni reload.
  const deloUTeku = useRef(false);
  const zadnjiPoskus = useRef(0);
  const reloadSprozen = useRef(false);
  const posodobitevPripravljena = useRef(false);
  const nativnoDelo = useRef(false);

  useEffect(() => {
    posodobitevPripravljena.current = isUpdatePending;
  }, [isUpdatePending]);

  useEffect(() => {
    nativnoDelo.current = isChecking || isDownloading;
  }, [isChecking, isDownloading]);

  // Uporabi že preneseno posodobitev (npr. tudi tisto, ki jo je nativni
  // zagon prenesel samodejno v ozadju).
  const uporabiPreneseno = useCallback(async () => {
    if (reloadSprozen.current) return;
    reloadSprozen.current = true;
    setZnovaZaganjam(true);
    setSporocilo('Posodobitev je pripravljena. Aplikacija se znova zažene ...');

    try {
      await Updates.reloadAsync();
    } catch (napaka) {
      reloadSprozen.current = false;
      setZnovaZaganjam(false);
      console.warn(
        'Bonshua: prenesene posodobitve ni bilo mogoče uporabiti.',
        napaka
      );
      setSporocilo(
        'Posodobitve ni bilo mogoče uporabiti. Poskusi znova pozneje.'
      );
    }
  }, []);

  // Ko je posodobitev prenesena (ob zagonu ali ročno), jo takoj uporabi.
  useEffect(() => {
    if (!naVoljo || !isUpdatePending) return;
    uporabiPreneseno().catch((napaka) => {
      console.warn(
        'Bonshua: samodejna uporaba posodobitve ni uspela.',
        napaka
      );
    });
  }, [naVoljo, isUpdatePending, uporabiPreneseno]);

  const preveriInUporabi = useCallback(async () => {
    if (!naVoljo) {
      setSporocilo('Na voljo samo v nameščeni aplikaciji (release build).');
      return;
    }
    if (deloUTeku.current || reloadSprozen.current) return;

    deloUTeku.current = true;
    zadnjiPoskus.current = Date.now();
    setPreverjam(true);
    setSporocilo('Preverjam posodobitve ...');

    try {
      const rezultat = await Updates.checkForUpdateAsync();
      setZadnjePreverjanje(new Date());

      if (rezultat.isAvailable || rezultat.isRollBackToEmbedded) {
        setPreverjam(false);
        setPrenasam(true);
        setSporocilo('Nova posodobitev je na voljo. Prenašam ...');

        const prenos = await Updates.fetchUpdateAsync();
        setPrenasam(false);

        if (prenos.isNew || prenos.isRollBackToEmbedded) {
          await uporabiPreneseno();
          return;
        }

        setSporocilo(
          'Posodobitve ni bilo mogoče prenesti. Poskusi znova pozneje.'
        );
        return;
      }

      setPreverjam(false);
      setSporocilo('Aplikacija je že posodobljena (najnovejša različica).');
    } catch (napaka) {
      console.warn('Bonshua: preverjanje posodobitev ni uspelo.', napaka);
      setPreverjam(false);
      setPrenasam(false);
      setSporocilo('Preverjanje posodobitev ni uspelo. Poskusi znova pozneje.');
    } finally {
      deloUTeku.current = false;
    }
  }, [naVoljo, uporabiPreneseno]);

  // Samodejno preverjanje ob zagonu (po prvem izrisu).
  useEffect(() => {
    if (!naVoljo) return;

    const cas = setTimeout(() => {
      if (posodobitevPripravljena.current || nativnoDelo.current) return;
      preveriInUporabi().catch((napaka) => {
        console.warn(
          'Bonshua: samodejno preverjanje posodobitev ob zagonu ni uspelo.',
          napaka
        );
      });
    }, ZAMIK_OB_ZAGONU_MS);

    return () => clearTimeout(cas);
  }, [naVoljo, preveriInUporabi]);

  // Preverjanje ob vrnitvi aplikacije v ospredje (omejeno na enkrat na minuto).
  useEffect(() => {
    if (!naVoljo) return;

    const naročnina = AppState.addEventListener('change', (stanje) => {
      if (stanje !== 'active') return;
      if (
        posodobitevPripravljena.current ||
        reloadSprozen.current ||
        nativnoDelo.current
      ) {
        return;
      }
      if (Date.now() - zadnjiPoskus.current < PRESLEDEK_PREVERJANJA_MS) return;

      preveriInUporabi().catch((napaka) => {
        console.warn(
          'Bonshua: preverjanje posodobitev v ospredju ni uspelo.',
          napaka
        );
      });
    });

    return () => naročnina.remove();
  }, [naVoljo, preveriInUporabi]);

  const preveriZdaj = useCallback(async () => {
    await preveriInUporabi();
  }, [preveriInUporabi]);

  const vrednost = useMemo<VrednostPosodobitev>(
    () => ({
      naVoljo,
      kanal: Updates.channel ?? null,
      razlicicaIzvajanja: Updates.runtimeVersion ?? null,
      vgrajenaIzdaja: Updates.isEmbeddedLaunch,
      datumPosodobitve: Updates.createdAt ?? null,
      preverjam,
      prenasam,
      znovaZaganjam,
      zadnjePreverjanje,
      sporocilo,
      preveriZdaj,
    }),
    [
      naVoljo,
      preverjam,
      prenasam,
      znovaZaganjam,
      zadnjePreverjanje,
      sporocilo,
      preveriZdaj,
    ]
  );

  return <Kontekst.Provider value={vrednost}>{children}</Kontekst.Provider>;
}

export function usePosodobitve(): VrednostPosodobitev {
  const vrednost = useContext(Kontekst);
  if (!vrednost) {
    throw new Error(
      'usePosodobitve je treba uporabiti znotraj PosodobitvePonudnik.'
    );
  }
  return vrednost;
}
