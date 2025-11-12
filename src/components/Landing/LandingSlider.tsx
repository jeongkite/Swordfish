import styled from "styled-components";
import ImgSlider1 from "../../assets/images/landingSlider/img-slider1.png";
import ImgSlider2 from "../../assets/images/landingSlider/img-slider2.png";
import ImgSlider3 from "../../assets/images/landingSlider/img-slider3.png";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface SliderContentType {
  img: string;
  titleText: string;
  subText: string;
}

const LandingSlider = () => {
  const sliderContents: SliderContentType[] = [
    {
      img: ImgSlider1,
      titleText: `Stake & Earn\nNetwork Yield`,
      subText: `Stake Manta tokens and Earn network\nyield by holding Yield Bearing Tokens.`,
    },
    {
      img: ImgSlider2,
      titleText: `Restake & Earn Yield\nwith Arbitrage Bot`,
      subText: `Restake LST and get your LRT($sfManta)\nYou can get More Yield by Arbitrage Bot`,
    },
    {
      img: ImgSlider3,
      titleText: `Bonus Incentives with\nYour Liquidity Tokens`,
      subText: `Earn Yield, earn points and\naccess bonus incentives with\nyour liquidity tokens.`,
    },
  ];
  const sliderSettings = {
    arrows: false,
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <SliderWrapper>
      <StyledSlider {...sliderSettings}>
        {sliderContents.map((item, idx) => (
          <SliderItem $imgSrc={item.img} key={`landingSlider-${idx}`}>
            <SliderTextWrapper>
              <SliderTitleText>{item.titleText}</SliderTitleText>
              <SliderSubText>{item.subText}</SliderSubText>
            </SliderTextWrapper>
          </SliderItem>
        ))}
      </StyledSlider>
    </SliderWrapper>
  );
};

export default LandingSlider;

const SliderWrapper = styled.div`
  width: 46.4rem;
  height: 60rem;
  border-radius: 2rem;
  box-shadow: 0px 0.4rem 2.4rem 0px rgba(0, 0, 0, 0.12);
`;

const StyledSlider = styled(Slider)`
  width: 46.4rem;
  .slick-slider {
    outline: none;
  }
  .slick-slide {
    outline: none;
  }
  .slick-list {
    outline: none;
  }

  .slick-dots li button:before {
    color: #d4d9e4;
    opacity: 100%;
    font-size: 1rem;
  }
  .slick-dots li.slick-active button:before {
    color: #f3f6fc;
  }

  .slick-prev::before,
  .slick-next::before {
    opacity: 0;
    display: none;
  }
  .slick-slide div {
    cursor: pointer;
  }
  .slick-dots {
    position: absolute;
    bottom: 2.5rem;
    li {
      margin: 0 2px;
    }
  }
`;

const SliderItem = styled.div<{ $imgSrc: string }>`
  width: 46.4rem !important;
  height: 60rem;

  outline: none;
  border-radius: 2rem;
  background-size: cover;
  ${({ $imgSrc }) => `background-image: url(${$imgSrc});`}
`;

const SliderTextWrapper = styled.div`
  width: 100%;
  margin-top: 7.2rem;
  padding: 0 4rem;

  div {
    color: #fff;
    font-family: Montserrat;
    white-space: pre-wrap;
  }
`;

const SliderTitleText = styled.div`
  font-size: 3.2rem;
  font-weight: 700;
  line-height: 3.2rem; /* 100% */

  margin-bottom: 1.2rem;
`;
const SliderSubText = styled.div`
  font-size: 1.8rem;
  font-weight: 500;
  line-height: 2.4rem; /* 133.333% */
`;
