// Skupni tipi, ki jih uporabljajo vsi deli aplikacije.

export type IdNaloge =
  | 'voda'
  | 'raztezanje'
  | 'dihanje'
  | 'zajtrk'
  | 'sprehod'
  | 'mrzli_tus'
  | 'branje';

export type VrstaIkoneNaloge = IdNaloge;

export type Naloga = {
  id: IdNaloge;
  naziv: string;
  opis: string;
  ikona: VrstaIkoneNaloge;
};

// Za en dan hranimo samo opravljene naloge (true). Manjkajoče polje pomeni "ni opravljeno".
export type DnevniZapis = Partial<Record<IdNaloge, boolean>>;

// Zgodovina enega uporabnika: datum v obliki YYYY-MM-DD -> dnevni zapis.
export type Zgodovina = Record<string, DnevniZapis>;

// Vsi uporabniki na napravi: kljuc (male crke imena) -> zgodovina.
export type Dnevniki = Record<string, Zgodovina>;

export type Uporabnik = {
  ime: string;
  casPrijave: string;
};

export type Zavihek =
  | 'domov'
  | 'naloge'
  | 'bambus'
  | 'vaje'
  | 'recepti'
  | 'statistika'
  | 'profil';

export type DnevniPregled = {
  datum: string;
  opravljenih: number;
  odstotek: number;
  jeDanes: boolean;
};

export type NalogaStatistika = {
  naloga: Naloga;
  stevilo: number;
  odstotek: number;
};
