import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import {
  IkonaKljucavnica,
  IkonaStrelec,
} from '../components/Ikone';
import { LogotipZnak } from '../components/Logotip';

// Preprosta prijava z imenom. Uporabnika shranimo v AsyncStorage,
// da ga aplikacija ob naslednjem zagonu ne pozabi.
export function PrijavaZaslon() {
  const { barve, stili } = useTemaStile(ustvariStile);
  const { prijava } = useBonshua();
  const [ime, setIme] = useState('');
  const [napaka, setNapaka] = useState('');
  const [shranjevanje, setShranjevanje] = useState(false);

  const poslji = async () => {
    if (shranjevanje) return;

    const ociscenoIme = ime.trim();
    if (ociscenoIme === '') {
      setNapaka('Prosim, vnesi svoje ime.');
      return;
    }

    setNapaka('');
    setShranjevanje(true);

    try {
      await prijava(ociscenoIme);
    } catch (e) {
      setNapaka(
        e instanceof Error ? e.message : 'Prijava ni uspela. Poskusi znova.'
      );
    } finally {
      setShranjevanje(false);
    }
  };

  const spremeniIme = (vrednost: string) => {
    setIme(vrednost);
    if (napaka !== '') setNapaka('');
  };

  return (
    <SafeAreaView style={stili.varen} edges={['top', 'bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={stili.gib}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={stili.vsebina}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={stili.znamka}>
            <LogotipZnak velikost={76} />
            <Text style={stili.ime}>BONSHUA</Text>
            <Text style={stili.slogan}>Rasti hitro kakor bambus.</Text>
          </View>

          <View style={stili.kartica}>
            <Text style={stili.naslov}>Kako ti je ime?</Text>
            <Text style={stili.opis}>
              Ime uporabimo za tvoj pozdrav in osebni napredek pri jutranji
              rutini.
            </Text>

            <Text style={stili.oznaka}>TVOJE IME</Text>
            <TextInput
              style={[stili.vnos, napaka !== '' && stili.vnosNapaka]}
              value={ime}
              onChangeText={spremeniIme}
              placeholder="Vnesi svoje ime"
              placeholderTextColor={barve.tekstTemen}
              maxLength={24}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={poslji}
              selectionColor={barve.poudarekTekst}
              accessibilityLabel="Tvoje ime"
            />
            {napaka !== '' ? (
              <Text style={stili.napaka}>{napaka}</Text>
            ) : null}

            <Pressable
              onPress={poslji}
              disabled={shranjevanje}
              style={({ pressed }) => [
                stili.gumb,
                pressed && stili.gumbPritisnjen,
                shranjevanje && stili.gumbOnemogocen,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Začni svojo rutino"
            >
              {shranjevanje ? (
                <ActivityIndicator color={barve.tekstNaPrimarni} />
              ) : (
                <>
                  <Text style={stili.gumbBesedilo}>Začni svojo rutino</Text>
                  <IkonaStrelec
                    velikost={18}
                    barva={barve.tekstNaPrimarni}
                    debelina={2.4}
                  />
                </>
              )}
            </Pressable>
          </View>

          <View style={stili.opomba}>
            <IkonaKljucavnica velikost={14} barva={barve.tekstTemen} />
            <Text style={stili.opombaBesedilo}>
              Podatki se shranijo samo na tej napravi.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    varen: {
      flex: 1,
      backgroundColor: barve.ozadje,
    },
    gib: {
      flex: 1,
    },
    vsebina: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: 24,
      paddingVertical: 32,
    },
    znamka: {
      alignItems: 'center',
      marginBottom: 28,
    },
    ime: {
      color: barve.tekst,
      fontSize: 30,
      fontWeight: '800',
      letterSpacing: 4,
      marginTop: 16,
    },
    slogan: {
      color: barve.tekstMehki,
      fontSize: 14,
      marginTop: 8,
    },
    kartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: 20,
      padding: 22,
    },
    naslov: {
      color: barve.tekst,
      fontSize: 21,
      fontWeight: '800',
    },
    opis: {
      color: barve.tekstMehki,
      fontSize: 13.5,
      lineHeight: 20,
      marginTop: 6,
      marginBottom: 20,
    },
    oznaka: {
      color: barve.poudarekTekst,
      fontSize: 10.5,
      fontWeight: '800',
      letterSpacing: 1.4,
      marginBottom: 8,
    },
    vnos: {
      height: 52,
      borderRadius: zaobljenost.md,
      backgroundColor: barve.vnos,
      borderWidth: 1,
      borderColor: barve.obroba,
      paddingHorizontal: razmiki.lg,
      color: barve.tekst,
      fontSize: 16,
      fontWeight: '600',
    },
    vnosNapaka: {
      borderColor: barve.opozorilo,
    },
    napaka: {
      color: barve.opozorilo,
      fontSize: 12.5,
      marginTop: 8,
    },
    gumb: {
      marginTop: 18,
      minHeight: 52,
      borderRadius: zaobljenost.md,
      backgroundColor: barve.primarna,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    gumbPritisnjen: {
      opacity: 0.88,
    },
    gumbOnemogocen: {
      opacity: 0.7,
    },
    gumbBesedilo: {
      color: barve.tekstNaPrimarni,
      fontSize: 15.5,
      fontWeight: '800',
      letterSpacing: 0.2,
    },
    opomba: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      marginTop: 18,
    },
    opombaBesedilo: {
      color: barve.tekstTemen,
      fontSize: 12,
    },
  });
}
