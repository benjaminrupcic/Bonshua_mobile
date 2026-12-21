import React, { type ReactNode } from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import type { VrstaIkoneNaloge } from '../vrste';
import { useTema } from '../kontekst/TemaKontekst';

export type LastnostiIkone = {
  velikost?: number;
  barva?: string;
  debelina?: number;
};

type OkvirProps = LastnostiIkone & {
  children: ReactNode;
};

// Skupni okvir za vse črtne ikone (24 × 24).
function Okvir({
  children,
  velikost = 22,
  barva,
  debelina = 2,
}: OkvirProps) {
  const { barve } = useTema();

  return (
    <Svg width={velikost} height={velikost} viewBox="0 0 24 24" fill="none">
      <G
        fill="none"
        stroke={barva ?? barve.tekst}
        strokeWidth={debelina}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </G>
    </Svg>
  );
}

// ---------- Ikone za spodnjo navigacijo ----------

export function IkonaDomov(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M3 11 L12 3 L21 11" />
      <Path d="M5 10 V21 H19 V10" />
      <Path d="M10 21 V14 H14 V21" />
    </Okvir>
  );
}

export function IkonaBambus(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M5 19 C5 10 10 5 20 4 C19 14 14 19 5 19 Z" />
      <Path d="M5 19 L15 9" />
      <Path d="M10 14 L8.5 10.5" />
      <Path d="M14 10 L17 11" />
    </Okvir>
  );
}

export function IkonaStatistika(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M4 20 H21" />
      <Path d="M7 20 V14" />
      <Path d="M12 20 V5" />
      <Path d="M17 20 V9" />
    </Okvir>
  );
}

export function IkonaProfil(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Circle cx="12" cy="8" r="4" />
      <Path d="M4 21 C4 16.5 7.5 14 12 14 C16.5 14 20 16.5 20 21" />
    </Okvir>
  );
}

// ---------- Ikone za jutranje aktivnosti ----------

export function IkonaVoda(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M12 3 C12 3 5.5 10.5 5.5 14.5 C5.5 18.1 8.4 21 12 21 C15.6 21 18.5 18.1 18.5 14.5 C18.5 10.5 12 3 12 3 Z" />
      <Path d="M9 15 C9 16.7 10.3 18 12 18" />
    </Okvir>
  );
}

export function IkonaRaztezanje(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M12 3 V6" />
      <Path d="M5.5 7.5 L7.5 9" />
      <Path d="M18.5 7.5 L16.5 9" />
      <Path d="M3 18 H21" />
      <Path d="M7 18 C7 15.2 9.2 13 12 13 C14.8 13 17 15.2 17 18" />
    </Okvir>
  );
}

export function IkonaDihanje(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M3 8 H13 C15 8 15 5 13 5 C12 5 11.3 5.6 11 6.3" />
      <Path d="M3 12 H18 C20.2 12 20.2 15 18 15 C17 15 16.3 14.4 16 13.7" />
      <Path d="M3 16 H10 C11.7 16 11.7 19 10 19 C9.2 19 8.7 18.5 8.5 18" />
    </Okvir>
  );
}

export function IkonaZajtrk(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M4 11 H20 C20 15.4 16.4 19 12 19 C7.6 19 4 15.4 4 11 Z" />
      <Path d="M9 21 H15" />
      <Path d="M8 8 C7 7 7 6 8 5" />
      <Path d="M12 8 C11 7 11 6 12 5" />
      <Path d="M16 8 C15 7 15 6 16 5" />
    </Okvir>
  );
}

export function IkonaSprehod(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M12 21 C9 17 6 13.8 6 10.5 C6 7.2 8.7 4.5 12 4.5 C15.3 4.5 18 7.2 18 10.5 C18 13.8 15 17 12 21 Z" />
      <Circle cx="12" cy="10.5" r="2.2" />
    </Okvir>
  );
}

export function IkonaMrzliTus(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M12 2 V22" />
      <Path d="M3.3 7 L20.7 17" />
      <Path d="M20.7 7 L3.3 17" />
      <Path d="M9.5 3.5 L12 6 L14.5 3.5" />
      <Path d="M9.5 20.5 L12 18 L14.5 20.5" />
    </Okvir>
  );
}

export function IkonaBranje(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M4 5.5 C7 4.5 10 4.7 12 6.3 C14 4.7 17 4.5 20 5.5 V19.5 C17 18.5 14 18.7 12 20.3 C10 18.7 7 18.5 4 19.5 Z" />
      <Path d="M12 6.3 V20.3" />
    </Okvir>
  );
}

// ---------- Ostale ikone ----------

export function IkonaKljukica(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M5 12.5 L10 17.5 L19 7" />
    </Okvir>
  );
}

export function IkonaOgenj(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M12 22 C8.1 22 5 19.2 5 15.4 C5 12.4 7 10.3 8.8 8.8 C10.5 7.4 11.5 5.4 11.5 3 C14.8 5.2 16 8.3 15.6 11.4 C16.8 10.6 17.6 9.5 17.9 8.2 C19.4 10.2 20 12.6 20 15 C20 19 16.6 22 12 22 Z" />
    </Okvir>
  );
}

export function IkonaKoledar(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Rect x="3" y="5" width="18" height="16" rx="3" />
      <Path d="M3 10 H21" />
      <Path d="M8 3 V7" />
      <Path d="M16 3 V7" />
    </Okvir>
  );
}

export function IkonaIskra(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M12 3 L13.9 9.1 L20 11 L13.9 12.9 L12 19 L10.1 12.9 L4 11 L10.1 9.1 Z" />
    </Okvir>
  );
}

export function IkonaStrelec(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M5 12 H19" />
      <Path d="M13 6 L19 12 L13 18" />
    </Okvir>
  );
}

export function IkonaKljucavnica(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Rect x="5" y="11" width="14" height="10" rx="2.5" />
      <Path d="M8 11 V8 C8 5.8 9.8 4 12 4 C14.2 4 16 5.8 16 8 V11" />
    </Okvir>
  );
}

export function IkonaPonastavi(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <Path d="M3 3 V8 H8" />
    </Okvir>
  );
}

export function IkonaOdjava(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M9 21 H5 C3.9 21 3 20.1 3 19 V5 C3 3.9 3.9 3 5 3 H9" />
      <Path d="M16 17 L21 12 L16 7" />
      <Path d="M21 12 H9" />
    </Okvir>
  );
}

// ---------- Ikone za statistiko in povezane vire ----------

export function IkonaSeznam(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Rect x="5" y="3" width="14" height="18" rx="2.5" />
      <Path d="M9 8 H15" />
      <Path d="M9 12 H15" />
      <Path d="M9 16 H13" />
    </Okvir>
  );
}

export function IkonaKoraki(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M7 4 C5.5 5.5 5 8 5.5 10.5 C6 13 7.5 14 9 14 C10.5 14 11 12.5 11 10.5 C11 8 10 5.5 9 4 C8.5 3.4 7.5 3.4 7 4 Z" />
      <Path d="M5.8 17 C5.8 15.8 7 15 8.2 15.2 C9.6 15.4 10.5 16.2 10.5 17.5 C10.5 19 9.4 20 8.2 20 C6.8 20 5.8 18.8 5.8 17 Z" />
      <Path d="M16 7 C14.8 8.3 14.4 10.4 14.8 12.4 C15.2 14.5 16.4 15.4 17.6 15.4 C18.8 15.4 19.3 14.1 19.3 12.4 C19.3 10.4 18.5 8.3 17.6 7 C17.2 6.5 16.4 6.5 16 7 Z" />
      <Circle cx="17.4" cy="18.2" r="2.2" />
    </Okvir>
  );
}

export function IkonaSpanec(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M20 14.5 C18.8 15.1 17.4 15.4 16 15.4 C11.9 15.4 8.6 12.1 8.6 8 C8.6 6.6 8.9 5.2 9.5 4 C6.1 5.5 3.8 8.8 3.8 12.6 C3.8 17.7 7.9 21.8 13 21.8 C16.4 21.8 19.4 20 21 17.2" />
      <Path d="M17 3 V7 M15 5 H19" />
    </Okvir>
  );
}

export function IkonaVadba(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M4 9 V15" />
      <Path d="M7 7 V17" />
      <Path d="M17 7 V17" />
      <Path d="M20 9 V15" />
      <Path d="M7 12 H17" />
    </Okvir>
  );
}

export function IkonaSinhronizacija(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M20 5 V10 H15" />
      <Path d="M4 19 V14 H9" />
      <Path d="M18.4 10 A7 7 0 0 0 6.2 7.2" />
      <Path d="M5.6 14 A7 7 0 0 0 17.8 16.8" />
    </Okvir>
  );
}

export function IkonaSrce(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M12 20.5 C7 16.5 3 13.2 3 8.9 C3 6.2 5.1 4.2 7.7 4.2 C9.5 4.2 11.1 5.2 12 6.8 C12.9 5.2 14.5 4.2 16.3 4.2 C18.9 4.2 21 6.2 21 8.9 C21 13.2 17 16.5 12 20.5 Z" />
      <Path d="M6 12 H9 L10.5 9.5 L13 14.5 L14.5 12 H18" />
    </Okvir>
  );
}

export function IkonaPrehrana(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M12 7.2 C10.2 5.6 7.3 5.8 5.7 8 C3.9 10.5 4.5 14.5 6.6 17.2 C8.1 19.2 10.1 19.6 12 18.6 C13.9 19.6 15.9 19.2 17.4 17.2 C19.5 14.5 20.1 10.5 18.3 8 C16.7 5.8 13.8 5.6 12 7.2 Z" />
      <Path d="M12 7.2 C12 5.2 13.2 3.7 15.1 3.4" />
      <Path d="M11.7 5 C10.5 3.9 9 3.9 7.9 4.6" />
    </Okvir>
  );
}

export function IkonaPovezava(props: LastnostiIkone) {
  return (
    <Okvir {...props}>
      <Path d="M10 14 C10.8 15 12 15.5 13.2 15.2 C14 15 14.7 14.5 15.2 13.8 L18.4 10.6 C19.6 9.4 19.6 7.5 18.4 6.3 C17.2 5.1 15.3 5.1 14.1 6.3 L12.4 8" />
      <Path d="M14 10 C13.2 9 12 8.5 10.8 8.8 C10 9 9.3 9.5 8.8 10.2 L5.6 13.4 C4.4 14.6 4.4 16.5 5.6 17.7 C6.8 18.9 8.7 18.9 9.9 17.7 L11.6 16" />
    </Okvir>
  );
}

// Vrne ikono glede na vrsto jutranje aktivnosti.
export function IkonaNaloge({
  vrsta,
  ...ostalo
}: LastnostiIkone & { vrsta: VrstaIkoneNaloge }) {
  switch (vrsta) {
    case 'voda':
      return <IkonaVoda {...ostalo} />;
    case 'raztezanje':
      return <IkonaRaztezanje {...ostalo} />;
    case 'dihanje':
      return <IkonaDihanje {...ostalo} />;
    case 'zajtrk':
      return <IkonaZajtrk {...ostalo} />;
    case 'sprehod':
      return <IkonaSprehod {...ostalo} />;
    case 'mrzli_tus':
      return <IkonaMrzliTus {...ostalo} />;
    case 'branje':
      return <IkonaBranje {...ostalo} />;
    default:
      return <IkonaIskra {...ostalo} />;
  }
}
