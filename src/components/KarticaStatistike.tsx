import React, { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';

type Props = {
  ikona: ReactNode;
  ozadjeIkone: string;
  vrednost: string;
  enota?: string;
  oznaka: string;
};

// Manjša kartica s številko za zaslon Statistika.
export function KarticaStatistike({
  ikona,
  ozadjeIkone,
  vrednost,
  enota,
  oznaka,
}: Props) {
  const { stili } = useTemaStile(ustvariStile);

  return (
    <View style={stili.kartica}>
      <View style={[stili.ikonaOkvir, { backgroundColor: ozadjeIkone }]}>
        {ikona}
      </View>
      <View style={stili.vrednostVrstica}>
        <Text style={stili.vrednost}>{vrednost}</Text>
        {enota ? <Text style={stili.enota}>{enota}</Text> : null}
      </View>
      <Text style={stili.oznaka}>{oznaka}</Text>
    </View>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    kartica: {
      flex: 1,
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: razmiki.lg,
      minHeight: 128,
    },
    ikonaOkvir: {
      width: 34,
      height: 34,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: razmiki.md,
    },
    vrednostVrstica: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: 5,
      flexWrap: 'wrap',
    },
    vrednost: {
      color: barve.tekst,
      fontSize: 25,
      fontWeight: '800',
      letterSpacing: -0.4,
    },
    enota: {
      color: barve.tekstMehki,
      fontSize: 12,
      fontWeight: '600',
    },
    oznaka: {
      color: barve.tekstMehki,
      fontSize: 12,
      lineHeight: 16,
      marginTop: 3,
    },
  });
}
