import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { Zaslon } from '../components/Zaslon';
import { GlavaZaslona } from '../components/GlavaZaslona';
import { PozivKPrijavi } from '../components/PozivKPrijavi';
import {
  IkonaDihanje,
  IkonaRaztezanje,
} from '../components/Ikone';
import {
  DIHALNE_TEHNIKE,
  RAZTEZNE_VAJE,
  type Vaja,
} from '../podatki/vaje';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';

type VrsticaVajeProps = {
  vaja: Vaja;
  zaporedna: number;
  zadnja: boolean;
};

// Ena raztezna vaja oziroma dihalna tehnika z zaporedno številko in trajanjem.
function VrsticaVaje({ vaja, zaporedna, zadnja }: VrsticaVajeProps) {
  const { stili } = useTemaStile(ustvariStile);

  return (
    <View style={[stili.vaja, !zadnja && stili.vajaLocilo]}>
      <View style={stili.stevilkaKrog}>
        <Text style={stili.stevilkaBesedilo}>{zaporedna}</Text>
      </View>
      <View style={stili.vajaBesedilo}>
        <View style={stili.vajaGlava}>
          <Text style={stili.vajaNaslov}>{vaja.naziv}</Text>
          <View style={stili.trajanjeOznaka}>
            <Text style={stili.trajanjeBesedilo}>{vaja.trajanje}</Text>
          </View>
        </View>
        <Text style={stili.vajaOpis}>{vaja.opis}</Text>
      </View>
    </View>
  );
}

type PanelProps = {
  naslov: string;
  oznaka: string;
  ikona: React.ReactNode;
  vaje: Vaja[];
};

// Zaobljena kartica s seznamom vaj in oznako trajanja.
function PanelVaj({ naslov, oznaka, ikona, vaje }: PanelProps) {
  const { stili } = useTemaStile(ustvariStile);

  return (
    <View style={stili.panel}>
      <View style={stili.panelGlava}>
        <View style={stili.panelIkona}>{ikona}</View>
        <View style={stili.panelNaslovOkvir}>
          <Text style={stili.panelNaslov}>{naslov}</Text>
          <Text style={stili.panelOznaka}>{oznaka}</Text>
        </View>
      </View>

      <View style={stili.seznam}>
        {vaje.map((vaja, indeks) => (
          <VrsticaVaje
            key={vaja.id}
            vaja={vaja}
            zaporedna={indeks + 1}
            zadnja={indeks === vaje.length - 1}
          />
        ))}
      </View>
    </View>
  );
}

// Zaslon Vaje: 7 razteznih vaj in 4 dihalne tehnike (samo za prijavljene).
export function VajeZaslon() {
  const { barve, stili } = useTemaStile(ustvariStile);
  const { uporabnik } = useBonshua();

  if (!uporabnik) {
    return (
      <Zaslon>
        <GlavaZaslona
          naslov="Vaje"
          podnaslov="Jutranje raztezanje in dihalne vaje."
        />
        <PozivKPrijavi
          naslov="Vaje so na voljo po prijavi"
          opis="Raztezne vaje in dihalne tehnike so namenjene prijavljenim uporabnikom, da lahko svoj napredek spremljaš osebno."
        />
      </Zaslon>
    );
  }

  return (
    <Zaslon>
      <GlavaZaslona
        naslov="Vaje"
        podnaslov="Prebudi telo z nežnimi razteznimi vajami in umiri um s tehniko dihanja."
      />

      <PanelVaj
        naslov="7 jutranjih razteznih vaj"
        oznaka="Trajanje: ~10 min"
        ikona={<IkonaRaztezanje velikost={20} barva={barve.poudarekTekst} />}
        vaje={RAZTEZNE_VAJE}
      />

      <PanelVaj
        naslov="4 dihalne tehnike"
        oznaka="Fokus in energija"
        ikona={<IkonaDihanje velikost={20} barva={barve.poudarekTekst} />}
        vaje={DIHALNE_TEHNIKE}
      />
    </Zaslon>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    panel: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: 18,
      marginBottom: 16,
    },
    panelGlava: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: razmiki.md,
      marginBottom: 14,
    },
    panelIkona: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaSibka,
      alignItems: 'center',
      justifyContent: 'center',
    },
    panelNaslovOkvir: {
      flex: 1,
    },
    panelNaslov: {
      color: barve.tekst,
      fontSize: 17,
      fontWeight: '800',
      letterSpacing: -0.2,
    },
    panelOznaka: {
      color: barve.poudarekTekst,
      fontSize: 11.5,
      fontWeight: '700',
      marginTop: 2,
    },
    seznam: {
      borderTopWidth: 1,
      borderTopColor: barve.obrobaSibka,
    },
    vaja: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: razmiki.md,
      paddingTop: 14,
    },
    vajaLocilo: {
      paddingBottom: 14,
      borderBottomWidth: 1,
      borderBottomColor: barve.obrobaSibka,
    },
    stevilkaKrog: {
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaMocna,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 1,
    },
    stevilkaBesedilo: {
      color: barve.poudarekTekst,
      fontSize: 12,
      fontWeight: '800',
    },
    vajaBesedilo: {
      flex: 1,
    },
    vajaGlava: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
    },
    vajaNaslov: {
      flex: 1,
      color: barve.tekst,
      fontSize: 14.5,
      fontWeight: '700',
      lineHeight: 20,
    },
    trajanjeOznaka: {
      backgroundColor: barve.povrsina,
      borderRadius: zaobljenost.polna,
      paddingHorizontal: 8,
      paddingVertical: 3,
      marginTop: 1,
    },
    trajanjeBesedilo: {
      color: barve.poudarekTekst,
      fontSize: 10.5,
      fontWeight: '700',
    },
    vajaOpis: {
      color: barve.tekstMehki,
      fontSize: 12.5,
      lineHeight: 19,
      marginTop: 4,
    },
  });
}
