import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { DnevniPregled } from '../vrste';
import type { BarveTeme } from '../teme';
import { zaobljenost } from '../teme';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { kratekDan, stevilkaDneva } from '../podatki/datum';

type Props = {
  dnevi: DnevniPregled[];
};

// Stolpčni graf zadnjih 7 dni: višina stolpca = odstotek opravljenih nalog.
export function GrafTedna({ dnevi }: Props) {
  const { stili } = useTemaStile(ustvariStile);

  return (
    <View style={stili.okvir}>
      {dnevi.map((dan) => {
        // Vsaj 8 %, da je tudi ena opravljena naloga lepo vidna.
        const visina =
          dan.odstotek > 0 ? `${Math.max(8, dan.odstotek)}%` : '0%';

        return (
          <View key={dan.datum} style={stili.stolpec}>
            <Text
              style={[stili.odstotek, dan.jeDanes && stili.odstotekDanes]}
            >
              {dan.odstotek > 0 ? `${dan.odstotek}%` : '–'}
            </Text>
            <View
              style={[
                stili.steberOzadje,
                dan.jeDanes && stili.steberOzadjeDanes,
              ]}
            >
              <View
                style={[
                  stili.steberPolnilo,
                  { height: visina },
                  dan.jeDanes && stili.steberPolniloDanes,
                ]}
              />
            </View>
            <Text style={[stili.dan, dan.jeDanes && stili.danDanes]}>
              {kratekDan(dan.datum)}
            </Text>
            <Text style={[stili.datum, dan.jeDanes && stili.datumDanes]}>
              {stevilkaDneva(dan.datum)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
    okvir: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginTop: 20,
    },
    stolpec: {
      flex: 1,
      alignItems: 'center',
    },
    odstotek: {
      color: barve.tekstTemen,
      fontSize: 9.5,
      fontWeight: '600',
      marginBottom: 6,
    },
    odstotekDanes: {
      color: barve.poudarekTekst,
      fontWeight: '800',
    },
    steberOzadje: {
      width: 18,
      height: 92,
      borderRadius: zaobljenost.sm,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obrobaSibka,
      justifyContent: 'flex-end',
      overflow: 'hidden',
    },
    steberOzadjeDanes: {
      borderColor: barve.obrobaMocna,
    },
    steberPolnilo: {
      width: '100%',
      borderRadius: zaobljenost.sm,
      backgroundColor: barve.sekundarna,
    },
    steberPolniloDanes: {
      backgroundColor: barve.poudarek,
    },
    dan: {
      color: barve.tekstMehki,
      fontSize: 11,
      fontWeight: '600',
      marginTop: 7,
    },
    danDanes: {
      color: barve.poudarekTekst,
      fontWeight: '800',
    },
    datum: {
      color: barve.tekstTemen,
      fontSize: 9.5,
      marginTop: 1,
    },
    datumDanes: {
      color: barve.poudarekTekst,
    },
  });
}
