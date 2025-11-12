import styled from "styled-components";
import ImgNft from "../../assets/images/img-nftPreview.png";
import {
  formatNumber,
  formatNumberWithCommas,
} from "../../utils/numberFormatter";
import { UnstakeRequestsType } from "../../types/UnstakeRequests";

interface MyBalanceProps {
  available: string;
  availableIcon: string;
  stakedLabel?: string;
  staked: string;
  stakedIcon: string;
  firstLabel?: string;
  firstValue?: string;
  secondLabel?: string;
  secondValue?: string;
  array1?: UnstakeRequestsType[];
  array2?: UnstakeRequestsType[];
  handleButton?: () => void;
}

const MyBalance = (props: MyBalanceProps) => {
  const {
    available,
    availableIcon,
    stakedLabel,
    staked,
    stakedIcon,
    // firstLabel,
    // firstValue,
    // secondLabel,
    // secondValue,
    array1,
    // array2,
    handleButton,
  } = props;

  return (
    <RootWrapper>
      <ContentWrapper>
        <TitleText>My Balance</TitleText>
        <AmountWrapper>
          <span>Available</span>
          <div>
            <img src={availableIcon} alt="Manta Logo" />
            <AmountValueText>
              {formatNumberWithCommas(formatNumber(available))}
            </AmountValueText>
          </div>
        </AmountWrapper>
        <AmountWrapper>
          <span>{stakedLabel ? stakedLabel : "Staked"}</span>
          <div>
            <img src={stakedIcon} alt="Manta Logo" />
            <AmountValueText>
              {formatNumberWithCommas(formatNumber(staked))}
            </AmountValueText>
          </div>
        </AmountWrapper>
        {array1 && (
          <AmountWrapperWithBG>
            <div>
              {array1.length > 0 && (
                <table style={{ fontSize: "14px", display: "inline-block" }}>
                  <thead>
                    <tr>
                      <th colSpan={2}>Unstaked</th>
                    </tr>
                    <tr>
                      <th>amount</th>
                      <th>timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {array1.map((item, idx) => (
                      <tr key={`unstakedEvent-${idx}`}>
                        <StyledTD>{item.amount}</StyledTD>
                        <StyledTD>{item.timestamp}</StyledTD>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {array1.length === 0 && (
                <div style={{ fontSize: "14px" }}>
                  Unstake data does not exist.
                </div>
              )}
            </div>
          </AmountWrapperWithBG>
        )}
        {/* <table style={{ fontSize: "14px", display: "inline-block" }}>
                <thead>
                  <tr>
                    <th colSpan={2}>Reward Paid</th>
                  </tr>
                  <tr>
                    <th>amount</th>
                    <th>timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {array2.map((item, idx) => (
                    <tr key={`rewardPaidEvent-${idx}`}>
                      <td>{item.amount}</td>
                      <td>{item.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
                {array2.length === 0 && (
                  <span style={{ fontSize: "13px" }}>
                    Claim data does not exist.
                  </span>
                )}
              </table> */}
        {handleButton && (
          <ClaimBtn
            onClick={handleButton}
            // $isActive={parseNumberFromString(claimable) > 0}
          >
            Claim
          </ClaimBtn>
        )}
      </ContentWrapper>
      <NftImage src={ImgNft} alt="NFT Image" />
    </RootWrapper>
  );
};

export default MyBalance;

const RootWrapper = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  border-radius: 2rem;
  background: var(
    --blue-gradient-white,
    linear-gradient(
      270deg,
      rgba(255, 255, 255, 0.24) 0%,
      rgba(255, 255, 255, 0.4) 100%
    )
  );

  margin-bottom: 1rem;
`;

const ContentWrapper = styled.div`
  padding-bottom: 2rem;
  z-index: 10;
`;

const TitleText = styled.div`
  padding: 3.5rem 3rem;
  padding-bottom: 7rem;
  color: rgba(255, 255, 255, 0.7);
  text-align: center;

  ${({ theme }) => theme.fonts.Font_Title_2};
  text-align: start;
`;

const AmountWrapper = styled.div`
  margin: 0.6rem 3.2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  color: #fff;

  span {
    ${({ theme }) => theme.fonts.Font_Sub_Title_5};
  }

  img {
    width: 2.4rem;
    height: 2.4rem;
  }
  div {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }
`;

const AmountWrapperWithBG = styled(AmountWrapper)`
  flex-direction: column;
  margin: 0.8rem 2rem 0rem 2rem;
  padding: 1.2rem;
  gap: 1rem;

  border-radius: 1.2rem;
  background: #b8c1cdba;
`;

// const AmountWrapperWithBGItem = styled.div`
//   width: 100%;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;

//   span {
//     ${({ theme }) => theme.fonts.Font_Heading_3};
//   }
// `;

const AmountValueText = styled.div`
  ${({ theme }) => theme.fonts.Font_Sub_Title_4};
`;

const NftImage = styled.img`
  height: 100%;
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  max-width: 37.8rem;
  border-radius: 0 2rem 0 0;
`;

const ClaimBtn = styled.div<{ $isActive?: boolean }>`
  padding: 1.8rem 0;
  margin: 1.6rem 2rem 0 2rem;

  border-radius: 12px;
  background: linear-gradient(270deg, #2172e5 0%, #315e9f 100%);
  color: #fff;
  ${({ theme }) => theme.fonts.Font_Heading_1};
  /* background: ${({ $isActive }) =>
    $isActive
      ? "linear-gradient(270deg, #2172e5 0%, #315e9f 100%)"
      : "#6F87AB"};

  color: ${({ $isActive }) => ($isActive ? "#fff" : "#B0B0B0")}; */
  text-align: center;

  cursor: pointer;
`;

const StyledTD = styled.td`
  padding: 2px 4px;
`;
