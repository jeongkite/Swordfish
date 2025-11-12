import styled from "styled-components";
import Header from "../components/common/header/Header";
import ImgBG from "../assets/images/img-background.jpg";
import IcGitbook from "../assets/icons/LandingCommunity/ic-gitbook.png";
import IcMedium from "../assets/icons/LandingCommunity/ic-medium.svg";
import IcTelegram from "../assets/icons/LandingCommunity/ic-telegram.svg";
import IcTwitter from "../assets/icons/LandingCommunity/ic-twitter.svg";
import IcManta from "../assets/icons/LandingEcosystem/ic-manta.svg";
import IcLayer from "../assets/icons/LandingEcosystem/ic-layerbank.svg";
import IcShoe from "../assets/icons/LandingEcosystem/ic-shoebill.svg";

import LandingSlider from "../components/Landing/LandingSlider";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const communityIcons = [IcTelegram, IcTwitter, IcMedium, IcGitbook];
  const navigate = useNavigate();

  return (
    <RootWrapper>
      <Header />
      <InnerWrapper>
        <ContentWrapper>
          <TitleWrapper>
            <TitleText>{`Swordfish\nFinance`}</TitleText>
            <div>
              <MarketValue>
                <span>Total Market Value</span>
                <div>$000,000,000</div>
              </MarketValue>
              <ButtonsWrapper>
                <LaunchAppButton
                  onClick={() => {
                    navigate("/earning");
                  }}
                >
                  Launch App
                </LaunchAppButton>
                <Community>
                  {communityIcons.map((img, idx) => (
                    <div id={`Landing-communityIcon-${idx}`}>
                      <img src={img} key={`landingCommunityIcon-${idx}`} />
                    </div>
                  ))}
                </Community>
              </ButtonsWrapper>
            </div>
          </TitleWrapper>
          <LandingSlider />
        </ContentWrapper>
        <Footer>
          <EcoTitle>Ecosystem</EcoTitle>
          <EcoIconsWrapper>
            <img src={IcManta} />
            <img src={IcLayer} />
            <img src={IcShoe} />
          </EcoIconsWrapper>
          <MenuBox>
            <div>Terms and Conditions </div>
            <div>Documentation</div>
            <div>Media Kit (Logo package)</div>
            <div>Privacy Policy</div>
          </MenuBox>
        </Footer>
      </InnerWrapper>
    </RootWrapper>
  );
};

export default Landing;

const RootWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  background-size: cover;
  background-image: url(${ImgBG});
  background-position: center;
`;

const InnerWrapper = styled.div`
  width: 100%;
  @media screen and (min-height: 1080px) {
    height: calc(100vh - 6.6rem);
  }
  @media screen and (max-height: 1079px) {
    height: 108rem;
  }
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ContentWrapper = styled.div`
  width: 120rem;
  height: 60rem;
  display: flex;
  justify-content: space-between;
`;

const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const TitleText = styled.div`
  color: #fff;
  font-family: Montserrat;
  font-size: 12rem;
  font-style: normal;
  font-weight: 700;
  line-height: 12.8rem; /* 106.667% */
  white-space: pre-wrap;
`;

const MarketValue = styled.div`
  span {
    color: #b2ccff;
    text-align: center;
    font-family: Montserrat;
    font-size: 2.4rem;
    font-style: normal;
    font-weight: 600;
    line-height: 4.5rem; /* 187.5% */
    margin-bottom: 0.8rem;
  }
  div {
    color: var(--blue-light-blue-2, #dfecff);
    font-family: Pretendard;
    font-size: 8rem;
    font-style: normal;
    font-weight: 700;
    line-height: 8rem; /* 100% */
  }
`;

const ButtonsWrapper = styled.div`
  margin-top: 2.4rem;
  display: flex;
  align-items: center;
  gap: 4rem;
`;

const LaunchAppButton = styled.button`
  display: flex;
  padding: 1.8rem 4.8rem;
  justify-content: center;
  align-items: center;

  border-radius: 10rem;
  background: #fff;
  color: #2172e5;
  font-family: Pretendard;
  font-size: 2.4rem;
  font-style: normal;
  font-weight: 600;
  line-height: 2.2rem; /* 91.667% */
`;

const Community = styled.div`
  display: flex;
  gap: 5rem;

  div {
    width: 5rem;
    height: 5rem;
    display: flex;
    justify-content: center;
    align-items: center;

    border-radius: 10rem;
    background: rgba(255, 255, 255, 0.2);
    cursor: pointer;

    img {
      width: 4rem;
      height: 3rem;
    }
  }
`;

const EcoTitle = styled.div`
  color: var(--blue-light-blue-3, #cedeff);
  text-align: center;
  font-family: Montserrat;
  font-size: 1.7rem;
  font-style: normal;
  font-weight: 600;
  line-height: 3.2rem; /* 187.5% */
`;

const EcoIconsWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 6rem;

  img {
    width: 13.6271rem;
    height: 4.5424rem;
    opacity: 0.6;
  }
`;

const MenuBox = styled.div`
  width: 21.6rem;
  height: 12rem;
  position: absolute;
  bottom: 0rem;
  right: 14rem;

  display: flex;
  flex-direction: column;

  div {
    color: #dfecff;
    text-align: right;
    font-family: Pretendard;
    font-size: 12px;
    font-style: normal;
    font-weight: 700;
    line-height: 30px; /* 250% */
  }
`;

const Footer = styled.div`
  width: 100vw;
  position: relative;
  margin-top: 13rem;
`;
