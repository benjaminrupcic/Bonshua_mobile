import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { Zaslon } from '../components/Zaslon';
import { GlavaZaslona } from '../components/GlavaZaslona';
import {
  IkonaKljucavnica,
  IkonaOdjava,
  IkonaOgenj,
  IkonaPonastavi,
} from '../components/Ikone';
import { Logotip } from '../components/Logotip';
import { datumIzIso } from '../podatki/datum';
import { oblikaDni, zacetnica } from '../podatki/besedila';
import { STEVILO_NALOG } from '../podatki/naloge';
import { barve, razmiki, zaobljenost } from '../teme';

// Zaslon Profil: podatki uporabnika, ponastavitev dneva in odjava.
export function ProfilZaslon() {
  const {
    uporabnik,
    opravljenihDanes,
    zaporedje,
    ponastaviDan,
    odjava,
  } = useBonshua();

  if (!uporabnik) return null;

  const clanOd = datumIzIso(uporabnik.casPrijave);

  const potrdiPonastavitev = () => {
    Alert.alert(
      'Ponastavi današnji dan',
      'Odstranil boš vse kljukice za današnji dan. Zgodovina prejšnjih dni ostane shranjena.',
      [
        { text: 'Prekliči', style: 'cancel' },
        {
          text: 'Ponastavi',
          style: 'destructive',
          onPress: () => ponastaviDan(),
        },
      ]
    );
  };

  const potrdiOdjavo = () => {
    Alert.alert(
      'Odjava',
      'Ali se želiš odjaviti? Tvoji lokalni podatki (dnevniki in napredek) ostanejo shranjeni na tej napravi in se ob naslednji prijavi z istim imenom spet naložijo.',
      [
        { text: 'Prekliči', style: 'cancel' },
        {
          text: 'Odjavi se',
          style: 'destructive',
          onPress: () => {
            odjava().catch((napaka) => {
              console.warn('Bonshua: odjava ni uspela.', napaka);
              Alert.alert(
                'Napaka',
                'Odjava trenutno ni uspela. Poskusi znova.'
              );
            });
          },
        },
      ]
    );
  };

  return (
    <Zaslon>
      <GlavaZaslona
        naslov="Profil"
        podnaslov="Tvoj račun in nastavitve aplikacije."
      />

      <View style={stili.profilKartica}>
        <View style={stili.avatarVeliki}>
          <Text style={stili.avatarVelikiBesedilo}>
            {zacetnica(uporabnik.ime)}
          </Text>
        </View>
        <Text style={stili.ime}>{uporabnik.ime}</Text>
        {clanOd !== '' ? (
          <Text style={stili.clanOd}>V Bonshui od {clanOd}</Text>
        ) : null}

        <View style={stili.pregledVrstica}>
          <View style={stili.pregledElement}>
            <Text style={stili.pregledVrednost}>
              {opravljenihDanes} / {STEVILO_NALOG}
            </Text>
            <Text style={stili.pregledOznaka}>Današnje naloge</Text>
          </View>
          <View style={stili.pregledLocilo} />
          <View style={stili.pregledElement}>
            <View style={stili.pregledZaporedjeVrstica}>
              <IkonaOgenj velikost={16} barva={barve.poudarek} />
              <Text style={stili.pregledVrednost}>{zaporedje}</Text>
            </View>
            <Text style={stili.pregledOznaka}>
              {oblikaDni(zaporedje)} zapored
            </Text>
          </View>
        </View>
      </View>

      <Text style={stili.razdelekNaslov}>NASTAVITVE</Text>
      <View style={stili.akcijeKartica}>
        <Pressable
          onPress={potrdiPonastavitev}
          style={({ pressed }) => [
            stili.akcija,
            pressed && stili.pritisnjeno,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Ponastavi današnji dan"
        >
          <View style={stili.akcijaIkonaPoudarek}>
            <IkonaPonastavi velikost={18} barva={barve.poudarek} />
          </View>
          <View style={stili.akcijaBesedilo}>
            <Text style={stili.akcijaNaslov}>Ponastavi današnji dan</Text>
            <Text style={stili.akcijaOpis}>
              Odstrani vse današnje kljukice. Zgodovina ostalih dni se ohrani.
            </Text>
          </View>
        </Pressable>

        <View style={stili.loclino} />

        <Pressable
          onPress={potrdiOdjavo}
          style={({ pressed }) => [
            stili.akcija,
            pressed && stili.pritisnjeno,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Odjava"
        >
          <View style={stili.akcijaIkonaNevarnost}>
            <IkonaOdjava velikost={18} barva={barve.opozorilo} />
          </View>
          <View style={stili.akcijaBesedilo}>
            <Text style={[stili.akcijaNaslov, stili.akcijaNaslovNevarnost]}>
              Odjava
            </Text>
            <Text style={stili.akcijaOpis}>
              Odjavi se iz profila. Lokalni podatki (dnevniki in napredek)
              ostanejo shranjeni na tej napravi.
            </Text>
          </View>
        </Pressable>
      </View>

      <Text style={stili.razdelekNaslov}>O NAS</Text>
      <View style={stili.onasKartica}>
        <Logotip velikost={34} podnaslov="Rasti hitro kakor bambus" />
        <Text style={stili.onasOpis}>
          Smo Bonshua – ekipa, ki verjame v moč dobrih juter. Naše poslanstvo je
          preprosto: pomagati ti, da se zjutraj lažje prebudiš, zbereš misli in
          poln energije stopiš v nov dan. Z aplikacijo te korak za korakom
          vodimo skozi idealno jutranjo rutino (kozarec vode, mrzel tuš,
          raztezanje, dihalne vaje, zdrav zajtrk, kratek sprehod in branje).
          Sledi svojemu ritmu, gradi zdrave navade in rasti hitro kakor bambus.
        </Text>
        <View style={stili.onasNoga}>
          <IkonaKljucavnica velikost={15} barva={barve.tekstTemen} />
          <Text style={stili.onasNogaBesedilo}>
            Vsi podatki so shranjeni lokalno na tej napravi in se ne pošiljajo v
            splet.
          </Text>
        </View>
      </View>
      <Text style={stili.verzija}>Bonshua 1.0.0</Text>
    </Zaslon>
  );
}

const stili = StyleSheet.create({
  profilKartica: {
    backgroundColor: barve.kartica,
    borderWidth: 1,
    borderColor: barve.obroba,
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    marginBottom: 22,
  },
  avatarVeliki: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: barve.povrsina,
    borderWidth: 2,
    borderColor: barve.obrobaMocna,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: razmiki.md,
  },
  avatarVelikiBesedilo: {
    color: barve.poudarek,
    fontSize: 30,
    fontWeight: '800',
  },
  ime: {
    color: barve.tekst,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  clanOd: {
    color: barve.tekstMehki,
    fontSize: 12.5,
    marginTop: 4,
    textAlign: 'center',
  },
  pregledVrstica: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: barve.obroba,
  },
  pregledElement: {
    flex: 1,
    alignItems: 'center',
  },
  pregledLocilo: {
    width: 1,
    height: 38,
    backgroundColor: barve.obroba,
  },
  pregledZaporedjeVrstica: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pregledVrednost: {
    color: barve.tekst,
    fontSize: 20,
    fontWeight: '800',
  },
  pregledOznaka: {
    color: barve.tekstMehki,
    fontSize: 11.5,
    marginTop: 3,
    textAlign: 'center',
  },
  razdelekNaslov: {
    color: barve.tekstTemen,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  akcijeKartica: {
    backgroundColor: barve.kartica,
    borderWidth: 1,
    borderColor: barve.obroba,
    borderRadius: zaobljenost.lg,
    overflow: 'hidden',
    marginBottom: 16,
  },
  akcija: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: razmiki.md,
    padding: razmiki.lg,
  },
  pritisnjeno: {
    opacity: 0.75,
  },
  akcijaIkonaPoudarek: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: barve.povrsina,
    alignItems: 'center',
    justifyContent: 'center',
  },
  akcijaIkonaNevarnost: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: barve.povrsina,
    alignItems: 'center',
    justifyContent: 'center',
  },
  akcijaBesedilo: {
    flex: 1,
  },
  akcijaNaslov: {
    color: barve.tekst,
    fontSize: 14.5,
    fontWeight: '700',
  },
  akcijaNaslovNevarnost: {
    color: barve.opozorilo,
  },
  akcijaOpis: {
    color: barve.tekstMehki,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3,
  },
  loclino: {
    height: 1,
    backgroundColor: barve.obroba,
    marginHorizontal: razmiki.lg,
  },
  onasKartica: {
    backgroundColor: barve.kartica,
    borderWidth: 1,
    borderColor: barve.obroba,
    borderRadius: zaobljenost.lg,
    padding: razmiki.lg,
    marginBottom: 14,
  },
  onasOpis: {
    color: barve.tekstMehki,
    fontSize: 12.5,
    lineHeight: 19,
    marginTop: 12,
  },
  onasNoga: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: barve.obrobaSibka,
  },
  onasNogaBesedilo: {
    flex: 1,
    color: barve.tekstTemen,
    fontSize: 11.5,
    lineHeight: 17,
  },
  verzija: {
    color: barve.tekstTemen,
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 4,
  },
});
