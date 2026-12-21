import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { BarveTeme } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { Logotip } from './Logotip';

type Props = {
  naslov: string;
  podnaslov?: string;
};

// Skupna glava notranjih zaslonov: vektorski logotip, naslov in podnaslov.
export function GlavaZaslona({ naslov, podnaslov }: Props) {
  const { stili } = useTemaStile(ustvariStile);

  return (
    <View style={stili.okvir}>
      <View style={stili.znamka}>
        <Logotip velikost={28} />
      </View>
      <Text style={stili.naslov}>{naslov}</Text>
      {podnaslov ? <Text style={stili.podnaslov}>{podnaslov}</Text> : null}
    </View>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    okvir: {
      marginBottom: 20,
    },
    znamka: {
      marginBottom: 12,
    },
    naslov: {
      color: barve.tekst,
      fontSize: 26,
      fontWeight: '800',
      letterSpacing: -0.3,
    },
    podnaslov: {
      color: barve.tekstMehki,
      fontSize: 13.5,
      lineHeight: 20,
      marginTop: 5,
    },
  });
}
