import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Zavihek } from '../vrste';
import type { BarveTeme } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';
import {
  IkonaBambus,
  IkonaDomov,
  IkonaProfil,
  IkonaRaztezanje,
  IkonaSeznam,
  IkonaStatistika,
  IkonaZajtrk,
} from './Ikone';

type Props = {
  izbran: Zavihek;
  onIzberi: (zavihek: Zavihek) => void;
};

const ZAVIHKI: Array<{ id: Zavihek; naziv: string }> = [
  { id: 'domov', naziv: 'Domov' },
  { id: 'naloge', naziv: 'Naloge' },
  { id: 'bambus', naziv: 'Bambus' },
  { id: 'vaje', naziv: 'Vaje' },
  { id: 'recepti', naziv: 'Recepti' },
  { id: 'statistika', naziv: 'Statistika' },
  { id: 'profil', naziv: 'Profil' },
];

function ikonaZavihka(id: Zavihek, barva: string) {
  switch (id) {
    case 'domov':
      return <IkonaDomov barva={barva} velikost={20} />;
    case 'naloge':
      return <IkonaSeznam barva={barva} velikost={20} />;
    case 'bambus':
      return <IkonaBambus barva={barva} velikost={20} />;
    case 'vaje':
      return <IkonaRaztezanje barva={barva} velikost={20} />;
    case 'recepti':
      return <IkonaZajtrk barva={barva} velikost={20} />;
    case 'statistika':
      return <IkonaStatistika barva={barva} velikost={20} />;
    case 'profil':
      return <IkonaProfil barva={barva} velikost={20} />;
    default:
      return null;
  }
}

// Spodnja navigacija s sedmimi zavihki.
export function SpodnjaNavigacija({ izbran, onIzberi }: Props) {
  const { barve, stili } = useTemaStile(ustvariStile);

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={stili.varen}>
      <View style={stili.vrstica}>
        {ZAVIHKI.map((zavihek) => {
          const aktiven = zavihek.id === izbran;
          const barvaIkone = aktiven
            ? barve.poudarekTekst
            : barve.tekstTemen;

          return (
            <Pressable
              key={zavihek.id}
              onPress={() => onIzberi(zavihek.id)}
              style={({ pressed }) => [
                stili.zavihek,
                pressed && stili.pritisnjen,
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: aktiven }}
              accessibilityLabel={zavihek.naziv}
            >
              <View
                style={[
                  stili.ikonaOkvir,
                  aktiven && stili.ikonaOkvirAktiven,
                ]}
              >
                {ikonaZavihka(zavihek.id, barvaIkone)}
              </View>
              <Text style={[stili.napis, aktiven && stili.napisAktiven]}>
                {zavihek.naziv}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    varen: {
      backgroundColor: barve.ozadjeGloboko,
      borderTopWidth: 1,
      borderTopColor: barve.obroba,
    },
    vrstica: {
      flexDirection: 'row',
      paddingHorizontal: 2,
      paddingTop: 7,
      paddingBottom: 5,
    },
    zavihek: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 2,
    },
    pritisnjen: {
      opacity: 0.7,
    },
    ikonaOkvir: {
      width: 42,
      height: 28,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ikonaOkvirAktiven: {
      backgroundColor: barve.povrsina,
    },
    napis: {
      color: barve.tekstTemen,
      fontSize: 9,
      fontWeight: '600',
      marginTop: 3,
    },
    napisAktiven: {
      color: barve.poudarek,
      fontWeight: '800',
    },
  });
}
