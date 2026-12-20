import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { Zaslon } from '../components/Zaslon';
import { NalogaKartica } from '../components/NalogaKartica';
import { VrsticaNapredka } from '../components/VrsticaNapredka';
import { NALOGE, STEVILO_NALOG, MISLI_DNEVA } from '../podatki/naloge';
import { dolgiDatum, danVLetu } from '../podatki/datum';
import {
  oblikaDni,
  oblikaNalog,
  pozdravGledeNaUro,
  zacetnica,
} from '../podatki/besedila';
import { IkonaBambus, IkonaIskra, IkonaKoledar, IkonaOgenj } from '../components/Ikone';
import { Logotip } from '../components/Logotip';
import { barve, razmiki, zaobljenost } from '../teme';

// Domači zaslon: pozdrav, dnevni napredek, misel dneva in 7 aktivnosti.
export function DomovZaslon() {
  const {
    uporabnik,
    danes,
    dnevniZapis,
    opravljenihDanes,
    odstotekDanes,
    zaporedje,
    preklopiNalogo,
  } = useBonshua();

  // Zaslon se prikaže le prijavljenemu uporabniku, a TypeScriptu to povemo izrecno.
  if (!uporabnik) return null;

  const misel =
    MISLI_DNEVA[Math.abs(danVLetu(danes)) % MISLI_DNEVA.length] ?? '';
  const ostane = STEVILO_NALOG - opravljenihDanes;
  const vseOpravljeno = ostane === 0;

  return (
    <Zaslon>
      <View style={stili.vrh}>
        <View style={stili.vrhBesedilo}>
          <View style={stili.znamka}>
            <Logotip velikost={24} />
          </View>
          <Text style={stili.pozdrav}>{pozdravGledeNaUro()},</Text>
          <Text style={stili.ime}>{uporabnik.ime}</Text>
        </View>
        <View style={stili.avatar}>
          <Text style={stili.avatarBesedilo}>
            {zacetnica(uporabnik.ime)}
          </Text>
        </View>
      </View>

      <View style={stili.datumVrstica}>
        <IkonaKoledar velikost={14} barva={barve.mutedTemna} />
        <Text style={stili.datum}>{dolgiDatum(danes)}</Text>
      </View>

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
            <View style={stili.zlataOznaka}>
              <IkonaOgenj
                velikost={12}
                barva={barve.zlata}
                debelina={2.2}
              />
              <Text style={stili.zlataOznakaBesedilo}>
                {zaporedje} {oblikaDni(zaporedje)} zapored
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      {/* Misel dneva */}
      <View style={stili.miselKartica}>
        <View style={stili.miselGlava}>
          <IkonaIskra velikost={13} barva={barve.zelena} />
          <Text style={stili.miselOznaka}>MISEL DNEVA</Text>
        </View>
        <Text style={stili.miselBesedilo}>„{misel}“</Text>
      </View>

      {/* Seznam aktivnosti */}
      <View style={stili.razdelekGlava}>
        <Text style={stili.razdelekNaslov}>Jutranje aktivnosti</Text>
        <View
          style={[stili.stevec, vseOpravljeno && stili.stevecPoln]}
        >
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
          <IkonaBambus velikost={18} barva={barve.zelena} />
          <Text style={stili.zakljucekBesedilo}>
            Odlično jutro! Vseh 7 nalog je opravljenih.
          </Text>
        </View>
      ) : null}
    </Zaslon>
  );
}

const stili = StyleSheet.create({
  vrh: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  vrhBesedilo: {
    flex: 1,
    paddingRight: razmiki.md,
  },
  znamka: {
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  pozdrav: {
    color: barve.muted,
    fontSize: 14,
    fontWeight: '600',
  },
  ime: {
    color: barve.tekst,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginTop: 1,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: barve.zelenaProsojnaMocna,
    borderWidth: 1.5,
    borderColor: barve.obrobaMocna,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBesedilo: {
    color: barve.zelena,
    fontSize: 19,
    fontWeight: '800',
  },
  datumVrstica: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 20,
  },
  datum: {
    color: barve.muted,
    fontSize: 12.5,
  },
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
    color: barve.muted,
    fontSize: 12.5,
    marginTop: 3,
  },
  odstotek: {
    color: barve.zelena,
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
    color: barve.muted,
    fontSize: 12.5,
    lineHeight: 17,
  },
  zlataOznaka: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: barve.zlataProsojna,
    borderRadius: zaobljenost.polna,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  zlataOznakaBesedilo: {
    color: barve.zlata,
    fontSize: 11,
    fontWeight: '800',
  },
  miselKartica: {
    backgroundColor: barve.kartica,
    borderWidth: 1,
    borderColor: barve.obroba,
    borderLeftWidth: 3,
    borderLeftColor: barve.zelena,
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
    color: barve.zelena,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  miselBesedilo: {
    color: barve.tekstMehak,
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
    backgroundColor: barve.zelenaProsojna,
    borderWidth: 1,
    borderColor: barve.obroba,
    borderRadius: zaobljenost.polna,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  stevecPoln: {
    backgroundColor: barve.zelena,
    borderColor: barve.zelena,
  },
  stevecBesedilo: {
    color: barve.muted,
    fontSize: 11.5,
    fontWeight: '700',
  },
  stevecBesediloPoln: {
    color: barve.zelenaTemna,
  },
  zakljucek: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: barve.zelenaProsojna,
    borderWidth: 1,
    borderColor: barve.obrobaMocna,
    borderRadius: zaobljenost.md,
    padding: razmiki.md,
    marginTop: 6,
  },
  zakljucekBesedilo: {
    flex: 1,
    color: barve.zelenaSvetla,
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 18,
  },
});
