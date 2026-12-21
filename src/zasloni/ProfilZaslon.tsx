import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useBonshua } from '../kontekst/BonshuaKontekst';
import { usePosodobitve } from '../kontekst/PosodobitveKontekst';
import { useTema, useTemaStile } from '../kontekst/TemaKontekst';
import { useZdravje } from '../kontekst/ZdravjeKontekst';
import { Zaslon } from '../components/Zaslon';
import { GlavaZaslona } from '../components/GlavaZaslona';
import {
  IkonaKljukica,
  IkonaKljucavnica,
  IkonaKoledar,
  IkonaOdjava,
  IkonaOgenj,
  IkonaPonastavi,
  IkonaSinhronizacija,
  IkonaSrce,
} from '../components/Ikone';
import { Logotip } from '../components/Logotip';
import { datumIzIso } from '../podatki/datum';
import { oblikaDni, zacetnica } from '../podatki/besedila';
import { STEVILO_NALOG } from '../podatki/naloge';
import type { StanjeVira } from '../storitve/zdravjeMost';
import type { BarveTeme } from '../teme';
import { SEZNAM_TEM, razmiki, zaobljenost } from '../teme';

// Zaslon Profil: podatki uporabnika, izbira teme, ponastavitev dneva in odjava.
export function ProfilZaslon() {
  const { idTeme, nastaviTemo } = useTema();
  const { barve, stili } = useTemaStile(ustvariStile);
  const {
    uporabnik,
    opravljenihDanes,
    zaporedje,
    ponastaviDan,
    odjava,
  } = useBonshua();
  const {
    nastavitve,
    statusi,
    sinhroniziraSe,
    nazadnjaSinhronizacija,
    nastaviVir,
    sinhronizirajZdaj,
  } = useZdravje();
  const {
    naVoljo: posodobitveNaVoljo,
    kanal: kanalPosodobitev,
    razlicicaIzvajanja,
    vgrajenaIzdaja,
    datumPosodobitve,
    preverjam: preverjamPosodobitve,
    prenasam: prenasamPosodobitev,
    znovaZaganjam,
    zadnjePreverjanje,
    sporocilo: sporociloPosodobitev,
    preveriZdaj,
  } = usePosodobitve();

  if (!uporabnik) return null;

  const clanOd = datumIzIso(uporabnik.casPrijave);
  const posodobitveZasedene =
    preverjamPosodobitve || prenasamPosodobitev || znovaZaganjam;
  const oznakaGumbaPosodobitev = prenasamPosodobitev
    ? 'Prenašam ...'
    : znovaZaganjam
      ? 'Znova zaganjam ...'
      : preverjamPosodobitve
        ? 'Preverjam ...'
        : 'Preveri';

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
              <IkonaOgenj velikost={16} barva={barve.poudarekTekst} />
              <Text style={stili.pregledVrednost}>{zaporedje}</Text>
            </View>
            <Text style={stili.pregledOznaka}>
              {oblikaDni(zaporedje)} zapored
            </Text>
          </View>
        </View>
      </View>

      <Text style={stili.razdelekNaslovTema}>Tema aplikacije</Text>
      <View style={stili.temeKartica}>
        {SEZNAM_TEM.map((moznost, indeks) => {
          const aktiven = moznost.id === idTeme;

          return (
            <React.Fragment key={moznost.id}>
              {indeks > 0 ? <View style={stili.loclino} /> : null}
              <Pressable
                onPress={() => nastaviTemo(moznost.id)}
                style={({ pressed }) => [
                  stili.temaMoznost,
                  aktiven && stili.temaMoznostAktivna,
                  pressed && stili.pritisnjeno,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected: aktiven }}
                accessibilityLabel={`Tema ${moznost.naziv}`}
                accessibilityHint={moznost.opis}
              >
                <View
                  style={[
                    stili.temaPredogled,
                    {
                      backgroundColor: moznost.barve.ozadje,
                      borderColor: moznost.barve.obroba,
                    },
                  ]}
                >
                  <View
                    style={[
                      stili.temaPredogledKartica,
                      {
                        backgroundColor: moznost.barve.kartica,
                        borderColor: moznost.barve.obroba,
                      },
                    ]}
                  >
                    <View
                      style={[
                        stili.temaPredogledPika,
                        { backgroundColor: moznost.barve.poudarek },
                      ]}
                    />
                    <View
                      style={[
                        stili.temaPredogledPika,
                        { backgroundColor: moznost.barve.sekundarna },
                      ]}
                    />
                  </View>
                </View>

                <View style={stili.temaBesedilo}>
                  <Text style={stili.temaNaziv}>{moznost.naziv}</Text>
                  <Text style={stili.temaOpis}>{moznost.opis}</Text>
                </View>

                {aktiven ? (
                  <View style={stili.temaAktivnaOznaka}>
                    <Text style={stili.temaAktivnaBesedilo}>Aktivna</Text>
                    <View style={stili.temaKljukica}>
                      <IkonaKljukica
                        velikost={13}
                        barva={barve.tekstNaPrimarni}
                        debelina={3}
                      />
                    </View>
                  </View>
                ) : (
                  <View style={stili.temaRadio} />
                )}
              </Pressable>
            </React.Fragment>
          );
        })}
      </View>

      <Text style={stili.razdelekNaslovTema}>Povezane aplikacije</Text>
      <View style={stili.povezaveKartica}>
        {statusi.map((status, indeks) => {
          const vklopljen =
            status.id === 'health_connect'
              ? nastavitve.healthConnect
              : nastavitve.koledar;
          const jePovezano = status.stanje === 'povezano';
          const jeNapaka =
            status.stanje === 'napaka' ||
            status.stanje === 'dovoljenje_zavrnjeno';

          return (
            <React.Fragment key={status.id}>
              {indeks > 0 ? <View style={stili.loclino} /> : null}
              <View style={stili.povezavaVrstica}>
                <View style={stili.povezavaIkona}>
                  {status.id === 'health_connect' ? (
                    <IkonaSrce velikost={20} barva={barve.poudarekTekst} />
                  ) : (
                    <IkonaKoledar
                      velikost={20}
                      barva={barve.poudarekTekst}
                    />
                  )}
                </View>
                <View style={stili.povezavaBesedilo}>
                  <View style={stili.povezavaNaslovVrstica}>
                    <Text style={stili.povezavaNaslov}>{status.naziv}</Text>
                    <View
                      style={[
                        stili.statusOznaka,
                        jePovezano && stili.statusOznakaPovezano,
                        jeNapaka && stili.statusOznakaNapaka,
                      ]}
                    >
                      <Text
                        style={[
                          stili.statusBesedilo,
                          jePovezano && stili.statusBesediloPovezano,
                          jeNapaka && stili.statusBesediloNapaka,
                        ]}
                      >
                        {oznakaStanja(status.stanje)}
                      </Text>
                    </View>
                  </View>
                  <Text style={stili.povezavaOpis}>{status.opis}</Text>
                  <Text style={stili.povezavaSporocilo}>
                    {status.sporocilo}
                  </Text>
                </View>
                <Switch
                  value={vklopljen}
                  onValueChange={(vrednost) =>
                    nastaviVir(status.id, vrednost)
                  }
                  trackColor={{ false: barve.obroba, true: barve.poudarek }}
                  thumbColor={barve.tekst}
                  ios_backgroundColor={barve.obroba}
                  accessibilityRole="switch"
                  accessibilityLabel={`Vklopi ali izklopi ${status.naziv}`}
                  accessibilityState={{ checked: vklopljen }}
                />
              </View>
            </React.Fragment>
          );
        })}

        <View style={stili.loclino} />
        <View style={stili.sinhronizacijaNoga}>
          <View style={stili.sinhronizacijaBesedilo}>
            <Text style={stili.sinhronizacijaStanje}>
              {sinhroniziraSe
                ? 'Sinhroniziram ...'
                : nazadnjaSinhronizacija
                  ? `Nazadnja sinhronizacija: ${casSinhronizacije(nazadnjaSinhronizacija)}`
                  : 'Še ni sinhronizirano'}
            </Text>
            <Text style={stili.sinhronizacijaOpomba}>
              Podatki se preberejo samo v branje iz povezanih virov. Če
              dovoljenje še ni podeljeno, te bo aplikacija zanj vprašala.
            </Text>
          </View>
          <Pressable
            onPress={() => {
              sinhronizirajZdaj().catch((napaka) => {
                console.warn(
                  'Bonshua: ročna sinhronizacija virov ni uspela.',
                  napaka
                );
                Alert.alert(
                  'Napaka',
                  'Sinhronizacija trenutno ni uspela. Poskusi znova.'
                );
              });
            }}
            disabled={sinhroniziraSe}
            style={({ pressed }) => [
              stili.sinhronizacijaGumb,
              pressed && stili.pritisnjeno,
              sinhroniziraSe && stili.gumbOnemogocen,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Sinhroniziraj zdaj"
            accessibilityState={{ disabled: sinhroniziraSe }}
          >
            {sinhroniziraSe ? (
              <ActivityIndicator
                size="small"
                color={barve.tekstNaPrimarni}
              />
            ) : (
              <IkonaSinhronizacija
                velikost={15}
                barva={barve.tekstNaPrimarni}
              />
            )}
            <Text style={stili.sinhronizacijaGumbBesedilo}>
              Sinhroniziraj
            </Text>
          </Pressable>
        </View>
      </View>

      <Text style={stili.razdelekNaslovTema}>Posodobitve</Text>
      <View style={stili.povezaveKartica}>
        {!posodobitveNaVoljo ? (
          <View style={stili.povezavaVrstica}>
            <View style={stili.povezavaIkona}>
              <IkonaSinhronizacija
                velikost={20}
                barva={barve.poudarekTekst}
              />
            </View>
            <View style={stili.povezavaBesedilo}>
              <Text style={stili.povezavaNaslov}>Samodejne posodobitve</Text>
              <Text style={stili.povezavaOpis}>
                Na voljo samo v nameščeni aplikaciji (release build). V
                razvojnem načinu se posodobitve ne preverjajo.
              </Text>
            </View>
          </View>
        ) : (
          <>
            <View style={stili.povezavaVrstica}>
              <View style={stili.povezavaIkona}>
                <IkonaSinhronizacija
                  velikost={20}
                  barva={barve.poudarekTekst}
                />
              </View>
              <View style={stili.povezavaBesedilo}>
                <View style={stili.povezavaNaslovVrstica}>
                  <Text style={stili.povezavaNaslov}>
                    Nameščena različica
                  </Text>
                  <View
                    style={[
                      stili.statusOznaka,
                      !vgrajenaIzdaja && stili.statusOznakaPovezano,
                    ]}
                  >
                    <Text
                      style={[
                        stili.statusBesedilo,
                        !vgrajenaIzdaja && stili.statusBesediloPovezano,
                      ]}
                    >
                      {vgrajenaIzdaja ? 'APK' : 'OTA'}
                    </Text>
                  </View>
                </View>
                <Text style={stili.povezavaOpis}>
                  {kanalPosodobitev
                    ? `Kanal ${kanalPosodobitev}`
                    : 'Kanal ni določen'}{' '}
                  ·{' '}
                  {razlicicaIzvajanja
                    ? `Runtime ${razlicicaIzvajanja}`
                    : 'Runtime ni določen'}
                </Text>
                <Text style={stili.povezavaSporocilo}>
                  {vgrajenaIzdaja
                    ? 'Vgrajena izdaja (APK)'
                    : 'Prenesena OTA posodobitev'}
                  {datumPosodobitve
                    ? ` · ${casPosodobitve(datumPosodobitve)}`
                    : ''}
                </Text>
              </View>
            </View>

            <View style={stili.loclino} />
            <View style={stili.sinhronizacijaNoga}>
              <View style={stili.sinhronizacijaBesedilo}>
                <Text style={stili.sinhronizacijaStanje}>
                  {sporociloPosodobitev}
                </Text>
                <Text style={stili.sinhronizacijaOpomba}>
                  {zadnjePreverjanje
                    ? `Zadnje preverjanje: ${casSinhronizacije(
                        zadnjePreverjanje.toISOString()
                      )}`
                    : 'Preverjanje se izvede samodejno ob zagonu in vrnitvi v aplikacijo.'}
                </Text>
              </View>
              <Pressable
                onPress={() => {
                  preveriZdaj().catch((napaka) => {
                    console.warn(
                      'Bonshua: ročno preverjanje posodobitev ni uspelo.',
                      napaka
                    );
                  });
                }}
                disabled={posodobitveZasedene}
                style={({ pressed }) => [
                  stili.sinhronizacijaGumb,
                  pressed && stili.pritisnjeno,
                  posodobitveZasedene && stili.gumbOnemogocen,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Preveri posodobitve"
                accessibilityState={{ disabled: posodobitveZasedene }}
              >
                {posodobitveZasedene ? (
                  <ActivityIndicator
                    size="small"
                    color={barve.tekstNaPrimarni}
                  />
                ) : (
                  <IkonaSinhronizacija
                    velikost={15}
                    barva={barve.tekstNaPrimarni}
                  />
                )}
                <Text style={stili.sinhronizacijaGumbBesedilo}>
                  {oznakaGumbaPosodobitev}
                </Text>
              </Pressable>
            </View>
          </>
        )}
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
            <IkonaPonastavi velikost={18} barva={barve.poudarekTekst} />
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
      <Text style={stili.verzija}>Bonshua 1.1.0</Text>
    </Zaslon>
  );
}

function oznakaStanja(stanje: StanjeVira): string {
  switch (stanje) {
    case 'povezano':
      return 'Povezano';
    case 'ni_povezano':
      return 'Ni povezano';
    case 'dovoljenje_zavrnjeno':
      return 'Brez dovoljenja';
    case 'izklopljeno':
      return 'Izklopljeno';
    case 'ni_na_voljo':
      return 'Ni na voljo';
    case 'napaka':
      return 'Napaka';
    default:
      return '';
  }
}

function casPosodobitve(datum: Date): string {
  if (Number.isNaN(datum.getTime())) return '';
  const dan = String(datum.getDate()).padStart(2, '0');
  const mesec = String(datum.getMonth() + 1).padStart(2, '0');
  const leto = datum.getFullYear();
  const ure = String(datum.getHours()).padStart(2, '0');
  const minute = String(datum.getMinutes()).padStart(2, '0');
  return `${dan}. ${mesec}. ${leto} ${ure}:${minute}`;
}

function casSinhronizacije(zapis: string): string {
  const datum = new Date(zapis);
  if (Number.isNaN(datum.getTime())) return 'neznan čas';
  const ure = String(datum.getHours()).padStart(2, '0');
  const minute = String(datum.getMinutes()).padStart(2, '0');
  return `${ure}:${minute}`;
}

function ustvariStile(barve: BarveTeme) {
  return StyleSheet.create({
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
      color: barve.poudarekTekst,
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
    razdelekNaslovTema: {
      color: barve.tekstTemen,
      fontSize: 12,
      fontWeight: '800',
      letterSpacing: 0.4,
      marginBottom: 8,
      marginLeft: 4,
    },
    temeKartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      overflow: 'hidden',
      marginBottom: 16,
    },
    temaMoznost: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: razmiki.md,
      paddingHorizontal: razmiki.lg,
      paddingVertical: 12,
    },
    temaMoznostAktivna: {
      backgroundColor: barve.povrsina,
    },
    temaPredogled: {
      width: 46,
      height: 46,
      borderRadius: 12,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    temaPredogledKartica: {
      width: 31,
      height: 25,
      borderRadius: 7,
      borderWidth: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 3,
    },
    temaPredogledPika: {
      width: 6,
      height: 6,
      borderRadius: 3,
    },
    temaBesedilo: {
      flex: 1,
    },
    temaNaziv: {
      color: barve.tekst,
      fontSize: 14.5,
      fontWeight: '700',
    },
    temaOpis: {
      color: barve.tekstMehki,
      fontSize: 11.5,
      marginTop: 2,
    },
    temaAktivnaOznaka: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    temaAktivnaBesedilo: {
      color: barve.tekst,
      fontSize: 10.5,
      fontWeight: '800',
    },
    temaKljukica: {
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: barve.primarna,
      alignItems: 'center',
      justifyContent: 'center',
    },
    temaRadio: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: barve.obrobaMocna,
    },
    povezaveKartica: {
      backgroundColor: barve.kartica,
      borderWidth: 1,
      borderColor: barve.obroba,
      borderRadius: zaobljenost.lg,
      overflow: 'hidden',
      marginBottom: 16,
    },
    povezavaVrstica: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: razmiki.md,
      padding: razmiki.lg,
    },
    povezavaIkona: {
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
    povezavaNaslovVrstica: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 6,
    },
    povezavaNaslov: {
      color: barve.tekst,
      fontSize: 14.5,
      fontWeight: '700',
    },
    statusOznaka: {
      borderRadius: zaobljenost.polna,
      paddingHorizontal: 8,
      paddingVertical: 3,
      backgroundColor: barve.povrsina,
      borderWidth: 1,
      borderColor: barve.obroba,
    },
    statusOznakaPovezano: {
      backgroundColor: barve.primarna,
      borderColor: barve.primarna,
    },
    statusOznakaNapaka: {
      backgroundColor: barve.kartica,
      borderColor: barve.opozorilo,
    },
    statusBesedilo: {
      color: barve.tekstMehki,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 0.3,
    },
    statusBesediloPovezano: {
      color: barve.tekstNaPrimarni,
    },
    statusBesediloNapaka: {
      color: barve.opozorilo,
    },
    povezavaOpis: {
      color: barve.tekstMehki,
      fontSize: 12,
      lineHeight: 17,
      marginTop: 4,
    },
    povezavaSporocilo: {
      color: barve.tekstTemen,
      fontSize: 11.5,
      lineHeight: 16,
      marginTop: 3,
    },
    sinhronizacijaNoga: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: razmiki.md,
      padding: razmiki.lg,
    },
    sinhronizacijaBesedilo: {
      flex: 1,
    },
    sinhronizacijaStanje: {
      color: barve.tekst,
      fontSize: 12.5,
      fontWeight: '700',
    },
    sinhronizacijaOpomba: {
      color: barve.tekstMehki,
      fontSize: 11,
      lineHeight: 15,
      marginTop: 2,
    },
    sinhronizacijaGumb: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      minHeight: 40,
      paddingHorizontal: 14,
      borderRadius: zaobljenost.md,
      backgroundColor: barve.primarna,
    },
    gumbOnemogocen: {
      opacity: 0.6,
    },
    sinhronizacijaGumbBesedilo: {
      color: barve.tekstNaPrimarni,
      fontSize: 12.5,
      fontWeight: '800',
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
}
