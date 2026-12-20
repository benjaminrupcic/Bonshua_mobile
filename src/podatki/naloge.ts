import type { Naloga } from '../vrste';

// Sedem jutranjih aktivnosti po vzoru spletne aplikacije RPS_bonshua.
export const NALOGE: Naloga[] = [
  {
    id: 'voda',
    naziv: 'Spij kozarec vode',
    opis: 'Hidriraj telo takoj po bujenju.',
    ikona: 'voda',
  },
  {
    id: 'raztezanje',
    naziv: '10 minut razteznih vaj',
    opis: 'Prebudi mišice in sklepe.',
    ikona: 'raztezanje',
  },
  {
    id: 'dihanje',
    naziv: 'Dihalna vaja',
    opis: 'Nekaj globokih, mirnih vdihov.',
    ikona: 'dihanje',
  },
  {
    id: 'zajtrk',
    naziv: 'Priprava zdravega zajtrka',
    opis: 'Gorivo za energično jutro.',
    ikona: 'zajtrk',
  },
  {
    id: 'sprehod',
    naziv: 'Jutranji sprehod',
    opis: 'Svež zrak in nekaj korakov.',
    ikona: 'sprehod',
  },
  {
    id: 'mrzli_tus',
    naziv: 'Tuširanje z mrzlo vodo',
    opis: 'Kratek mrzel tuš za budnost.',
    ikona: 'mrzli_tus',
  },
  {
    id: 'branje',
    naziv: 'Branje knjige vsaj 3 strani',
    opis: 'Miren začetek z mislijo.',
    ikona: 'branje',
  },
];

export const STEVILO_NALOG = NALOGE.length;

// Motivacijske misli iz spletne aplikacije (domov.js in jutranje_aktivnosti.js).
export const MISLI_DNEVA: string[] = [
  'Vsako jutro prinaša nov začetek in novo priložnost, da napišemo lepšo zgodbo.',
  'Ko zjutraj odpreš oči, pomisli na to, kako dragoceno je biti živ, dihati, razmišljati, uživati in ljubiti.',
  'Današnji dan bo točno takšen, kakršnega si boš ustvaril sam. Nasmehni se mu.',
  'Ne potrebuješ videti celotnega stopnišča, le naredi prvi korak v novo jutro.',
  'Jutranja tišina je najboljši čas, da se povežeš s seboj in si zaželiš čudovit dan.',
  'Ena sama pozitivna misel zjutraj lahko spremeni celoten potek tvojega dneva.',
  'Zjutraj imaš dve možnosti. Lahko spiš naprej in sanjaš svoje sanje, ali pa vstaneš in jih uresničiš.',
  'Tudi če zunaj ni sonca, lahko s svojo prijaznostjo in dobro voljo sam posiješ v ta dan.',
  'Včeraj je zgodovina, jutri je skrivnost, današnje jutro pa je čudovito darilo.',
  'Vse, kar potrebuješ za uspešen in miren dan, že nosiš v sebi.',
  'Rasti hitro kakor bambus – potrpežljivo navzgor.',
  'Vsako jutro je nova priložnost za nov začetek.',
  'Majhni koraki vsak dan vodijo do velikih sprememb.',
  'Moč ni v tem, da ne padeš, ampak v tem, da vedno vstaneš.',
  'Discipliniran um ustvarja svobodno življenje.',
];
