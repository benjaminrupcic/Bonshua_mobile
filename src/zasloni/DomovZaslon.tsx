import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { useTemaStile } from '../kontekst/TemaKontekst';
import { useZdravje } from '../kontekst/ZdravjeKontekst';
import { Zaslon } from '../components/Zaslon';
import { KarticaStatistike } from '../components/KarticaStatistike';
import { GrafTedna } from '../components/GrafTedna';
import { Logotip } from '../components/Logotip';
import {
  IkonaKoledar,
  IkonaKoraki,
  IkonaOgenj,
  IkonaPovezava,
  IkonaPrehrana,
  IkonaSeznam,
  IkonaSpanec,
  IkonaSrce,
  IkonaVadba,
  IkonaVoda,
} from '../components/Ikone';
import { dolgiDatum } from '../podatki/datum';
import {
  oblikaDni,
  pozdravGledeNaUro,
  zacetnica,
} from '../podatki/besedila';
import { STEVILO_NALOG } from '../podatki/naloge';
import {
  jeMetrikaVidna,
  oznakaVira,
} from '../storitve/zdravjeMost';
import type { BarveTeme } from '../teme';
import { razmiki, zaobljenost } from '../teme';

type Props = {
  onOdpriNaloge?: () => void;
  onOdpriProfil?: () => void;
};

type PrikazKartice = {
  kljuc: string;
  vrednost: string;
  enota?: string;
  oznaka: string;
  vir?: string;
  ikona: React.ReactNode;
};

// Domači zaslon kot statistični pregled. Karte za vire, ki niso povezani,
// nimajo dovoljenja ali nimajo podatkov, se sploh ne izrišejo.
export function DomovZaslon({ onOdpriNaloge, onOdpriProfil }: Props = {}) {
  const { barve, stili } = useTemaStile(ustvariStile);
  const { uporabnik, danes } = useBonshua();
  const { metrike } = useZdravje();

  // Zaslon se prikaže le prijavljenemu uporabniku, a TypeScriptu to povemo izrecno.
  if (!uporabnik) return null;

  const zdravstveneKartice: PrikazKartice[] = [];

  if (jeMetrikaVidna(metrike.koraki)) {
    zdravstveneKartice.push({
      kljuc: 'koraki',
      vrednost: formatirajStevilo(metrike.koraki.vrednost),
      enota: 'korakov',
      oznaka: 'Koraki danes',
      vir: oznakaVira(metrike.koraki.source),
      ikona: <IkonaKoraki velikost={18} barva={barve.poudarekTekst} />,
    });
  }

  if (jeMetrikaVidna(metrike.spanec)) {
    const spanec = razcleniSpanec(metrike.spanec.vrednost);
    zdravstveneKartice.push({
      kljuc: 'spanec',
      vrednost: spanec.vrednost,
      enota: spanec.enota,
      oznaka: 'Spanec ponoči',
      vir: oznakaVira(metrike.spanec.source),
      ikona: <IkonaSpanec velikost={18} barva={barve.poudarekTekst} />,
    });
  }

  if (jeMetrikaVidna(metrike.vadbe)) {
    zdravstveneKartice.push({
      kljuc: 'vadbe',
      vrednost: formatirajStevilo(metrike.vadbe.vrednost),
      enota: oblikaVadb(metrike.vadbe.vrednost),
      oznaka: 'Vadbe danes',
      vir: oznakaVira(metrike.vadbe.source),
      ikona: <IkonaVadba velikost={18} barva={barve.poudarekTekst} />,
    });
  }

  if (jeMetrikaVidna(metrike.voda)) {
    const voda = razcleniVodo(metrike.voda.vrednost);
    zdravstveneKartice.push({
      kljuc: 'voda',
      vrednost: voda.vrednost,
      enota: voda.enota,
      oznaka: 'Popita voda',
      vir: oznakaVira(metrike.voda.source),
      ikona: <IkonaVoda velikost={18} barva={barve.poudarekTekst} />,
    });
  }

  if (jeMetrikaVidna(metrike.srce)) {
    zdravstveneKartice.push({
      kljuc: 'srce',
      vrednost: formatirajStevilo(metrike.srce.vrednost),
      enota: 'bpm',
      oznaka: 'Povprečni utrip',
      vir: oznakaVira(metrike.srce.source),
      ikona: <IkonaSrce velikost={18} barva={barve.poudarekTekst} />,
    });
  }

  if (jeMetrikaVidna(metrike.prehrana)) {
    zdravstveneKartice.push({
      kljuc: 'prehrana',
      vrednost: formatirajStevilo(metrike.prehrana.vrednost),
      enota: 'kcal',
      oznaka: 'Prehrana danes',
      vir: oznakaVira(metrike.prehrana.source),
      ikona: <IkonaPrehrana velikost={18} barva={barve.poudarekTekst} />,
    });
  }

  const dogodki = jeMetrikaVidna(metrike.koledar)
    ? metrike.koledar.vrednost
    : null;
  const virKoledarja = metrike.koledar.source;
  const imaPovezanePodatke =
    zdravstveneKartice.length > 0 || dogodki !== null;

  const opravljeneNaloge = metrike.naloge.vrednost ?? 0;
  const zaporedje = metrike.zaporedje.vrednost ?? 0;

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
        <IkonaKoledar velikost={14} barva={barve.tekstTemen} />
        <Text style={stili.datum}>{dolgiDatum(danes)}</Text>
      </View>

      {/* Telesni podatki iz Health Connect (samo, če obstajajo) */}
      {zdravstveneKartice.length > 0 ? (
        <View style={stili.razdelek}>
          <View style={stili.razdelekGlava}>
            <Text style={stili.razdelekNaslov}>Telesni podatki</Text>
            {onOdpriProfil ? (
              <Pressable
                onPress={onOdpriProfil}
                accessibilityRole="button"
                accessibilityLabel="Odpri povezane aplikacije"
              >
                <Text style={stili.povezavaTekst}>Povezave</Text>
              </Pressable>
            ) : null}
          </View>

          {vDvojice(zdravstveneKartice).map((vrstica, indeks) => (
            <View key={`zdravje-${indeks}`} style={stili.vrsticaKartic}>
              {vrstica.map((kartica) => (
                <KarticaStatistike
                  key={kartica.kljuc}
                  ikona={kartica.ikona}
                  ozadjeIkone={barve.povrsina}
                  vrednost={kartica.vrednost}
                  enota={kartica.enota}
                  oznaka={kartica.oznaka}
                  vir={kartica.vir}
                />
              ))}
            </View>
          ))}
        </View>
      ) : null}

      {/* Današnji dogodki iz sistemskega koledarja */}
      {dogodki !== null ? (
        <View style={stili.koledarKartica}>
          <View style={stili.koledarGlava}>
            <View style={stili.koledarIkona}>
              <IkonaKoledar velikost={18} barva={barve.poudarekTekst} />
            </View>
            <View style={stili.koledarNaslovOkvir}>
              <Text style={stili.koledarNaslov}>Današnji dogodki</Text>
              <Text style={stili.koledarPodnaslov}>
                {dogodki.length} {oblikaDogodkov(dogodki.length)} ·{' '}
                {oznakaVira(virKoledarja)}
              </Text>
            </View>
          </View>

          {dogodki.slice(0, 4).map((dogodek) => (
            <View key={dogodek.id} style={stili.dogodekVrstica}>
              <Text style={stili.dogodekCas}>
                {dogodek.celDan
                  ? 'Ves dan'
                  : `${uraIzIso(dogodek.zacetek)}–${uraIzIso(dogodek.konec)}`}
              </Text>
              <View style={stili.dogodekBesedilo}>
                <Text style={stili.dogodekNaslov} numberOfLines={2}>
                  {dogodek.naslov}
                </Text>
                {dogodek.lokacija ? (
                  <Text style={stili.dogodekLokacija} numberOfLines={1}>
                    {dogodek.lokacija}
                  </Text>
                ) : null}
              </View>
            </View>
          ))}

          {dogodki.length > 4 ? (
            <Text style={stili.dogodkiSe}>
              Še {dogodki.length - 4}{' '}
              {oblikaDogodkov(dogodki.length - 4)}
            </Text>
          ) : null}
        </View>
      ) : null}

      {/* Lokalni podatki Bonshua */}
      <View style={stili.razdelek}>
        <View style={stili.razdelekGlava}>
          <Text style={stili.razdelekNaslov}>Tvoja rutina</Text>
          {onOdpriNaloge ? (
            <Pressable
              onPress={onOdpriNaloge}
              accessibilityRole="button"
              accessibilityLabel="Odpri vse naloge"
            >
              <Text style={stili.povezavaTekst}>Vse naloge</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={stili.vrsticaKartic}>
          <KarticaStatistike
            ikona={<IkonaSeznam velikost={18} barva={barve.poudarekTekst} />}
            ozadjeIkone={barve.povrsina}
            vrednost={`${opravljeneNaloge} / ${STEVILO_NALOG}`}
            oznaka="Današnje naloge"
            vir={oznakaVira(metrike.naloge.source)}
          />
          <KarticaStatistike
            ikona={<IkonaOgenj velikost={18} barva={barve.poudarekTekst} />}
            ozadjeIkone={barve.povrsina}
            vrednost={String(zaporedje)}
            enota={oblikaDni(zaporedje)}
            oznaka="Zaporedni dnevi"
            vir={oznakaVira(metrike.zaporedje.source)}
          />
        </View>

        {jeMetrikaVidna(metrike.sedemDni) ? (
          <View style={stili.grafKartica}>
            <Text style={stili.grafNaslov}>Zadnjih 7 dni</Text>
            <Text style={stili.grafPodnaslov}>
              Odstotek opravljenih nalog na posamezen dan.
            </Text>
            <GrafTedna dnevi={metrike.sedemDni.vrednost} />
          </View>
        ) : null}
      </View>

      {/* Namig, kadar ni povezanih virov ali podatkov zanje */}
      {!imaPovezanePodatke ? (
        <View style={stili.povezavaKartica}>
          <View style={stili.povezavaIkonaOkvir}>
            <IkonaPovezava velikost={18} barva={barve.poudarekTekst} />
          </View>
          <View style={stili.povezavaBesedilo}>
            <Text style={stili.povezavaNaslov}>Več statistik z povezavami</Text>
            <Text style={stili.povezavaOpis}>
              Poveži Health Connect in sistemski koledar v Profilu, da se tukaj
              prikažejo koraki, spanec, srce, vadbe, voda, prehrana in današnji
              dogodki.
            </Text>
            {onOdpriProfil ? (
              <Pressable
                onPress={onOdpriProfil}
                style={({ pressed }) => [
                  stili.majhenGumb,
                  pressed && stili.pritisnjeno,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Odpri Profil in poveži vire"
              >
                <Text style={stili.majhenGumbBesedilo}>Odpri povezave</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      ) : null}
    </Zaslon>
  );
}

function vDvojice<T>(seznam: T[]): T[][] {
  const vrstice: T[][] = [];
  for (let i = 0; i < seznam.length; i += 2) {
    vrstice.push(seznam.slice(i, i + 2));
  }
  return vrstice;
}

function formatirajStevilo(vrednost: number): string {
  return String(Math.round(vrednost)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function razcleniSpanec(minute: number): { vrednost: string; enota?: string } {
  const skupaj = Math.max(0, Math.round(minute));
  const ure = Math.floor(skupaj / 60);
  const ostanek = skupaj % 60;

  if (ure === 0) return { vrednost: String(ostanek), enota: 'min' };
  if (ostanek === 0) return { vrednost: String(ure), enota: 'h' };
  return { vrednost: `${ure} h`, enota: `${ostanek} min` };
}

function razcleniVodo(ml: number): { vrednost: string; enota: string } {
  if (ml >= 1000) {
    const litre = (ml / 1000)
      .toFixed(1)
      .replace('.', ',')
      .replace(',0', '');
    return { vrednost: litre, enota: 'l' };
  }
  return { vrednost: formatirajStevilo(ml), enota: 'ml' };
}

function oblikaVadb(stevilo: number): string {
  const n = Math.abs(Math.round(stevilo));
  const zadnjiDve = n % 100;
  if (zadnjiDve === 1) return 'vadba';
  if (zadnjiDve === 2) return 'vadbi';
  if (zadnjiDve === 3 || zadnjiDve === 4) return 'vadbe';
  return 'vadb';
}

function oblikaDogodkov(stevilo: number): string {
  const n = Math.abs(Math.round(stevilo));
  const zadnjiDve = n % 100;
  if (zadnjiDve === 1) return 'dogodek';
  if (zadnjiDve === 2) return 'dogodka';
  if (zadnjiDve === 3 || zadnjiDve === 4) return 'dogodki';
  return 'dogodkov';
}

function uraIzIso(zapis: string): string {
  const datum = new Date(zapis);
  if (Number.isNaN(datum.getTime())) return '--:--';
  return `${String(datum.getHours()).padStart(2, '0')}:${String(
    datum.getMinutes()
  ).padStart(2, '0')}`;
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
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
      color: barve.tekstMehki,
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
      backgroundColor: barve.povrsina,
      borderWidth: 1.5,
      borderColor: barve.obrobaMocna,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarBesedilo: {
      color: barve.poudarekTekst,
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
      color: barve.tekstMehki,
      fontSize: 12.5,
    },
    razdelek: {
      marginBottom: 4,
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
    povezavaTekst: {
      color: barve.poudarekTekst,
      fontSize: 12,
      fontWeight: '700',
    },
    vrsticaKartic: {
      flexDirection: 'row',
      gap: razmiki.md,
      marginBottom: razmiki.md,
    },
    koledarKartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: razmiki.lg,
      marginBottom: razmiki.lg,
    },
    koledarGlava: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: razmiki.md,
      marginBottom: 6,
    },
    koledarIkona: {
      width: 36,
      height: 36,
      borderRadius: 11,
      backgroundColor: barve.povrsina,
      alignItems: 'center',
      justifyContent: 'center',
    },
    koledarNaslovOkvir: {
      flex: 1,
    },
    koledarNaslov: {
      color: barve.tekst,
      fontSize: 15.5,
      fontWeight: '800',
    },
    koledarPodnaslov: {
      color: barve.tekstMehki,
      fontSize: 11.5,
      marginTop: 2,
    },
    dogodekVrstica: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: razmiki.md,
      paddingTop: 12,
      marginTop: 12,
      borderTopWidth: 1,
      borderTopColor: barve.obrobaSibka,
    },
    dogodekCas: {
      width: 76,
      color: barve.poudarekTekst,
      fontSize: 11.5,
      fontWeight: '800',
      lineHeight: 18,
    },
    dogodekBesedilo: {
      flex: 1,
    },
    dogodekNaslov: {
      color: barve.tekst,
      fontSize: 13.5,
      fontWeight: '700',
      lineHeight: 19,
    },
    dogodekLokacija: {
      color: barve.tekstMehki,
      fontSize: 11.5,
      marginTop: 2,
    },
    dogodkiSe: {
      color: barve.tekstMehki,
      fontSize: 11.5,
      fontWeight: '600',
      marginTop: 12,
    },
    grafKartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: 18,
      marginBottom: 14,
    },
    grafNaslov: {
      color: barve.tekst,
      fontSize: 15.5,
      fontWeight: '800',
    },
    grafPodnaslov: {
      color: barve.tekstMehki,
      fontSize: 12,
      lineHeight: 17,
      marginTop: 3,
    },
    povezavaKartica: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: razmiki.md,
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      padding: razmiki.lg,
      marginTop: 2,
      marginBottom: 14,
    },
    povezavaIkonaOkvir: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: barve.povrsina,
      alignItems: 'center',
      justifyContent: 'center',
    },
    povezavaBesedilo: {
      flex: 1,
    },
    povezavaNaslov: {
      color: barve.tekst,
      fontSize: 14.5,
      fontWeight: '800',
    },
    povezavaOpis: {
      color: barve.tekstMehki,
      fontSize: 12.5,
      lineHeight: 18,
      marginTop: 3,
    },
    majhenGumb: {
      alignSelf: 'flex-start',
      marginTop: 12,
      minHeight: 36,
      paddingHorizontal: 14,
      borderRadius: zaobljenost.md,
      backgroundColor: barve.primarna,
      alignItems: 'center',
      justifyContent: 'center',
    },
    majhenGumbBesedilo: {
      color: barve.tekstNaPrimarni,
      fontSize: 12.5,
      fontWeight: '800',
    },
    pritisnjeno: {
      opacity: 0.8,
    },
  });
}
