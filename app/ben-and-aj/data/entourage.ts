export const parents = [
  { role: "Parents of the groom", names: ["Rosemarie Clamares", "Rodel Sicat"] },
  { role: "Parents of the bride", names: ["Nelly Tria", "Sandy Beriso"] },
];

// Preserve the couple's supplied order and pairings; the final sponsor stands alone.
export const sponsors = [
  ["Mr. Prudante Telan", "Mrs. Edna Ong"],
  ["Mr. Robert Ong", "Mrs. Dolor Salonga"],
  ["Mrs. Loida Asayo", "Mr. Benny Asayo"],
  ["Mr. Noel Tria", "Mrs. Sol Tria"],
  ["Mrs. Ma. Teresita De Leon", "Mr. Rodrigo Clamares"],
  ["Engr. Nelson Tumaliuan", "Mrs. Erlinda Tumaliuan"],
  ["Mrs. Aldie Carag Ong", "Mr. Ernesto Ong"],
  ["Judge Agripino Bravo", "Mrs. Nenita Bravo"],
  ["Mr. Mario Canillas", "Mrs. Rebecca Canillas"],
  ["Mr. Elmer Adajar", "Mrs. Norma Adajar"],
  ["Mrs. Analyn Cheng", "Mr. Constantinopol Cheng"],
  ["Mrs. Marietta Serano"],
];

type EntourageGroup = { role: string; names: string[] } | { role: string; pairs: string[][] };

const offertory = [
  ["Lorelai Asayo Chuan", "Bern Asayo Rante"],
  ["Michael Tria", "Kent Tria"],
];

export const weddingParty: EntourageGroup[] = [
  { role: "Best man", names: ["Jerico Canillas"] },
  { role: "Maid of honor", names: ["Janine David"] },
  { role: "Groomsmen", names: ["Carlo Anog", "Xandre Cheng", "Mark Arimbuyutan", "Adam Joshua Formanek", "Marvin Ortiguero", "Paul Bajet", "Jaymark Aragon", "Junno Canillas", "Sergio De Leon", "Taffy David", "Ryan Paulino", "John Leonardo Dimain"] },
  { role: "Bridesmaids", names: ["Rosette Clamares", "Roshualynne Cheng", "Rossenie Clamares", "Rochel Clamares", "Joie Allana Mari Ortiguero", "Carmela Munda", "Mary Grace Canillas", "Rodelyn Paulino", "Andy Chuan", "Jurese Tria", "Gretchen Telan", "Kim Geociv Tumaliuan"] },
  { role: "Candle", names: ["Cynthia Paulino", "Ramon Paulino"] },
  { role: "Cord", names: ["Michelle Asayo", "Benedict Asayo"] },
  { role: "Veil", names: ["May Rina Paulino", "Raymond Paulino"] },
  { role: "Little bride", names: ["Georgia Tria"] },
  { role: "Ring bearer", names: ["Evo Shelby Clamares"] },
  { role: "Bible bearer", names: ["Aaron Lucas Rante"] },
  { role: "Coin bearer", names: ["Oswald Matthew Calimag"] },
  { role: "Flower girls", names: ["Sovia Mikaela Tria", "Michaeila Eunice S. Tria", "Micqiel Zoey S. Tria", "Renza Roxan Cheng", "Alisha Summer C. David", "Ryaelynne Thereese C. Ong"] },
  { role: "Offertory", pairs: offertory },
  { role: "Here comes the groom", names: ["Carl Zyxorel Anog"] },
  { role: "Here comes the bride", names: ["Reign Zia Clamares"] },
];
