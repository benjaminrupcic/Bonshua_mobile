import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { barve } from '../teme';

// Kratek zaslon med nalaganjem shranjenih podatkov iz AsyncStorage.
export function NalaganjeZaslon() {
  return (
    <View style={stili.varen}>
      <ActivityIndicator size="large" color={barve.poudarek} />
      <Text style={stili.besedilo}>Nalagam tvoj dan ...</Text>
    </View>
  );
}

const stili = StyleSheet.create({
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
