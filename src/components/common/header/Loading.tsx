import styled from "styled-components";
import { Player } from "@lottiefiles/react-lottie-player";
import LoadingJSON from "../../../assets/Swordfish_Loading.json";

const Loading = () => {
  return (
    <RootWrapper>
      <ModalWhiteBox>
        <TitleText>Transaction in Progress</TitleText>
        <Player
          autoplay
          loop
          src={LoadingJSON}
          style={{ width: "80px", height: "80px" }}
        ></Player>
      </ModalWhiteBox>
    </RootWrapper>
  );
};

export default Loading;

const RootWrapper = styled.div`
  position: fixed; // 포지션 픽스, 화면이 스크롤되더라도 고정되기 위함
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;

  width: 100vw;
  background-color: rgba(8, 17, 29, 0.5);

  z-index: 1000;
`;

const ModalWhiteBox = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);

  width: 34rem;
  height: 24rem;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;

  border-radius: 2rem;
  background-color: #fff;
  box-shadow: 0px 4px 24px 0px rgba(0, 0, 0, 0.12);
  text-align: center;
`;

const TitleText = styled.div`
  color: #3e4064;
  ${({ theme }) => theme.fonts.Font_Heading_1};
`;
