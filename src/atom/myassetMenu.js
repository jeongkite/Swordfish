import { atom } from "recoil";
// import { ATOM_MY_ASSET_MENU } from 'utils/constants/atom.constant';
// import { MY_ASSET_MENUS } from 'utils/constants/myasset_menus.constant';

export const defaultMenu = {
  menu: MY_ASSET_MENUS[0],
  filter: {
    isAll: true, //select all인가
    status: [],
    period: [],
    viewType: "grid",
  },
};

export const myAssetMenuAtom = atom({
  key: ATOM_MY_ASSET_MENU,
  default: defaultMenu,
});
