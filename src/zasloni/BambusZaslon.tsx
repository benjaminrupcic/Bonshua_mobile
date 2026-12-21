import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { Zaslon } from '../components/Zaslon';
import { GlavaZaslona } from '../components/GlavaZaslona';
import { Bambus } from '../components/Bambus';
import { VrsticaNapredka } from '../components/VrsticaNapredka';
import {
  IkonaBambus,
  IkonaIskra,
  IkonaOgenj,
} from '../components/Ikone';
import { STEVILO_NALOG } from '../podatki/naloge';
import { oblikaClenov, oblikaDni, oblikaNalog } from '../podatki/besedila';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';

type Sporocilo = {
  naslov: string;
  opis: string;
};

function sporociloRasti(stopnja: number): Sporocilo {
  const preostalo = STEVILO_NALOG - stopnja;

  if (stopnja === 0) {
    return {
      naslov: 'Bambus še spi',
      opis: 'Opravi prvo jutranjo nalogo in prebudi kalček. Vsak nov člen ga približa polni rasti.',
    };
  }

  if (stopnja <= 3) {
    return {
      naslov: 'Kalček poganja',
      opis: `Opravljenih je ${stopnja} od ${STEVILO_NALOG} nalog. Vsaka naslednja naloga doda nov člen bambusa.`,
    };
  }

  if (stopnja < STEVILO_NALOG) {
    return {
      naslov: 'Bambus lepo raste',
      opis: `Samo še ${preostalo} ${oblikaNalog(preostalo)} do polne rasti. Listi so že lepo razprti.`,
    };
  }

  return {
    naslov: 'Polna rast!',
    opis: 'Vse današnje naloge so opravljene. Tvoj bambus je pognal novo krono in popke.',
  };
}

const POJASNILA = [
  'Vsaka opravljena naloga doda en člen bambusa. Sedem nalog pomeni polno rast.',
  'Ko opraviš vseh 7 nalog v enem dnevu, se tvoje zaporedje podaljša za en dan.',
  'Ob 3 zaporednih dneh se okoli bambusa prikažejo zelene iskrice, ob 7 dneh pa jih je še več.',
];

// Zaslon Bambus: velika vektorska rastlina, ki raste z dnevnim napredkom.
export function BambusZaslon() {
  const { barve, stili } = useTemaStile(ustvariStile);
  const { opravljenihDanes, odstotekDanes, zaporedje } = useBonshua();
  const stopnja = opravljenihDanes;
  const sporocilo = sporociloRasti(stopnja);

  return (
    <Zaslon>
      <GlavaZaslona
        naslov="Tvoj bambus"
        podnaslov="Raste z vsako opravljeno nalogo in s tvojo vztrajnostjo."
      />

      <View style={stili.scenaKartica}>
        <View style={stili.scenaGlava}>
          <View style={stili.scenaBesedilo}>
            <Text style={stili.scenaNadnaslov}>STOPNJA RASTI</Text>
            <Text style={stili.scenaStopnja}>
              {stopnja} / {STEVILO_NALOG} {oblikaClenov(stopnja)}
            </Text>
          </View>
          {zaporedje > 0 ? (
            <View style={stili.poudarjenaOznaka}>
              <IkonaOgenj
                velikost={13}
                barva={barve.poudarekTekst}
                debelina={2.2}
              />
              <Text style={stili.poudarjenaOznakaBesedilo}>
                {zaporedje} {oblikaDni(zaporedje)} zapored
              </Text>
            </View>
          ) : null}
        </View>

        <View style={stili.scena}>
          <Bambus
            stopnja={stopnja}
            zaporedje={zaporedje}
            visina={300}
          />
        </View>

        <View style={stili.napredekOkvir}>
          <View style={stili.napredekVrstica}>
            <Text style={stili.napredekOdstotek}>{odstotekDanes} %</Text>
            <Text style={stili.napredekOznaka}>današnje rutine</Text>
          </View>
          <VrsticaNapredka odstotek={odstotekDanes} visina={8} />
        </View>
      </View>

      <View style={stili.dveKartici}>
        <View style={stili.malaKartica}>
          <View style={stili.malaIkonaZelena}>
            <IkonaBambus velikost={18} barva={barve.poudarekTekst} />
          </View>
          <Text style={stili.malaVrednost}>
            {stopnja} / {STEVILO_NALOG}
          </Text>
          <Text style={stili.malaOznaka}>Današnje naloge</Text>
        </View>

        <View style={stili.malaKartica}>
          <View style={stili.malaIkonaPoudarek}>
            <IkonaOgenj velikost={18} barva={barve.poudarekTekst} />
          </View>
          <Text style={stili.malaVrednost}>
            {zaporedje} {oblikaDni(zaporedje)}
          </Text>
          <Text style={stili.malaOznaka}>Zaporedje</Text>
        </View>
      </View>

      <View style={stili.sporociloKartica}>
        <View style={stili.sporociloGlava}>
          <IkonaIskra velikost={15} barva={barve.poudarekTekst} />
          <Text style={stili.sporociloNaslov}>{sporocilo.naslov}</Text>
        </View>
        <Text style={stili.sporociloOpis}>{sporocilo.opis}</Text>
      </View>

      <View style={stili.pojasniloKartica}>
        <Text style={stili.pojasniloNaslov}>Kako raste bambus?</Text>
        {POJASNILA.map((vrstica, indeks) => (
          <View key={vrstica} style={stili.vrstica}>
            <View style={stili.korakKrog}>
              <Text style={stili.korakStevilka}>{indeks + 1}</Text>
            </View>
            <Text style={stili.vrsticaBesedilo}>{vrstica}</Text>
          </View>
        ))}
      </View>
    </Zaslon>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    scenaKartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: 20,
      paddingTop: razmiki.lg,
      paddingBottom: 18,
      marginBottom: 14,
    },
    scenaGlava: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 10,
      paddingHorizontal: 18,
    },
    scenaBesedilo: {
      flexShrink: 1,
    },
    scenaNadnaslov: {
      color: barve.tekstTemen,
      fontSize: 10.5,
      fontWeight: '800',
      letterSpacing: 1.4,
      marginBottom: 4,
    },
    scenaStopnja: {
      color: barve.tekst,
      fontSize: 17,
      fontWeight: '800',
    },
    poudarjenaOznaka: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: barve.povrsina,
      borderRadius: zaobljenost.polna,
      paddingHorizontal: 10,
      paddingVertical: 5,
      marginTop: 2,
    },
    poudarjenaOznakaBesedilo: {
      color: barve.poudarekTekst,
      fontSize: 11,
      fontWeight: '800',
    },
    scena: {
      height: 300,
      marginTop: 4,
      alignItems: 'center',
      justifyContent: 'center',
    },
    napredekOkvir: {
      paddingHorizontal: 18,
      marginTop: 6,
    },
    napredekVrstica: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: 6,
      marginBottom: 8,
    },
    napredekOdstotek: {
      color: barve.poudarekTekst,
      fontSize: 16,
      fontWeight: '800',
    },
    napredekOznaka: {
      color: barve.tekstMehki,
      fontSize: 12,
    },
    dveKartici: {
      flexDirection: 'row',
      gap: 12,
      marginBottom: 14,
    },
    malaKartica: {
      flex: 1,
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: razmiki.lg,
    },
    malaIkonaZelena: {
      width: 34,
      height: 34,
      borderRadius: 10,
      backgroundColor: barve.povrsina,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10,
    },
    malaIkonaPoudarek: {
      width: 34,
      height: 34,
      borderRadius: 10,
      backgroundColor: barve.povrsina,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10,
    },
    malaVrednost: {
      color: barve.tekst,
      fontSize: 20,
      fontWeight: '800',
      letterSpacing: -0.3,
    },
    malaOznaka: {
      color: barve.tekstMehki,
      fontSize: 12,
      marginTop: 2,
    },
    sporociloKartica: {
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaMocna,
      borderRadius: zaobljenost.lg,
      padding: razmiki.lg,
      marginBottom: 14,
    },
    sporociloGlava: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 6,
    },
    sporociloNaslov: {
      flex: 1,
      color: barve.poudarekTekst,
      fontSize: 15,
      fontWeight: '800',
    },
    sporociloOpis: {
      color: barve.tekstMehki,
      fontSize: 13,
      lineHeight: 20,
    },
    pojasniloKartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: 18,
    },
    pojasniloNaslov: {
      color: barve.tekst,
      fontSize: 15.5,
      fontWeight: '800',
      marginBottom: 14,
    },
    vrstica: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
      marginBottom: 12,
    },
    korakKrog: {
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaMocna,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 1,
    },
    korakStevilka: {
      color: barve.poudarekTekst,
      fontSize: 11,
      fontWeight: '800',
    },
    vrsticaBesedilo: {
      flex: 1,
      color: barve.tekstMehki,
      fontSize: 12.5,
      lineHeight: 19,
    },
  });
}
