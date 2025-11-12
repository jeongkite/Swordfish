import styled from "styled-components";

const MyStat = () => {
  return (
    <ContentWrapper>
      <TitleText>My stats</TitleText>
      <DividerIcon />
      <InfoWrapper>
        <div>Staked</div>
        <div>0000</div>
      </InfoWrapper>
      <InfoWrapper style={{ marginLeft: "3rem" }}>
        <div>reStaked</div>
        <div>0000</div>
      </InfoWrapper>
    </ContentWrapper>
  );
};

export default MyStat;

const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 3rem 3.3rem;
  border-radius: 3rem;
  background: #3e4064;
  color: #fff;
  margin-top: 3.6rem;
`;

const TitleText = styled.div`
  ${({ theme }) => theme.fonts.Font_Sub_Title_1};
  padding: 1rem;
`;

const InfoWrapper = styled.div`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;

  div {
    ${({ theme }) => theme.fonts.Font_Heading_1};
  }
`;

const DividerIcon = styled.div`
  width: 0.4rem;
  height: 1rem;
  margin: 0 2rem;
  border-radius: 1rem;
  background-color: #acb0fd;
`;
