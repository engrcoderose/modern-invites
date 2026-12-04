export const family = [
  { role: "Parents of the groom", names: ["Liberato Gulfan Manatad †", "Caridad Almedora Manatad"] },
  { role: "Parents of the bride", names: ["Daniel Redrendo Reas †", "Julia Eden Pensona Lopez †"] },
  { role: "To escort the groom", names: ["Ramon Almedora Manatad"] },
  { role: "To escort the bride", names: ["Eric Vincent Pensona Lopez", "Angie Abarca Lopez"] },
];

export const sponsors = [
  ["Stuart William Lewis", "Sandy Joy Reas Lewis"],
  ["Napoleon Capin", "Ramonita Lopez Capin"],
  ["Lino Nodalo Lopez", "Connie Lopez Villamor"],
  ["Stuart Roberts", "Marilyn Pajanostan Roberts"],
  ["Lyle Lopez Molina", "Leilani Cumpio Molina"],
  ["Ian Mora Cecilio", "Maria Birgita Jane Lopez Bramida"],
  ["Nilo Guston", "Gliceria Guston"],
];

export const weddingParty = [
  { role: "Best man", names: ["Steve Bryan"] },
  { role: "Matron of honor", names: ["Juvy Lyn Reas Bryan"] },
  { role: "Veil sponsors", names: ["Loreles Galleto Aresgado"] },
  { role: "Candle sponsors", names: ["Jeffrey Bulawit", "Phoebe Cates Viscayno Bulawit"] },
  { role: "Cord sponsors", names: ["John Mark Lopez Pasadas", "Jhoanna Marie Pasadas Taburnal"] },
  { role: "Bridesmaids", names: ["Maricris Garzelazo Day", "Ma. Anna Liza Joy Lopez Bramida", "Alaika Culaban Aguillon", "Leana Jean Reas Tisado", "Ma. Grace Amahan Survilla", "Lenneth Santos Lopez", "Maria Mae Lopez Bramida", "Caroline Joy Lopez Capin", "Chona Catunga Gaviola"] },
  { role: "Groomsmen", names: ["Dan Julius Lopez Reas", "Leo Fresnido Erne", "Neil Kristian Montaño Deliso", "Rodel Rodes Tisado", "Joven Manatad Survilla", "Leinard Kent Aquino Molina", "Kimley Egos Lagunzad", "Irwayne Boy Lopez Bramida", "Virgilio Reas Gaviola Jr", "Bryan Denez Lopez Aresgado"] },
  { role: "Junior bridesmaids", names: ["Crystal Alexa Reas", "Mia Stefanie Reas Bryan", "Yasmine Pelostratos Manatad", "Maria Jessica Manatad Survilla"] },
  { role: "Junior groomsmen", names: ["Chris Denielyno Reas", "Dave Survilla Alvero", "Monico Valero Survilla IV", "Kimm Reas Gaviola"] },
  { role: "Flower girls", names: ["Cataleya Valida Molina", "Athena Jeanelle Noble", "Nickaella Lagarto Gaviola", "Lylie Collin Malto", "Jiane Ezri Irlin Bramida Cecilio"] },
  { role: "Ring bearer", names: ["Zach Reas Manatad"] },
  { role: "Bible bearer", names: ["Elijandro Kimm Lagunzad"] },
  { role: "Coin bearer", names: ["Jhames Breille Bramida"] },
  { role: "Offertory", names: ["Lydia Santos Lopez", "Luchie Lopez Pasadas", "Arnel Reas Gaviola", "Christine Lopez Reas", "Lina Villamor Lopez", "Reynaldo Redrendo Reas", "Brenelyn Mediona Makiling", "Jerica Millen Albert Lopez Pasadas"] },
];

export const weddingPartyRows = [
  { roles: ["Best man", "Matron of honor"], layout: "pair" },
  { roles: ["Veil sponsors", "Candle sponsors"], layout: "pair" },
  { roles: ["Cord sponsors"], layout: "single" },
  { roles: ["Bridesmaids", "Groomsmen"], layout: "pair" },
  { roles: ["Junior bridesmaids", "Junior groomsmen"], layout: "pair" },
  { roles: ["Flower girls"], layout: "single", nameColumns: 2 },
  { roles: ["Ring bearer", "Bible bearer", "Coin bearer"], layout: "trio" },
  { roles: ["Offertory"], layout: "single", nameColumns: 2 },
] satisfies { roles: string[]; layout: "pair" | "single" | "trio"; nameColumns?: number }[];
