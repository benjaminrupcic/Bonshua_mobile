import React from 'react';
import { StyleSheet, View } from 'react-native';
import { barve } from '../teme';

type Props = {
  odstotek: number;
  visina?: number;
  barva?: string;
  ozadje?: string;
};

// Vodoravna vrstica napredka z zaobljenimi konci.
export function VrsticaNapredka({
  odstotek,
  visina = 10,
  barva = barve.zelena,
  ozadje = barve.progaOzadje,
}: Props) {
  const varenOdstotek = Math.max(0, Math.min(100, Math.round(odstotek)));

  return (
    <View
      style={[
        stili.ozadje,
        {
          height: visina,
          borderRadius: visina / 2,
          backgroundColor: ozadje,
        },
      ]}
    >
      <View
        style={[
          stili.polnilo,
          {
            width: `${varenOdstotek}%`,
            borderRadius: visina / 2,
            backgroundColor: barva,
          },
        ]}
      />
    </View>
  );
}

const stili = StyleSheet.create({
  ozadje: {
    width: '100%',
    overflow: 'hidden',
  },
  polnilo: {
    height: '100%',
  },
});
