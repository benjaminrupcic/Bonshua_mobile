import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import type { BarveTeme } from '../teme';
import { barveBambusa } from '../teme';
import { useTema, useTemaStile } from '../kontekst/TemaKontekst';

type ZnakProps = {
  velikost?: number;
};

// Čist vektorski znak Bonshua: tri bambusova stebla, ki rastejo v korakih,
// z listi in iskrico – po vzoru spletnega logotipa.
export function LogotipZnak({ velikost = 44 }: ZnakProps) {
  const { barve } = useTema();

  return (
    <Svg
      width={velikost}
      height={velikost}
      viewBox="0 0 64 64"
      fill="none"
      accessibilityLabel="Logotip Bonshua"
    >
      <Defs>
        <LinearGradient id="logotip-steblo" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={barveBambusa.stebloSvetlo} />
          <Stop offset="1" stopColor={barveBambusa.stebloZeleno} />
        </LinearGradient>
      </Defs>

      {/* Zaobljen okvir znaka v barvah aktivne teme */}
      <Rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="18"
        fill={barve.kartica}
        stroke={barve.obrobaMocna}
        strokeWidth="1.5"
      />

      {/* Tla pod bambusom */}
      <Rect x="13" y="47" width="38" height="3" rx="1.5" fill={barve.primarna} />

      {/* Levo steblo (najnižje) */}
      <Rect x="17" y="35" width="7" height="12" rx="3.5" fill="url(#logotip-steblo)" />
      <Path
        d="M17 40.5 H24 M17 44.2 H24"
        stroke={barveBambusa.stebloGloboko}
        strokeWidth="1.3"
      />

      {/* Srednje steblo z listom */}
      <Path
        d="M28.5 30.5 C24.2 27.6 20.2 26.8 17 27.2 C19.4 30.6 23.4 32.2 28.5 32.4 Z"
        fill={barveBambusa.listSvetel}
      />
      <Rect x="28.5" y="24" width="7" height="23" rx="3.5" fill="url(#logotip-steblo)" />
      <Path
        d="M28.5 31 H35.5 M28.5 36.5 H35.5 M28.5 42 H35.5"
        stroke={barveBambusa.stebloGloboko}
        strokeWidth="1.3"
      />

      {/* Desno steblo (najvišje) z listi */}
      <Path
        d="M40 21.5 C35.4 17.8 30.8 16.2 27 16.6 C30.2 20.4 34.6 22.2 40 22.8 Z"
        fill={barveBambusa.listSrednji}
      />
      <Path
        d="M47 18.5 C51 14.4 54.8 12.8 57.4 13.2 C54.6 17 50.8 19.2 47 20.2 Z"
        fill={barveBambusa.listSvetel}
      />
      <Rect x="40" y="12" width="7" height="35" rx="3.5" fill="url(#logotip-steblo)" />
      <Path
        d="M40 20 H47 M40 26 H47 M40 32 H47 M40 38 H47 M40 43.5 H47"
        stroke={barveBambusa.stebloGloboko}
        strokeWidth="1.3"
      />

      {/* Iskrica ob vrhu */}
      <Circle cx="52.5" cy="9.6" r="1.7" fill={barve.poudarekTekst} />
    </Svg>
  );
}

type LogotipProps = {
  velikost?: number;
  podnaslov?: string;
};

// Vodoravni logotip za glavo zaslonov (znak + ime BONSHUA).
export function Logotip({ velikost = 30, podnaslov }: LogotipProps) {
  const { stili } = useTemaStile(ustvariStile);

  return (
    <View style={stili.vrstica} accessibilityRole="header">
      <LogotipZnak velikost={velikost} />
      <View style={stili.besedilo}>
        <Text style={[stili.ime, { fontSize: Math.max(12, velikost * 0.46) }]}>
          BONSHUA
        </Text>
        {podnaslov ? (
          <Text style={stili.podnaslov}>{podnaslov}</Text>
        ) : null}
      </View>
    </View>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    vrstica: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
    },
    besedilo: {
      justifyContent: 'center',
    },
    ime: {
      color: barve.tekst,
      fontWeight: '800',
      letterSpacing: 2.4,
      lineHeight: 20,
    },
    podnaslov: {
      color: barve.tekstMehki,
      fontSize: 10.5,
      marginTop: 1,
    },
  });
}
