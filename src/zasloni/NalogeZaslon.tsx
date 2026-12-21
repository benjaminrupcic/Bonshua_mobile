import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { Zaslon } from '../components/Zaslon';
import { GlavaZaslona } from '../components/GlavaZaslona';
import { NalogaKartica } from '../components/NalogaKartica';
import { VrsticaNapredka } from '../components/VrsticaNapredka';
import { NALOGE, STEVILO_NALOG, MISLI_DNEVA } from '../podatki/naloge';
import { danVLetu } from '../podatki/datum';
import { oblikaDni, oblikaNalog } from '../podatki/besedila';
import {
  IkonaBambus,
  IkonaIskra,
  IkonaOgenj,
} from '../components/Ikone';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';

// Zaslon Naloge: dnevni napredek, misel dneva in seznam 7 jutranjih aktivnosti.
export function NalogeZaslon() {
  const { barve, stili } = useTemaStile(ustvariStile);
  const {
    uporabnik,
    danes,
    dnevniZapis,
    opravljenihDanes,
    odstotekDanes,
    zaporedje,
    preklopiNalogo,
  } = useBonshua();

  if (!uporabnik) return null;

  const misel =
    MISLI_DNEVA[Math.abs(danVLetu(danes)) % MISLI_DNEVA.length] ?? '';
  const ostane = STEVILO_NALOG - opravljenihDanes;
  const vseOpravljeno = ostane === 0;

  return (
    <Zaslon>
      <GlavaZaslona
        naslov="Naloge"
        podnaslov="Jutranje aktivnosti in tvoj dnevni napredek."
      />

      {/* Kartica dnevnega napredka */}
      <View style={stili.napredekKartica}>
        <View style={stili.napredekVrh}>
          <View style={stili.napredekBesedilo}>
            <Text style={stili.napredekNaslov}>Današnji napredek</Text>
            <Text style={stili.napredekOpis}>
              {opravljenihDanes} od {STEVILO_NALOG} nalog opravljenih
            </Text>
          </View>
          <Text style={stili.odstotek}>{odstotekDanes} %</Text>
        </View>

        <VrsticaNapredka odstotek={odstotekDanes} visina={10} />

        <View style={stili.napredekNoga}>
          <Text style={stili.napredekNogaBesedilo}>
            {vseOpravljeno
              ? 'Vse opravljeno! Polna rast bambusa.'
              : `Še ${ostane} ${oblikaNalog(ostane)} do polnega bambusa.`}
          </Text>
          {zaporedje > 0 ? (
            <View style={stili.poudarjenaOznaka}>
              <IkonaOgenj
                velikost={12}
                barva={barve.poudarekTekst}
                debelina={2.2}
              />
              <Text style={stili.poudarjenaOznakaBesedilo}>
                {zaporedje} {oblikaDni(zaporedje)} zapored
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      {/* Misel dneva */}
      <View style={stili.miselKartica}>
        <View style={stili.miselGlava}>
          <IkonaIskra velikost={13} barva={barve.poudarekTekst} />
          <Text style={stili.miselOznaka}>MISEL DNEVA</Text>
        </View>
        <Text style={stili.miselBesedilo}>„{misel}“</Text>
      </View>

      {/* Seznam aktivnosti */}
      <View style={stili.razdelekGlava}>
        <Text style={stili.razdelekNaslov}>Jutranje aktivnosti</Text>
        <View style={[stili.stevec, vseOpravljeno && stili.stevecPoln]}>
          <Text
            style={[
              stili.stevecBesedilo,
              vseOpravljeno && stili.stevecBesediloPoln,
            ]}
          >
            {opravljenihDanes} / {STEVILO_NALOG}
          </Text>
        </View>
      </View>

      {NALOGE.map((naloga) => (
        <NalogaKartica
          key={naloga.id}
          naloga={naloga}
          opravljena={dnevniZapis[naloga.id] === true}
          onPritisni={() => preklopiNalogo(naloga.id)}
        />
      ))}

      {vseOpravljeno ? (
        <View style={stili.zakljucek}>
          <IkonaBambus velikost={18} barva={barve.poudarekTekst} />
          <Text style={stili.zakljucekBesedilo}>
            Odlično jutro! Vseh 7 nalog je opravljenih.
          </Text>
        </View>
      ) : null}
    </Zaslon>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    napredekKartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: razmiki.lg + 2,
      marginBottom: 14,
    },
    napredekVrh: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14,
    },
    napredekBesedilo: {
      flex: 1,
      paddingRight: razmiki.md,
    },
    napredekNaslov: {
      color: barve.tekst,
      fontSize: 15.5,
      fontWeight: '700',
    },
    napredekOpis: {
      color: barve.tekstMehki,
      fontSize: 12.5,
      marginTop: 3,
    },
    odstotek: {
      color: barve.poudarekTekst,
      fontSize: 29,
      fontWeight: '800',
      letterSpacing: -0.6,
    },
    napredekNoga: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      marginTop: razmiki.md,
    },
    napredekNogaBesedilo: {
      flex: 1,
      color: barve.tekstMehki,
      fontSize: 12.5,
      lineHeight: 17,
    },
    poudarjenaOznaka: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: barve.povrsina,
      borderRadius: zaobljenost.polna,
      paddingHorizontal: 9,
      paddingVertical: 4,
    },
    poudarjenaOznakaBesedilo: {
      color: barve.poudarekTekst,
      fontSize: 11,
      fontWeight: '800',
    },
    miselKartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderLeftWidth: 3,
      borderLeftColor: barve.primarna,
      borderRadius: zaobljenost.lg,
      padding: razmiki.lg,
      marginBottom: 24,
    },
    miselGlava: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 8,
    },
    miselOznaka: {
      color: barve.poudarekTekst,
      fontSize: 10.5,
      fontWeight: '800',
      letterSpacing: 1.4,
    },
    miselBesedilo: {
      color: barve.tekstMehki,
      fontSize: 14,
      lineHeight: 22,
      fontStyle: 'italic',
    },
    razdelekGlava: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: razmiki.md,
    },
    razdelekNaslov: {
      color: barve.tekst,
      fontSize: 18,
      fontWeight: '800',
      letterSpacing: -0.2,
    },
    stevec: {
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.polna,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    stevecPoln: {
      backgroundColor: barve.primarna,
      borderColor: barve.primarna,
    },
    stevecBesedilo: {
      color: barve.tekstMehki,
      fontSize: 11.5,
      fontWeight: '700',
    },
    stevecBesediloPoln: {
      color: barve.tekstNaPrimarni,
    },
    zakljucek: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaMocna,
      borderRadius: zaobljenost.md,
      padding: razmiki.md,
      marginTop: 6,
    },
    zakljucekBesedilo: {
      flex: 1,
      color: barve.poudarekTekst,
      fontSize: 12.5,
      fontWeight: '600',
      lineHeight: 18,
    },
  });
}
