import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Naloga } from '../vrste';
import { barve, razmiki, zaobljenost } from '../teme';
import { IkonaKljukica, IkonaNaloge } from './Ikone';

type Props = {
  naloga: Naloga;
  opravljena: boolean;
  onPritisni: () => void;
};

// Ena jutranja aktivnost: dotik na kartico jo označi ali odznači.
export function NalogaKartica({ naloga, opravljena, onPritisni }: Props) {
  return (
    <Pressable
      onPress={onPritisni}
      android_ripple={{ color: barve.pritiskZeleni }}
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
          barva={opravljena ? barve.zelenaTemna : barve.zelena}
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
          <IkonaKljukica velikost={15} barva={barve.zelenaTemna} debelina={3} />
        ) : null}
      </View>
    </Pressable>
  );
}

const stili = StyleSheet.create({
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
    backgroundColor: barve.karticaOpravljena,
    borderColor: barve.obrobaMocna,
  },
  pritisnjena: {
    opacity: 0.85,
  },
  ikonaOkvir: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: barve.zelenaProsojna,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ikonaOkvirOpravljen: {
    backgroundColor: barve.zelena,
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
    color: barve.muted,
    textDecorationLine: 'line-through',
  },
  opis: {
    color: barve.mutedTemna,
    fontSize: 12.5,
    lineHeight: 17,
    marginTop: 2,
  },
  krog: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: barve.obrobaZelena,
    alignItems: 'center',
    justifyContent: 'center',
  },
  krogOpravljen: {
    backgroundColor: barve.zelena,
    borderColor: barve.zelena,
  },
});
