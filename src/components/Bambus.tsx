import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import Svg, {
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { barveBambusa } from '../teme';

type Props = {
  // 0–7: koliko današnjih nalog je opravljenih.
  stopnja: number;
  // Zaporedni zaključeni dnevi (za zlate iskrice).
  zaporedje: number;
  visina?: number;
};

type IskricaProps = {
  x: number;
  y: number;
  velikost: number;
  opacnost: number;
};

// Štirikraka zlata iskrica kot vektorska pot.
function Iskrica({ x, y, velikost, opacnost }: IskricaProps) {
  const notranja = velikost * 0.28;

  return (
    <Path
      d={`M${x} ${y - velikost} L${x + notranja} ${y - notranja} L${x + velikost} ${y} L${x + notranja} ${y + notranja} L${x} ${y + velikost} L${x - notranja} ${y + notranja} L${x - velikost} ${y} L${x - notranja} ${y - notranja} Z`}
      fill={barveBambusa.iskrica}
      opacity={opacnost}
    />
  );
}

// Vektorski bambus po vzoru spletne aplikacije RPS_bonshua.
// Kalček je viden vedno, ob vsaki opravljeni nalogi pa se odpre nov člen,
// nato listi, ob 6. nalogi popki in ob 7. nalogi krona bambusa.
export function Bambus({ stopnja, zaporedje, visina = 300 }: Props) {
  const raven = Math.max(0, Math.min(7, Math.round(stopnja)));
  const zaporednih = Math.max(0, Math.round(zaporedje));

  const animacija = useRef(new Animated.Value(1)).current;
  const prejsnjaRaven = useRef(raven);

  // Ob rasti bambus nežno "poskoči", da je napredek bolj opazen.
  useEffect(() => {
    if (prejsnjaRaven.current === raven) return;
    prejsnjaRaven.current = raven;

    animacija.setValue(0.95);
    Animated.spring(animacija, {
      toValue: 1,
      friction: 5,
      tension: 70,
      useNativeDriver: true,
    }).start();
  }, [raven, animacija]);

  const mocSijaja = 0.35 + (raven / 7) * 0.65;
  const imaIskrice = zaporednih >= 3;
  const imaVecIskric = zaporednih >= 7;

  return (
    <Animated.View
      style={[
        stili.okvir,
        { height: visina, transform: [{ scale: animacija }] },
      ]}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 -18 200 278"
        preserveAspectRatio="xMidYMid meet"
      >
        <Defs>
          <LinearGradient id="bambus-steblo" x1="0" x2="1">
            <Stop offset="0" stopColor={barveBambusa.stebloTemno} />
            <Stop offset="0.35" stopColor={barveBambusa.stebloSrednje} />
            <Stop offset="0.55" stopColor={barveBambusa.stebloSvetlo} />
            <Stop offset="0.78" stopColor={barveBambusa.stebloZeleno} />
            <Stop offset="1" stopColor={barveBambusa.stebloGloboko} />
          </LinearGradient>
          <LinearGradient
            id="bambus-list-temni"
            x1="0"
            y1="0"
            x2="0.9"
            y2="1"
          >
            <Stop offset="0" stopColor={barveBambusa.listSrednji} />
            <Stop offset="1" stopColor={barveBambusa.listTemen} />
          </LinearGradient>
          <LinearGradient
            id="bambus-list-svetli"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <Stop offset="0" stopColor={barveBambusa.listSvetelVrh} />
            <Stop offset="1" stopColor={barveBambusa.listSvetel} />
          </LinearGradient>
          <LinearGradient id="bambus-lonec" x1="0" x2="1">
            <Stop offset="0" stopColor={barveBambusa.lonecTemen} />
            <Stop offset="0.5" stopColor={barveBambusa.lonecSrednji} />
            <Stop offset="1" stopColor={barveBambusa.lonecGloboko} />
          </LinearGradient>
          <RadialGradient
            id="bambus-sijaj"
            cx="50%"
            cy="50%"
            r="50%"
          >
            <Stop offset="0" stopColor={barveBambusa.sijaj} stopOpacity="0.22" />
            <Stop offset="1" stopColor={barveBambusa.sijaj} stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Svetlobni sijaj za bambusom */}
        <Ellipse
          cx="100"
          cy="132"
          rx="88"
          ry="104"
          fill="url(#bambus-sijaj)"
          opacity={mocSijaja}
        />

        {/* Senca in lonček */}
        <Ellipse cx="100" cy="242" rx="55" ry="10" fill={barveBambusa.senca} opacity="0.65" />
        <Path
          d="M70 239h60l-9 19H79z"
          fill="url(#bambus-lonec)"
          stroke={barveBambusa.lonecRob}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Rect x="68" y="238" width="64" height="7" rx="3" fill={barveBambusa.lonecSvetel} />
        <Path
          d="M85 250v5m30-5v5"
          stroke={barveBambusa.lonecRob}
          strokeWidth={2}
          opacity={0.7}
          strokeLinecap="round"
        />

        {/* Kalček (vedno viden) */}
        <Path
          d="M97 240 Q96.5 233 97.8 228 Q100 226 102.2 228 Q103.5 233 103 240 Z"
          fill="url(#bambus-steblo)"
          stroke={barveBambusa.stebloObroba}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />

        {/* 1. člen */}
        {raven >= 1 ? (
          <G>
            <Path
              d="M89 240 L89.9 213 L110.1 213 L111 240 Z"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
            <Path
              d="M90 213q10 4 20 0"
              fill="none"
              stroke={barveBambusa.stebloNotranjiRob}
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={0.85}
            />
            <Path
              d="M90.5 215.3q9.5 3.7 19 0"
              fill="none"
              stroke={barveBambusa.stebloOdsev}
              strokeWidth={1}
              strokeLinecap="round"
              opacity={0.5}
            />
            <Ellipse
              cx="100"
              cy="213"
              rx="10.7"
              ry="2.6"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.2}
            />
            <Ellipse cx="100" cy="212.3" rx="7" ry="1.1" fill={barveBambusa.stebloVrh} opacity={0.35} />
          </G>
        ) : null}

        {/* 2. člen */}
        {raven >= 2 ? (
          <G>
            <Path
              d="M89.9 213 L90.7 186 L109.3 186 L110.1 213 Z"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
            <Path
              d="M90.8 186q9.2 3.8 18.4 0"
              fill="none"
              stroke={barveBambusa.stebloNotranjiRob}
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={0.85}
            />
            <Path
              d="M91.4 188.2q8.6 3.5 17.2 0"
              fill="none"
              stroke={barveBambusa.stebloOdsev}
              strokeWidth={1}
              strokeLinecap="round"
              opacity={0.5}
            />
            <Ellipse
              cx="100"
              cy="186"
              rx="9.8"
              ry="2.5"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.2}
            />
            <Ellipse cx="100" cy="185.3" rx="6.4" ry="1.1" fill={barveBambusa.stebloVrh} opacity={0.35} />
          </G>
        ) : null}

        {/* 3. člen */}
        {raven >= 3 ? (
          <G>
            <Path
              d="M90.7 186 L91.6 159 L108.4 159 L109.3 186 Z"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
            <Path
              d="M91.7 159q8.3 3.7 16.6 0"
              fill="none"
              stroke={barveBambusa.stebloNotranjiRob}
              strokeWidth={2}
              strokeLinecap="round"
              opacity={0.85}
            />
            <Path
              d="M92.3 161.2q7.7 3.4 15.4 0"
              fill="none"
              stroke={barveBambusa.stebloOdsev}
              strokeWidth={0.95}
              strokeLinecap="round"
              opacity={0.5}
            />
            <Ellipse
              cx="100"
              cy="159"
              rx="8.9"
              ry="2.4"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.2}
            />
            <Ellipse cx="100" cy="158.3" rx="5.8" ry="1" fill={barveBambusa.stebloVrh} opacity={0.35} />
          </G>
        ) : null}

        {/* 4. člen */}
        {raven >= 4 ? (
          <G>
            <Path
              d="M91.6 159 L92.4 132 L107.6 132 L108.4 159 Z"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
            <Path
              d="M92.5 132q7.5 3.5 15 0"
              fill="none"
              stroke={barveBambusa.stebloNotranjiRob}
              strokeWidth={2}
              strokeLinecap="round"
              opacity={0.85}
            />
            <Path
              d="M93.1 134.2q6.9 3.2 13.8 0"
              fill="none"
              stroke={barveBambusa.stebloOdsev}
              strokeWidth={0.95}
              strokeLinecap="round"
              opacity={0.5}
            />
            <Ellipse
              cx="100"
              cy="132"
              rx="8.1"
              ry="2.3"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.2}
            />
            <Ellipse cx="100" cy="131.3" rx="5.2" ry="1" fill={barveBambusa.stebloVrh} opacity={0.35} />
          </G>
        ) : null}

        {/* 5. člen */}
        {raven >= 5 ? (
          <G>
            <Path
              d="M92.4 132 L93.3 105 L106.7 105 L107.6 132 Z"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
            <Path
              d="M93.4 105q6.6 3.4 13.2 0"
              fill="none"
              stroke={barveBambusa.stebloNotranjiRob}
              strokeWidth={1.9}
              strokeLinecap="round"
              opacity={0.85}
            />
            <Path
              d="M94 107.1q6 3.1 12 0"
              fill="none"
              stroke={barveBambusa.stebloOdsev}
              strokeWidth={0.9}
              strokeLinecap="round"
              opacity={0.5}
            />
            <Ellipse
              cx="100"
              cy="105"
              rx="7.2"
              ry="2.2"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.2}
            />
            <Ellipse cx="100" cy="104.3" rx="4.6" ry="0.95" fill={barveBambusa.stebloVrh} opacity={0.35} />
          </G>
        ) : null}

        {/* 6. člen */}
        {raven >= 6 ? (
          <G>
            <Path
              d="M93.3 105 L94.1 78 L105.9 78 L106.7 105 Z"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
            <Path
              d="M94.2 78q5.8 3.2 11.6 0"
              fill="none"
              stroke={barveBambusa.stebloNotranjiRob}
              strokeWidth={1.8}
              strokeLinecap="round"
              opacity={0.85}
            />
            <Path
              d="M94.7 80.1q5.3 2.9 10.6 0"
              fill="none"
              stroke={barveBambusa.stebloOdsev}
              strokeWidth={0.9}
              strokeLinecap="round"
              opacity={0.5}
            />
            <Ellipse
              cx="100"
              cy="78"
              rx="6.4"
              ry="2.1"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.2}
            />
            <Ellipse cx="100" cy="77.3" rx="4" ry="0.9" fill={barveBambusa.stebloVrh} opacity={0.35} />
          </G>
        ) : null}

        {/* 7. člen */}
        {raven >= 7 ? (
          <G>
            <Path
              d="M94.1 78 L95 51 L105 51 L105.9 78 Z"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
            <Path
              d="M95.1 51q4.9 3 9.8 0"
              fill="none"
              stroke={barveBambusa.stebloNotranjiRob}
              strokeWidth={1.7}
              strokeLinecap="round"
              opacity={0.85}
            />
            <Path
              d="M95.6 53q4.4 2.6 8.8 0"
              fill="none"
              stroke={barveBambusa.stebloOdsev}
              strokeWidth={0.85}
              strokeLinecap="round"
              opacity={0.5}
            />
            <Ellipse
              cx="100"
              cy="51"
              rx="5.5"
              ry="2"
              fill="url(#bambus-steblo)"
              stroke={barveBambusa.stebloObroba}
              strokeWidth={1.2}
            />
            <Ellipse cx="100" cy="50.3" rx="3.4" ry="0.85" fill={barveBambusa.stebloVrh} opacity={0.35} />
          </G>
        ) : null}

        {/* Listi ob 2. nalogi */}
        {raven >= 2 ? (
          <G>
            <Path
              d="M90 202 Q66 186 42 190 Q66 204 88 207 Z"
              fill="url(#bambus-list-temni)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M88 208 Q66 212 50 224 Q72 224 89 214 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M86 203 Q66 195 48 192 M85 210 Q68 215 56 221"
              fill="none"
              stroke={barveBambusa.listZila}
              strokeWidth={0.8}
              opacity={0.5}
              strokeLinecap="round"
            />
          </G>
        ) : null}

        {/* Listi ob 3. nalogi */}
        {raven >= 3 ? (
          <G>
            <Path
              d="M109 176 Q133 160 158 164 Q134 178 109 182 Z"
              fill="url(#bambus-list-temni)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M109 184 Q131 188 147 201 Q125 200 108 190 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M109 179 Q130 169 151 165 M109 186 Q126 192 141 197"
              fill="none"
              stroke={barveBambusa.listZila}
              strokeWidth={0.8}
              opacity={0.5}
              strokeLinecap="round"
            />
          </G>
        ) : null}

        {/* Listi ob 4. nalogi */}
        {raven >= 4 ? (
          <G>
            <Path
              d="M91.5 150 Q68 132 40 136 Q66 150 90 156 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M90 158 Q68 164 52 178 Q76 176 91 163 Z"
              fill="url(#bambus-list-temni)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M89 151 Q68 142 46 139 M88 162 Q72 168 58 175"
              fill="none"
              stroke={barveBambusa.listZila}
              strokeWidth={0.8}
              opacity={0.5}
              strokeLinecap="round"
            />
          </G>
        ) : null}

        {/* Listi ob 5. nalogi */}
        {raven >= 5 ? (
          <G>
            <Path
              d="M107.3 122 Q131 104 160 108 Q134 124 108 129 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M108 132 Q134 138 152 152 Q128 152 107 138 Z"
              fill="url(#bambus-list-temni)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M108 125 Q130 115 153 110 M108 135 Q128 141 145 149"
              fill="none"
              stroke={barveBambusa.listZila}
              strokeWidth={0.8}
              opacity={0.5}
              strokeLinecap="round"
            />
          </G>
        ) : null}

        {/* Listi ob 6. nalogi */}
        {raven >= 6 ? (
          <G>
            <Path
              d="M93.5 94 Q72 74 46 78 Q70 92 92 99 Z"
              fill="url(#bambus-list-temni)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M92 100 Q74 104 60 118 Q82 116 94 105 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M93 90 Q82 66 62 58 Q82 72 91 94 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M90 95 Q72 86 52 81 M90 104 Q76 110 66 114 M91 90 Q82 74 68 63"
              fill="none"
              stroke={barveBambusa.listZila}
              strokeWidth={0.8}
              opacity={0.5}
              strokeLinecap="round"
            />
          </G>
        ) : null}

        {/* Krona ob 7. nalogi */}
        {raven >= 7 ? (
          <G>
            <Path
              d="M100 52 Q80 32 56 30 Q78 48 96 58 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M100 52 Q120 32 144 30 Q122 48 104 58 Z"
              fill="url(#bambus-list-temni)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M99 49 Q94 34 102 26 Q107 38 103 52 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M97 54 Q80 44 64 35 M103 54 Q120 44 136 35 M100 49 Q101 38 102 32"
              fill="none"
              stroke={barveBambusa.listZila}
              strokeWidth={0.8}
              opacity={0.5}
              strokeLinecap="round"
            />
          </G>
        ) : null}

        {/* Popki ob 6. nalogi */}
        {raven >= 6 ? (
          <G>
            <Path
              d="M84 240 Q80 228 68 222 Q84 222 90 236 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M116 240 Q120 228 132 222 Q116 222 110 236 Z"
              fill="url(#bambus-list-temni)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
            <Path
              d="M72 224 Q62 220 56 222 Q64 228 74 228 Z"
              fill="url(#bambus-list-temni)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1}
              strokeLinejoin="round"
            />
            <Path
              d="M128 224 Q138 220 144 222 Q136 228 126 228 Z"
              fill="url(#bambus-list-svetli)"
              stroke={barveBambusa.listObroba}
              strokeWidth={1}
              strokeLinejoin="round"
            />
          </G>
        ) : null}

        {/* Zlate iskrice za vztrajnost (3+ oziroma 7+ zaporednih dni) */}
        {imaIskrice ? (
          <G>
            <Iskrica x={34} y={64} velikost={11} opacnost={0.9} />
            <Iskrica x={168} y={88} velikost={13} opacnost={0.85} />
            <Iskrica x={46} y={24} velikost={8} opacnost={0.75} />
          </G>
        ) : null}
        {imaVecIskric ? (
          <G>
            <Iskrica x={170} y={130} velikost={9} opacnost={0.8} />
            <Iskrica x={28} y={112} velikost={7} opacnost={0.7} />
          </G>
        ) : null}
      </Svg>
    </Animated.View>
  );
}

const stili = StyleSheet.create({
  okvir: {
    width: '100%',
  },
});
