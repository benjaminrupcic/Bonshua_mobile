import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Naloga } from '../vrste';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { IkonaKljukica, IkonaNaloge } from './Ikone';

type Props = {
  naloga: Naloga;
  opravljena: boolean;
  onPritisni: () => void;
};

// Ena jutranja aktivnost: dotik na kartico jo označi ali odznači.
export function NalogaKartica({ naloga, opravljena, onPritisni }: Props) {
  const { barve, stili } = useTemaStile(ustvariStile);

  return (
    <Pressable
      onPress={onPritisni}
      android_ripple={{ color: barve.obrobaMocna }}
      style={({ pressed }) => [
        stili.kartica,
        opravljena && stili.karticaOpravljena,
        pressed && stili.pritisnjena,
      ]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: opravljena }}
      accessibilityLabel={naloga.naziv}
      accessibilityHint={naloga.opis}
    >
      <View
        style={[
          stili.ikonaOkvir,
          opravljena && stili.ikonaOkvirOpravljen,
        ]}
      >
        <IkonaNaloge
          vrsta={naloga.ikona}
          velikost={20}
          barva={opravljena ? barve.tekstNaPrimarni : barve.poudarekTekst}
        />
      </View>

      <View style={stili.besediloOkvir}>
        <Text
          style={[stili.naziv, opravljena && stili.nazivOpravljen]}
        >
          {naloga.naziv}
        </Text>
        <Text style={stili.opis}>{naloga.opis}</Text>
      </View>

      <View style={[stili.krog, opravljena && stili.krogOpravljen]}>
        {opravljena ? (
          <IkonaKljukica
            velikost={15}
            barva={barve.tekstNaPrimarni}
            debelina={3}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    kartica: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: razmiki.md,
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.md,
      paddingVertical: razmiki.md,
      paddingHorizontal: razmiki.md,
      marginBottom: 10,
      overflow: 'hidden',
    },
    karticaOpravljena: {
      backgroundColor: barve.povrsina,
      borderColor: barve.obrobaMocna,
    },
    pritisnjena: {
      opacity: 0.85,
    },
    ikonaOkvir: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: barve.povrsina,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ikonaOkvirOpravljen: {
      backgroundColor: barve.primarna,
    },
    besediloOkvir: {
      flex: 1,
    },
    naziv: {
      color: barve.tekst,
      fontSize: 15,
      fontWeight: '600',
      lineHeight: 20,
    },
    nazivOpravljen: {
      color: barve.tekstMehki,
      textDecorationLine: 'line-through',
    },
    opis: {
      color: barve.tekstTemen,
      fontSize: 12.5,
      lineHeight: 17,
      marginTop: 2,
    },
    krog: {
      width: 26,
      height: 26,
      borderRadius: 13,
      borderWidth: 2,
      borderColor: barve.primarna,
      alignItems: 'center',
      justifyContent: 'center',
    },
    krogOpravljen: {
      backgroundColor: barve.primarna,
      borderColor: barve.primarna,
    },
  });
}
