import { atom } from "recoil";

export const hoverAtom = atom<boolean>({
  key: "hoverAtom",
  default: false,
});
