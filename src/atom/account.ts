import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const addressAtom = atom<string>({
  key: "address",
  default: "",
  effects_UNSTABLE: [persistAtom],
});
