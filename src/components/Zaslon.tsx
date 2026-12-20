import React, { type ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { barve, razmiki } from '../teme';

type Props = {
  children: ReactNode;
};

// Skupni okvir vsakega zaslona: varna cona, temno ozadje in pomikanje.
export function Zaslon({ children }: Props) {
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

const stili = StyleSheet.create({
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
