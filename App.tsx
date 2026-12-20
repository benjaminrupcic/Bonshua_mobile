import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BonshuaPonudnik, useBonshua } from './src/kontekst/BonshuaKontekst';
import type { Zavihek } from './src/vrste';
import { barve } from './src/teme';
import { SpodnjaNavigacija } from './src/components/SpodnjaNavigacija';
import { NalaganjeZaslon } from './src/zasloni/NalaganjeZaslon';
import { PrijavaZaslon } from './src/zasloni/PrijavaZaslon';
import { DomovZaslon } from './src/zasloni/DomovZaslon';
import { BambusZaslon } from './src/zasloni/BambusZaslon';
import { VajeZaslon } from './src/zasloni/VajeZaslon';
import { ReceptiZaslon } from './src/zasloni/ReceptiZaslon';
import { StatistikaZaslon } from './src/zasloni/StatistikaZaslon';
import { ProfilZaslon } from './src/zasloni/ProfilZaslon';

// Glavno ogrodje: nalaganje -> prijava -> šest zavihkov s spodnjo navigacijo.
function Vsebina() {
  const { pripravljeno, uporabnik } = useBonshua();
  const [zavihek, setZavihek] = useState<Zavihek>('domov');

  // Ob prijavi ali odjavi vedno začnemo na domačem zaslonu.
  const imeUporabnika = uporabnik?.ime ?? null;
  useEffect(() => {
    setZavihek('domov');
  }, [imeUporabnika]);

  if (!pripravljeno) {
    return <NalaganjeZaslon />;
  }

  if (!uporabnik) {
    return <PrijavaZaslon />;
  }

  return (
    <View style={stili.varen}>
      <View style={stili.vsebina}>
        {zavihek === 'domov' ? <DomovZaslon /> : null}
        {zavihek === 'bambus' ? <BambusZaslon /> : null}
        {zavihek === 'vaje' ? <VajeZaslon /> : null}
        {zavihek === 'recepti' ? <ReceptiZaslon /> : null}
        {zavihek === 'statistika' ? <StatistikaZaslon /> : null}
        {zavihek === 'profil' ? <ProfilZaslon /> : null}
      </View>
      <SpodnjaNavigacija izbran={zavihek} onIzberi={setZavihek} />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <BonshuaPonudnik>
        <Vsebina />
      </BonshuaPonudnik>
    </SafeAreaProvider>
  );
}

const stili = StyleSheet.create({
  varen: {
    flex: 1,
    backgroundColor: barve.ozadje,
  },
  vsebina: {
    flex: 1,
  },
});
