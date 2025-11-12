import styled from "styled-components";
import ImgBG from "../../assets/images/img-background.jpg";

export const Background = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  min-width: 100vw;
  min-height: 100vh;
  background-size: cover;
  background-image: url(${ImgBG});
  background-position: top;
`;
