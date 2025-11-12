import { css } from "styled-components";
const colors = {
  primary: "#1F53FF",
  blue1: "#1F53FF",
  blue2: "#1540CF",
  blue3: "#746FFF",
  skyBlue: "#45CEFA",
  navy: "#3E4064",
  navy2: "#3E496D",
  navy3: "#141420",
  navy4: "#252A39",
  navy5: "#191D27",
  navy7: "#22242B",
  navy8: "#191A1D",
  white: "#F1F1F1",
  white2: "#F6F8FF",
  mint: "#8efbe7;",
  black: "#0B0B0B",
  darkGray: "#252423",
  mediumDarkGray: "#6A6A6A",
  mediumGray: "#b0b0b0",
  mediumGray1: "#333333",
  mediumGray2: "#3A3A3A",
  mediumGray3: "#6A6A6A",
  mediumLightGray: "#B0B0B0",
  purple: "#5A42EE",
  purple1: "#ACB0FD",
  lightBlue: "#667CC5",
  lightBlue2: "#F6F8FF",
  lightBlue3: "#E7ECFF",
  lightPurple: "#E2E4FF",
  lightPurple1: "#D8DAFF",
  lightPurple2: "#ECEDFF",
  ActivePurple: "#5A42EE",
  red: "#FF2C27",
  realWhite: "#FFFFFF",
  lightRed: "#FFF5F5",
  forthcomingRed: "#FF6240",
  darkGray2: "#262626",
  lightGray: "#E1E3EA",
  pink: "FF007A",
  black2: "#020202",
};

const fonts = {
  Font_Special: css`
    font-family: "Montserrat";
    font-style: normal;
    font-weight: 700;
    font-size: 4rem;
    line-height: 6rem;
  `,
  Font_Title: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 800;
    font-size: 4rem;
    line-height: 4.8rem;
  `,
  Font_Title_2: css`
    font-family: "Pretendard";
    font-style: normal;
    font-size: 3.2rem;
    font-weight: 600;
  `,
  Font_Title_3: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 800;
    font-size: 2.2rem;
    line-height: 2.6rem;
  `,
  Font_Body_Text: css`
    font-family: Pretendard;
    font-size: 2rem;
    font-style: normal;
    font-weight: 500;
    line-height: 2.5rem;
    letter-spacing: -0.04rem;
  `,
  Font_Heading_1: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 700;
    font-size: 2rem;
    line-height: 2.4rem;
  `,
  Font_Heading_1_2: css`
    font-family: "Pretendard";
    font-size: 1.7rem;
    font-style: normal;
    font-weight: 500;
    line-height: 2rem; /* 117.647% */
  `,
  Font_Heading_2: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 400;
    font-size: 1.6rem;
    line-height: 1.9rem;
  `,
  Font_Heading_3: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 500;
    font-size: 1.6rem;
    line-height: 2.6rem;
  `,
  Font_Heading_3_4: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 600;
    font-size: 1.6rem;
    line-height: 2.6rem;
  `,
  Font_Heading_3_5: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 700;
    font-size: 1.6rem;
    line-height: 2.2rem;
  `,
  Font_Heading_3_6: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 500;
    font-size: 1.5rem;
    line-height: 2rem;
  `,
  Font_Heading_4: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 400;
    font-size: 1.4rem;
    line-height: 1.8rem;
  `,

  Font_Heading_Etc_4: css`
    font-family: Pretendard;
    font-size: 1.4rem;
    font-style: normal;
    font-weight: 500;
    line-height: 2.4rem;
  `,
  Font_Heading_4_1: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 600;
    font-size: 1.4rem;
    line-height: 2rem;
  `,

  Font_Heading_4_2: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 400;
    font-size: 1.4rem;
    line-height: 1.7rem;
  `,
  Font_Heading_4_5: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 700;
    font-size: 1.4rem;
    line-height: 1.7rem;
  `,
  Font_Heading_5: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 400;
    font-size: 1.1rem;
    line-height: 1.5rem;
  `,
  Font_Heading_5_1: css`
    font-family: Pretendard;
    font-size: 1.4rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.8rem;
  `,
  Font_Heading_5_2: css`
    font-family: Pretendard;
    font-size: 1.1rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.5rem;
    letter-spacing: -0.022rem;
  `,

  Font_Heading_5_3: css`
    font-family: "Pretendard";
    font-size: 1.3rem;
    font-style: normal;
    font-weight: 600;
    line-height: 2rem; /* 153.846% */
  `,

  Font_Heading_6_0: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 500;
    font-size: 1.2rem;
    line-height: 1.4rem;
  `,
  Font_Heading_6: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 700;
    font-size: 1.2rem;
    line-height: 1.4rem;
  `,
  Font_Heading_6_2: css`
    font-size: 1.2rem;
    font-family: Pretendard;
    font-style: normal;
    font-weight: 600;
    line-height: 1.6rem;
  `,
  Font_Heading_6_5: css`
    font-size: 1.2rem;
    font-family: Pretendard;
    font-style: normal;
    font-weight: 500;
    line-height: 1.8rem;
  `,
  Font_Heading_6_6: css`
    font-size: 1.2rem;
    font-family: Pretendard;
    font-style: normal;
    font-weight: 500;
    line-height: 2rem;
  `,
  Font_Heading_7: css`
    font-family: "Pretendard";
    font-style: normal;
    font-weight: 600;
    font-size: 0.9rem;
    line-height: 1.4rem;
  `,
  Font_Heading_8: css`
    font-family: Pretendard;
    font-size: 1.1rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.5rem;
    letter-spacing: -0.22px;
  `,
  Font_Heading_9: css`
    font-family: Pretendard;
    font-size: 1.1rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.5rem;
    letter-spacing: -0.22px;
  `,
  Font_Heading_10: css`
    font-family: Pretendard;
    font-size: 1rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.5rem;
    letter-spacing: -0.2px;
  `,
  Font_Heading_Montserrat: css`
    font-size: 1.5rem;
    font-family: Montserrat;
    font-weight: 600;
    line-height: 1.8rem;
    letter-spacing: 0.03rem;
  `,
  Font_Heading_Montserrat_1: css`
    text-align: center;
    font-size: 1.4rem;
    font-family: Montserrat;
    font-weight: 600;
    line-height: 1.4rem;
  `,
  Font_Heading_Montserrat_2: css`
    font-size: 1.1rem;
    font-family: Montserrat;
    font-weight: 600;
    letter-spacing: 0.022rem;
  `,
  Font_Sub_Title_1: css`
    font-family: Montserrat;
    font-size: 3rem;
    font-style: normal;
    font-weight: 700;
    line-height: 4.5rem;
  `,
  Font_Sub_Title_2: css`
    font-family: Pretendard;
    font-size: 2.2rem;
    font-style: normal;
    font-weight: 800;
    line-height: 2.6rem;
  `,
  Font_Sub_Title_3: css`
    font-family: Pretendard;
    font-size: 1.8rem;
    font-style: normal;
    font-weight: 700;
    line-height: 2.8rem;
  `,
  Font_Sub_Title_4: css`
    font-family: Pretendard;
    font-size: 2.4rem;
    font-style: normal;
    font-weight: 600;
    line-height: 3rem; /* 125% */
    letter-spacing: -0.12px;
  `,
  Font_Sub_Title_5: css`
    font-family: Pretendard;
    font-size: 1.8rem;
    font-style: normal;
    font-weight: 500;
    line-height: 2.5rem; /* 138.889% */
  `,
};
const theme = {
  colors,
  fonts,
};

export default theme;
