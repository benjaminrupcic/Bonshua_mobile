import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { Zaslon } from '../components/Zaslon';
import { GlavaZaslona } from '../components/GlavaZaslona';
import { KarticaStatistike } from '../components/KarticaStatistike';
import { GrafTedna } from '../components/GrafTedna';
import { VrsticaNapredka } from '../components/VrsticaNapredka';
import {
  IkonaBambus,
  IkonaKoledar,
  IkonaNaloge,
  IkonaOgenj,
  IkonaStatistika,
} from '../components/Ikone';
import {
  povprecjeAktivnihDni,
  statistikaPoNalogah,
  steviloAktivnihDni,
  zadnjihSedemDni,
} from '../podatki/izracuni';
import { oblikaDni, oblikaNalog } from '../podatki/besedila';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';

// Zaslon Statistika: zaporedje, skupni dosežki, graf 7 dni in navade.
export function StatistikaZaslon() {
  const { barve, stili } = useTemaStile(ustvariStile);
  const {
    zgodovina,
    danes,
    zaporedje,
    zakljuceniDnevi,
    skupajNalog,
  } = useBonshua();

  const sedemDni = zadnjihSedemDni(zgodovina, danes);
  const poNalogah = statistikaPoNalogah(zgodovina);
  const aktivniDnevi = steviloAktivnihDni(zgodovina);
  const povprecje = povprecjeAktivnihDni(zgodovina);

  return (
    <Zaslon>
      <GlavaZaslona
        naslov="Statistika"
        podnaslov="Pregled svojega napredka skozi jutra."
      />

      <View style={stili.vrsticaKartic}>
        <KarticaStatistike
          ikona={<IkonaOgenj velikost={18} barva={barve.poudarekTekst} />}
          ozadjeIkone={barve.povrsina}
          vrednost={String(zaporedje)}
          enota={oblikaDni(zaporedje)}
          oznaka="Zaporedni dnevi"
        />
        <KarticaStatistike
          ikona={<IkonaBambus velikost={18} barva={barve.poudarekTekst} />}
          ozadjeIkone={barve.povrsina}
          vrednost={String(zakljuceniDnevi)}
          enota={oblikaDni(zakljuceniDnevi)}
          oznaka="Zaključeni dnevi (7/7)"
        />
      </View>

      <View style={stili.vrsticaKartic}>
        <KarticaStatistike
          ikona={
            <IkonaStatistika velikost={18} barva={barve.poudarekTekst} />
          }
          ozadjeIkone={barve.povrsina}
          vrednost={String(skupajNalog)}
          enota={oblikaNalog(skupajNalog)}
          oznaka="Skupaj opravljene naloge"
        />
        <KarticaStatistike
          ikona={<IkonaKoledar velikost={18} barva={barve.poudarekTekst} />}
          ozadjeIkone={barve.povrsina}
          vrednost={String(aktivniDnevi)}
          enota={oblikaDni(aktivniDnevi)}
          oznaka="Aktivni dnevi"
        />
      </View>

      {/* Graf zadnjih 7 dni */}
      <View style={stili.kartica}>
        <Text style={stili.karticaNaslov}>Zadnjih 7 dni</Text>
        <Text style={stili.karticaPodnaslov}>
          Odstotek opravljenih nalog na posamezen dan. Današnji dan je
          poudarjen z barvo aktivne teme.
        </Text>
        <GrafTedna dnevi={sedemDni} />
      </View>

      {/* Povprečje aktivnega dneva */}
      <View style={stili.kartica}>
        <View style={stili.povprecjeGlava}>
          <View style={stili.povprecjeBesedilo}>
            <Text style={stili.karticaNaslov}>Povprečje dneva</Text>
            <Text style={stili.karticaPodnaslov}>
              Koliko nalog v povprečju opraviš na aktivni dan.
            </Text>
          </View>
          <Text style={stili.povprecjeOdstotek}>{povprecje} %</Text>
        </View>
        <VrsticaNapredka odstotek={povprecje} visina={8} />
      </View>

      {/* Napredek po posameznih navadah */}
      <View style={stili.kartica}>
        <Text style={stili.karticaNaslov}>Po posameznih navadah</Text>
        <Text style={stili.karticaPodnaslov}>
          Delež aktivnih dni, ko si posamezno jutranjo aktivnost opravil.
        </Text>

        {aktivniDnevi === 0 ? (
          <View style={stili.praznoOkno}>
            <Text style={stili.praznoBesedilo}>
              Ko opraviš prvo nalogo, se bo tukaj prikazal tvoj napredek po
              navadah.
            </Text>
          </View>
        ) : (
          poNalogah.map((zapis) => (
            <View key={zapis.naloga.id} style={stili.nalogaVrstica}>
              <View style={stili.nalogaGlava}>
                <View style={stili.nalogaIkona}>
                  <IkonaNaloge
                    vrsta={zapis.naloga.ikona}
                    velikost={16}
                    barva={barve.poudarekTekst}
                  />
                </View>
                <Text style={stili.nalogaIme} numberOfLines={1}>
                  {zapis.naloga.naziv}
                </Text>
                <Text style={stili.nalogaStevilo}>{zapis.stevilo}×</Text>
              </View>
              <View style={stili.nalogaNapredek}>
                <View style={stili.nalogaVrsticaOkvir}>
                  <VrsticaNapredka odstotek={zapis.odstotek} visina={6} />
                </View>
                <Text style={stili.nalogaOdstotek}>{zapis.odstotek} %</Text>
              </View>
            </View>
          ))
        )}
      </View>
    </Zaslon>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    vrsticaKartic: {
      flexDirection: 'row',
      gap: razmiki.md,
      marginBottom: razmiki.md,
    },
    kartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: 18,
      marginBottom: 14,
    },
    karticaNaslov: {
      color: barve.tekst,
      fontSize: 16,
      fontWeight: '800',
    },
    karticaPodnaslov: {
      color: barve.tekstMehki,
      fontSize: 12.5,
      lineHeight: 18,
      marginTop: 4,
    },
    povprecjeGlava: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: razmiki.md,
      marginBottom: razmiki.md,
    },
    povprecjeBesedilo: {
      flex: 1,
    },
    povprecjeOdstotek: {
      color: barve.poudarekTekst,
      fontSize: 24,
      fontWeight: '800',
      letterSpacing: -0.4,
    },
    praznoOkno: {
      marginTop: 16,
      padding: 14,
      borderRadius: zaobljenost.md,
      backgroundColor: barve.vnos,
      borderWidth: 1,
      borderColor: barve.obrobaSibka,
    },
    praznoBesedilo: {
      color: barve.tekstMehki,
      fontSize: 12.5,
      lineHeight: 19,
    },
    nalogaVrstica: {
      marginTop: 16,
    },
    nalogaGlava: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    nalogaIkona: {
      width: 30,
      height: 30,
      borderRadius: 9,
      backgroundColor: barve.povrsina,
      alignItems: 'center',
      justifyContent: 'center',
    },
    nalogaIme: {
      flex: 1,
      color: barve.tekst,
      fontSize: 13,
      fontWeight: '600',
    },
    nalogaStevilo: {
      color: barve.tekstMehki,
      fontSize: 11.5,
      fontWeight: '700',
    },
    nalogaNapredek: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginTop: 8,
      paddingLeft: 38,
    },
    nalogaVrsticaOkvir: {
      flex: 1,
    },
    nalogaOdstotek: {
      width: 42,
      textAlign: 'right',
      color: barve.tekstTemen,
      fontSize: 11,
      fontWeight: '700',
    },
  });
}
