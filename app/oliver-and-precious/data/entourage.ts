import type { EntourageName } from "./wedding";
export const entourage = {
  groomParents: [
    { name: "Carlos A. Bartolome" },
    { name: "Judith E. Bartolome" },
  ] satisfies EntourageName[],
  brideParents: [
    { name: "Welver N. Tangunan" },
    { name: "Josiebel M. Tangunan" },
  ] satisfies EntourageName[],
  officiatingMinister: null as string | null,
};
