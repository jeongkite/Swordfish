import styled from "styled-components";

export const GradientButton = styled.button`
  width: 100%;
  height: calc(8.3rem * 0.8);
  border: none;
  text-align: center;

  ${({ theme }) => theme.fonts.Font_Sub_Title_2};
  color: #fff;
  border-radius: 0rem 0rem 2rem 2rem;
  background: linear-gradient(270deg, #2172e5 0%, #315e9f 100%);
  cursor: pointer;

  /* &:hover {
    background-color: #2f42ecb5;
  } */
`;
