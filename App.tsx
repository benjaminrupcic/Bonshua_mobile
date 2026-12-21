import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TemaPonudnik, useTema, useTemaStile } from './src/kontekst/TemaKontekst';
import { BonshuaPonudnik, useBonshua } from './src/kontekst/BonshuaKontekst';
import { PosodobitvePonudnik } from './src/kontekst/PosodobitveKontekst';
import { ZdravjePonudnik } from './src/kontekst/ZdravjeKontekst';
import type { Zavihek } from './src/vrste';
import type { BarveTeme } from './src/teme';
import { SpodnjaNavigacija } from './src/components/SpodnjaNavigacija';
import { NalaganjeZaslon } from './src/zasloni/NalaganjeZaslon';
import { PrijavaZaslon } from './src/zasloni/PrijavaZaslon';
import { DomovZaslon } from './src/zasloni/DomovZaslon';
import { NalogeZaslon } from './src/zasloni/NalogeZaslon';
import { BambusZaslon } from './src/zasloni/BambusZaslon';
import { VajeZaslon } from './src/zasloni/VajeZaslon';
import { ReceptiZaslon } from './src/zasloni/ReceptiZaslon';
import { StatistikaZaslon } from './src/zasloni/StatistikaZaslon';
import { ProfilZaslon } from './src/zasloni/ProfilZaslon';

// Glavno ogrodje: nalaganje -> prijava -> sedem zavihkov s spodnjo navigacijo.
function Vsebina() {
  const { tema } = useTema();
  const { stili } = useTemaStile(ustvariStile);
  const { pripravljeno, uporabnik } = useBonshua();
  const [zavihek, setZavihek] = useState<Zavihek>('domov');

  // Ob prijavi ali odjavi vedno začnemo na domačem zaslonu.
  const imeUporabnika = uporabnik?.ime ?? null;
  useEffect(() => {
    setZavihek('domov');
  }, [imeUporabnika]);

  let vsebina: React.ReactNode;
  if (!pripravljeno) {
    vsebina = <NalaganjeZaslon />;
  } else if (!uporabnik) {
    vsebina = <PrijavaZaslon />;
  } else {
    vsebina = (
      <View style={stili.varen}>
        <View style={stili.vsebina}>
          {zavihek === 'domov' ? (
            <DomovZaslon
              onOdpriNaloge={() => setZavihek('naloge')}
              onOdpriProfil={() => setZavihek('profil')}
            />
          ) : null}
          {zavihek === 'naloge' ? <NalogeZaslon /> : null}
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

  return (
    <>
      <StatusBar style={tema.temna ? 'light' : 'dark'} />
      {vsebina}
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TemaPonudnik>
        <PosodobitvePonudnik>
          <BonshuaPonudnik>
            <ZdravjePonudnik>
              <Vsebina />
            </ZdravjePonudnik>
          </BonshuaPonudnik>
        </PosodobitvePonudnik>
      </TemaPonudnik>
    </SafeAreaProvider>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    varen: {
      flex: 1,
      backgroundColor: barve.ozadje,
    },
    vsebina: {
      flex: 1,
    },
  });
}
