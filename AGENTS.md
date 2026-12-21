# AGENTS.md — Bonshua (Android / Expo)

## Pregled projekta
Bonshua je samostojna Android aplikacija za jutranjo rutino, zgrajena z **Expo**, **React Native** in **TypeScriptom**. Cilj je prenesti celotno funkcionalnost, logiko shranjevanja in estetiko spletne aplikacije `RPS_bonshua` v hitro, čisto in nativno mobilno izkušnjo.

- **Ime aplikacije:** Bonshua
- **Paket (Android):** `com.benjaminrupcic.bonshua`
- **Glavna mapa projekta:** `RPS_bonshua_android`
- **Ciljni izhod:** `.apk` prek `eas build -p android --profile preview`

## Sredstva in vizualna identiteta
- `assets/bonshua_icon.png` uporabi za ikono aplikacije (`icon`, `android.adaptiveIcon.foregroundImage`).
- `assets/bonshua_logo.png` uporabi za prikaz logotipa znotraj UI komponent; starih referenc na `RPS_bonshua_logo.png` ne ohranjaj.

## Expo, EAS in OTA pravila
- Ne zanašaj se na zastarele Expo ali React Native API-je iz spomina. Pred večjimi posegi v API-je preveri različico `expo` v `package.json` in ustrezno dokumentacijo (`https://docs.expo.dev/`).
- Če `ios/` in `android/` ne obstajata, ju ne ustvarjaj ali urejaj ročno. Nativne nastavitve urejaj v `app.json`, `eas.json` in prek config pluginov.
- Za nameščanje paketov vedno uporabi `npx expo install <paket>` (namesto `npm/yarn/pnpm/bun add`), da se ohranijo združljive različice.
- Pri paketih z nativno kodo upoštevaj, da Expo Go nima vseh vgrajenih modulov; spremembe se preverjajo in testirajo prek development/preview builda.
- Pri EAS gradnjah ohrani obstoječi `projectId` v `app.json` in ne spreminjaj `preview` profila v `eas.json` brez razloga (`buildType: "apk"`, `channel: "preview"`).
- Za OTA posodobitve ohrani `expo-updates` ter skladno `updates` / `runtimeVersion` konfiguracijo; nov APK je potreben ob spremembah nativnih modulov, dovoljenj, ikone ali imena.

## Git in omejitve agenta
- Ne spreminjaj `git remote` (`origin`) brez izrecne potrditve.
- Ne zaganjaj `eas build`, `eas update` ali `git push` samodejno; na koncu samo izpiši predlagane ukaze.
- Ob kasnejšem dodajanju iOS ali zdravstvenih integracij ne briši in ne prepisuj delujočega Android toka (uporabi ločitev po platformah).

## Ukazi in preverjanje
```bash
npx expo install <package>
npx expo start
npx tsc --noEmit            # obvezno pred zaključkom (0 napak)
npx expo-doctor             # diagnostika odvisnosti in konfiguracije
npx expo install --fix      # usklajevanje verzij paketov
