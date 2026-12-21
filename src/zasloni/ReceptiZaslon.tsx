import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { Zaslon } from '../components/Zaslon';
import { GlavaZaslona } from '../components/GlavaZaslona';
import { PozivKPrijavi } from '../components/PozivKPrijavi';
import { IkonaZajtrk } from '../components/Ikone';
import { RECEPTI } from '../podatki/recepti';
import type { BarveTeme } from '../teme';
import { zaobljenost } from '../teme';

// Zaslon Recepti: predlogi zdravih zajtrkov (samo za prijavljene).
export function ReceptiZaslon() {
  const { barve, stili } = useTemaStile(ustvariStile);
  const { uporabnik } = useBonshua();

  if (!uporabnik) {
    return (
      <Zaslon>
        <GlavaZaslona
          naslov="Recepti"
          podnaslov="Hitri, zdravi in hranljivi obroki za uspešen začetek dneva."
        />
        <PozivKPrijavi
          naslov="Recepti so na voljo po prijavi"
          opis="Predlogi zdravih zajtrkov so namenjeni prijavljenim uporabnikom, da lahko svojo jutranjo rutino spremljaš osebno."
        />
      </Zaslon>
    );
  }

  return (
    <Zaslon>
      <GlavaZaslona
        naslov="Recepti"
        podnaslov="Hitri, zdravi in hranljivi obroki za uspešen začetek dneva."
      />

      <View style={stili.uvodKartica}>
        <View style={stili.uvodIkona}>
          <IkonaZajtrk velikost={18} barva={barve.poudarekTekst} />
        </View>
        <Text style={stili.uvodBesedilo}>
          Preprosti zajtrki, pripravljeni v nekaj minutah, ki ti dajo energijo
          za jutranjo rutino.
        </Text>
      </View>

      {RECEPTI.map((recept, indeks) => (
        <View key={recept.id} style={stili.kartica}>
          <View style={stili.karticaGlava}>
            <View style={stili.stevilkaKrog}>
              <Text style={stili.stevilkaBesedilo}>{indeks + 1}</Text>
            </View>
            <View style={stili.karticaNaslovOkvir}>
              <Text style={stili.karticaNaslov}>{recept.naziv}</Text>
              <View style={stili.oznakeVrstica}>
                {recept.oznake.map((oznaka) => (
                  <View key={oznaka} style={stili.oznaka}>
                    <Text style={stili.oznakaBesedilo}>{oznaka}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <Text style={stili.karticaOpis}>{recept.opis}</Text>

          <View style={stili.casOznaka}>
            <Text style={stili.casBesedilo}>
              Čas priprave: {recept.casPriprave}
            </Text>
          </View>
        </View>
      ))}
    </Zaslon>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    uvodKartica: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaMocna,
      borderRadius: zaobljenost.lg,
      padding: 14,
      marginBottom: 16,
    },
    uvodIkona: {
      width: 36,
      height: 36,
      borderRadius: 11,
      backgroundColor: barve.kartica,
      alignItems: 'center',
      justifyContent: 'center',
    },
    uvodBesedilo: {
      flex: 1,
      color: barve.tekstMehki,
      fontSize: 12.5,
      lineHeight: 19,
    },
    kartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: 18,
      marginBottom: 14,
    },
    karticaGlava: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
    },
    stevilkaKrog: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaMocna,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stevilkaBesedilo: {
      color: barve.poudarekTekst,
      fontSize: 12.5,
      fontWeight: '800',
    },
    karticaNaslovOkvir: {
      flex: 1,
    },
    karticaNaslov: {
      color: barve.tekst,
      fontSize: 16,
      fontWeight: '800',
      lineHeight: 22,
      letterSpacing: -0.2,
    },
    oznakeVrstica: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 7,
    },
    oznaka: {
      backgroundColor: barve.povrsina,
      borderRadius: zaobljenost.polna,
      paddingHorizontal: 8,
      paddingVertical: 3,
    },
    oznakaBesedilo: {
      color: barve.poudarekTekst,
      fontSize: 10.5,
      fontWeight: '700',
    },
    karticaOpis: {
      color: barve.tekstMehki,
      fontSize: 13,
      lineHeight: 20,
      marginTop: 12,
    },
    casOznaka: {
      alignSelf: 'flex-start',
      backgroundColor: barve.povrsina,
      borderRadius: zaobljenost.polna,
      paddingHorizontal: 10,
      paddingVertical: 5,
      marginTop: 14,
    },
    casBesedilo: {
      color: barve.poudarekTekst,
      fontSize: 11.5,
      fontWeight: '700',
    },
  });
}
