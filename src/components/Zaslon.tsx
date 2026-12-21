import React, { type ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { BarveTeme } from '../teme';
import { razmiki } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';

type Props = {
  children: ReactNode;
};

// Skupni okvir vsakega zaslona: varna cona, ozadje aktivne teme in pomikanje.
export function Zaslon({ children }: Props) {
  const { stili } = useTemaStile(ustvariStile);

  return (
    <SafeAreaView style={stili.varen} edges={['top', 'left', 'right']}>
      <ScrollView
        style={stili.pomik}
        contentContainerStyle={stili.vsebina}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    varen: {
      flex: 1,
      backgroundColor: barve.ozadje,
    },
    pomik: {
      flex: 1,
    },
    vsebina: {
      paddingHorizontal: razmiki.xl,
      paddingTop: razmiki.md,
      paddingBottom: 36,
    },
  });
}
