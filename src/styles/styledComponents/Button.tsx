import styled from "styled-components";

export const Button = styled.button`
  display: block;
  text-align: center;
  border: none;
  ${({ theme }) => theme.fonts.Font_Body_Text};

  cursor: pointer;

  /* &:hover {
    cursor: pointer;
    background-color: DodgerBlue; */
  /* } */
`;
