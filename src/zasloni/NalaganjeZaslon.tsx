import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { BarveTeme } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';

// Kratek zaslon med nalaganjem shranjenih podatkov iz AsyncStorage.
export function NalaganjeZaslon() {
  const { barve, stili } = useTemaStile(ustvariStile);

  return (
    <View style={stili.varen}>
      <ActivityIndicator size="large" color={barve.poudarekTekst} />
      <Text style={stili.besedilo}>Nalagam tvoj dan ...</Text>
    </View>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    varen: {
      flex: 1,
      backgroundColor: barve.ozadje,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
    },
    besedilo: {
      color: barve.tekstMehki,
      fontSize: 14,
      fontWeight: '600',
    },
  });
}
