import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { IkonaKljucavnica } from './Ikone';

type Props = {
  naslov: string;
  opis: string;
  onPrijavi?: () => void;
};

// Jasen poziv k prijavi za vsebine, ki so na voljo le prijavljenim uporabnikom.
export function PozivKPrijavi({ naslov, opis, onPrijavi }: Props) {
  const { barve, stili } = useTemaStile(ustvariStile);

  return (
    <View style={stili.kartica}>
      <View style={stili.ikonaOkvir}>
        <IkonaKljucavnica velikost={26} barva={barve.poudarekTekst} />
      </View>
      <Text style={stili.naslov}>{naslov}</Text>
      <Text style={stili.opis}>{opis}</Text>
      {onPrijavi ? (
        <Pressable
          onPress={onPrijavi}
          style={({ pressed }) => [
            stili.gumb,
            pressed && stili.gumbPritisnjen,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Prijavi se"
        >
          <Text style={stili.gumbBesedilo}>Prijavi se</Text>
        </Pressable>
      ) : (
        <Text style={stili.opomba}>
          Za ogled te vsebine se moraš najprej prijaviti z imenom.
        </Text>
      )}
    </View>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    kartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: 22,
      alignItems: 'center',
    },
    ikonaOkvir: {
      width: 58,
      height: 58,
      borderRadius: 18,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaMocna,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: razmiki.md,
    },
    naslov: {
      color: barve.tekst,
      fontSize: 18,
      fontWeight: '800',
      textAlign: 'center',
    },
    opis: {
      color: barve.tekstMehki,
      fontSize: 13,
      lineHeight: 20,
      textAlign: 'center',
      marginTop: 8,
    },
    gumb: {
      marginTop: 18,
      minHeight: 46,
      paddingHorizontal: razmiki.xxl,
      borderRadius: zaobljenost.md,
      backgroundColor: barve.primarna,
      alignItems: 'center',
      justifyContent: 'center',
    },
    gumbPritisnjen: {
      opacity: 0.85,
    },
    gumbBesedilo: {
      color: barve.tekstNaPrimarni,
      fontSize: 14.5,
      fontWeight: '800',
    },
    opomba: {
      color: barve.tekstTemen,
      fontSize: 12,
      marginTop: 14,
      textAlign: 'center',
    },
  });
}
