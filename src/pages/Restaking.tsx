import styled from "styled-components";
import { Background } from "../components/common/Background";
import { Footer } from "../components/common/Footer";
import Header from "../components/common/header/Header";
import { TitleText } from "../styles/styledComponents/TitleText";
import { INPUTTICKERS, Input } from "../components/common/Input";
import { useEffect, useState } from "react";
import { GradientButton } from "../styles/styledComponents/GradientButton";
import Toggle from "../components/restaking/Toggle";
import MyBalance from "../components/staking/MyBalance";
import { InfoItemType } from "../types/InfoItem";
import SubInfoDivider from "../components/common/SubInfoDivider";
import IcArrow from "../assets/icons/ic-downArrow.svg";
import ImgCMS from "../assets/images/img-sfCMS.png";
import {
  formatNumberWithCommas,
  parseNumberFromString,
} from "../utils/numberFormatter";
import IcMantaM from "../assets/icons/ic-mantaMono.svg";
import IcSword from "../assets/icons/ic-swordTicker.svg";
import {
  MY_TOKEN_ADDRESS,
  TOKEN_STAKE_ADDRESS,
} from "../utils/constants/atom.constant";
import tokenStakeArtifact from "../contracts/ABIs/TokenStake.json";
import myTokenArtifact from "../contracts/ABIs/MyToken.json";
import Web3 from "web3";
import BigNumber from "bignumber.js";
import { useRecoilValue } from "recoil";
import { addressAtom } from "../atom/account";
// import { StakeInfoType } from "../types/StakeInfo";
import Modal from "../components/common/header/Modal";
import IcSuccess from "../assets/icons/ic-Success.svg";
import toast, { Toaster } from "react-hot-toast";
import { SelectItem } from "../types/SelectItem";
import Loading from "../components/common/header/Loading";

const restakingSubInfo2: InfoItemType[] = [
  { title: "Total restaked", value: "000,000,000.000 sfManta" },
  { title: "wsfManta market cap", value: "$ 10,000,000" },
  { title: "Unstaking pending", value: "7 days" },
];

const Restaking = () => {
  const typeList: SelectItem[] = [
    { title: "Wrap" },
    { title: "Arbbot", subInfo: "42.5% APY" },
  ];
  const [type] = useState<number>(0);
  const [amount, setAmount] = useState("");
  const [receive, setReceive] = useState("");
  // const [restakeSelect, setRestakeSelect] = useState("");
  const [available, setAvailable] = useState("0.00");
  const [reward, setReward] = useState("0.00");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoadingVisible, setIsLoadingVisible] = useState(false);

  const walletAddress = useRecoilValue(addressAtom);
  const sfMantaToWsfMantaRate = 1;

  const restakingSubInfo1: InfoItemType[] = [
    { title: "You will receive", value: `${reward} wsfManta` },
    { title: "Exchange rate", value: "1 sfManta = 1 wsfManta" },
    {
      title: "Reward fee",
      value: "10 %",
      tooltip:
        "This fee applies to restaking yield only, and is NOT taken from your staked amount",
    },
  ];

  const arbbotSubInfo: InfoItemType[] = [
    { title: "You will receive", value: `${receive} sfManta` },
    { title: "Exchange rate", value: "1 sfManta = 1 wsfManta" },
    { title: "Unstaking pending", value: "7 days" },
  ];

  useEffect(() => {
    if (walletAddress !== "") {
      getBalance();
    } else {
      setAvailable("0.00");
      setReward("0.00");
    }
  }, [walletAddress]);

  useEffect(() => {
    if (amount !== "") inputHandler();
    else setReceive("");
  }, [amount]);

  // function maxHandler() {
  //   if (type === 0) {
  //     setAmount(formatNumberWithCommas(reward));
  //   } else {
  //     setAmount("0");
  //   }
  // }

  function toggleHandler(value: number) {
    if (value === 1) {
      toast("To be updated!");
    }
    // setType(value);
    // setAmount("");
    // setReceive("");
  }

  async function getBalance() {
    const web3 = new Web3(window.ethereum);
    const myTokenContract = new web3.eth.Contract(
      myTokenArtifact.abi,
      MY_TOKEN_ADDRESS
    );
    const stakeContract = new web3.eth.Contract(
      tokenStakeArtifact.abi,
      TOKEN_STAKE_ADDRESS
    );

    const tokenBalance: BigNumber.Value = await myTokenContract.methods
      .balanceOf(walletAddress)
      .call();
    const balanceInStandardUnit = new BigNumber(tokenBalance)
      .dividedBy(new BigNumber(10).pow(18))
      .toFixed();
    setAvailable(balanceInStandardUnit);

    const reward: BigNumber.Value = await stakeContract.methods
      .calculateReward(walletAddress)
      .call();
    const rewardInStandardUnit = new BigNumber(reward)
      .dividedBy(new BigNumber(10).pow(18))
      .toFixed();
    setReward(rewardInStandardUnit);

    // const stakeInfo: StakeInfoType = await stakeContract.methods
    //   .stakes(walletAddress)
    //   .call();
    // // const stakedInStandardUnit = new BigNumber(stakeInfo.amount)
    // //   .dividedBy(new BigNumber(10).pow(18))
    // //   .toFixed();
    // // setAvailable(stakedInStandardUnit);

    // const rewardInStandardUnit = new BigNumber(stakeInfo.accruedReward)
    //   .dividedBy(new BigNumber(10).pow(18))
    //   .toFixed();
    // setReward(rewardInStandardUnit);
  }

  function inputHandler() {
    let targetNumber: number = parseNumberFromString(amount);
    targetNumber *= sfMantaToWsfMantaRate;

    setReceive(formatNumberWithCommas(targetNumber));
  }

  async function restakingHandler() {
    if (type === 0) {
      console.log(`loading: ${isLoadingVisible}`);
      setIsLoadingVisible(true);
      if (walletAddress === "") {
        // 지갑 연결 필요
        toast.error("Please connect your wallet and try again!");
        return;
      }
      // else if (amount === "") {
      //   // input에 입력된 값이 없음
      //   toast.error(`Please enter the amount to ${"restaking"}!`);
      //   return;
      // }
      // else if (
      //   // 리스테이킹 가능한 금액보다 더 큰 값 입력
      //   parseNumberFromString(amount) > parseNumberFromString(staked)
      // ) {
      //   toast.error("You can't restake more rewards than you have ");
      //   return;
      // }
      try {
        const web3 = new Web3(window.ethereum);

        const stakingContract = new web3.eth.Contract(
          tokenStakeArtifact.abi,
          TOKEN_STAKE_ADDRESS
        );

        const result = await stakingContract.methods
          .restake()
          .send({ from: walletAddress })
          .then((receipt) => {
            console.log("Restake transaction receipt:", receipt);
            setIsModalVisible(true);
            setAmount("");
            setReceive("");
            getBalance();
          });
        console.dir(result);
      } catch (error) {
        toast.error(`Error occurred!`);
        console.dir(error);
      }
      setIsLoadingVisible(false);
    } else {
      // TODO: restaking 탭의 모든 기능 추후 지원 예정
      toast("To be continued!");
    }
  }

  return (
    <>
      <Toaster
        toastOptions={{
          style: {
            fontSize: "14px",
            background: "#252A39",
            color: "#fff",
          },
        }}
      />
      {isLoadingVisible && <Loading />}
      {isModalVisible && (
        <Modal
          title={"Successful"}
          desc={`Your ${
            type === 0 ? "restaking" : "arbbot"
          } transaction was successfully processed.`}
          icon={IcSuccess}
          buttonHandler={() => {
            setIsModalVisible(false);
          }}
        />
      )}
      <Background>
        <Header />
        <RootWrapper>
          <ContentWrapper>
            <TitleText>Restake</TitleText>
            <MyBalance
              available={available}
              availableIcon={IcMantaM}
              stakedLabel="Reward"
              staked={reward}
              stakedIcon={IcSword}
            />
            <AmountWrapper>
              <Toggle
                selectList={typeList}
                selection={type}
                setSelection={toggleHandler}
                style={{ marginBottom: "3rem" }}
              />
              <Input
                value={type === 0 ? reward : amount}
                setValue={setAmount}
                topLabelText={type === 0 ? "Wrap amount" : "Burn amount"}
                placeholder={"0.00"}
                // maxBtnOnClick={maxHandler}
                topLabelSubInfo={type === 0 ? "42.5% APR" : undefined}
                // selectList={
                //   type === 0 ? ["sfManta", "stone", "USDM"] : undefined
                // }
                // selectedValue={restakeSelect}
                // setSelectedValue={setRestakeSelect}
                ticker={type === 1 ? INPUTTICKERS.wsfManta : INPUTTICKERS.manta}
                readonly
              />
              <ArrowIcon>
                <img src={IcArrow} alt="Down Arrow Icon" />
              </ArrowIcon>
              <Input
                value={type === 0 ? reward : receive}
                setValue={setReceive}
                topLabelText="Receive"
                placeholder={"0.00"}
                ticker={
                  type === 0 ? INPUTTICKERS.wsfManta : INPUTTICKERS.sfManta
                }
                style={{ marginBottom: "3rem" }}
                tooltip={
                  type === 1
                    ? "you can switch Network Manta pacific or atlantic"
                    : undefined
                }
                readonly
              />
              {type === 0 ? (
                <>
                  <SubInfoDivider infos={restakingSubInfo1} />
                  <SubInfoDivider infos={restakingSubInfo2} />
                </>
              ) : (
                <>
                  <SubInfoDivider infos={arbbotSubInfo} />
                </>
              )}
            </AmountWrapper>
            <GradientButton onClick={restakingHandler}>
              {type === 0 ? "Wrapping" : "Unstaking"}
            </GradientButton>
            <GrayWrapper style={{ marginTop: "10rem" }}>
              <SubInfoTitleText>About wsfManta</SubInfoTitleText>
              <div>
                Swordfish Manta(wsfManta) is a manta restaking token (LRT) by
                swordfish protocol.
                <br />
                <br />
                The yield generated by wsfManta consists of three components:
                Yields from manta atlantic L1 staking, additional yields from
                arbitrage activities, and further yields obtained through $SWRD
                yield farming.
              </div>
            </GrayWrapper>
            <GrayWrapper style={{ marginTop: "1rem" }}>
              <SubInfoTitleText>Historical Returns</SubInfoTitleText>
              <SubInfoImg src={ImgCMS} />
            </GrayWrapper>
          </ContentWrapper>
        </RootWrapper>
        <Footer />
      </Background>
    </>
  );
};

export default Restaking;

const RootWrapper = styled.div`
  width: 100%;
  display: flex;

  align-items: center;
  flex-direction: column;
`;

const ContentWrapper = styled.div`
  max-width: 45rem;
`;

const AmountWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  border-radius: 2rem 2rem 0rem 0rem;
  background-color: #fff;
  padding: 3.6rem;
`;

const ArrowIcon = styled.div`
  width: fit-content;
  margin-top: 2rem;
  margin-bottom: 1rem;
  padding: 1rem;
  border-radius: 2rem;
  background-color: #3a62dc;
  filter: drop-shadow(0rem 0rem 2rem rgba(9, 9, 10, 0.1));
`;

const GrayWrapper = styled.div`
  width: 100%;
  padding: 3.5rem 3.4rem;
  border-radius: 2rem;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(6px);

  ${({ theme }) => theme.fonts.Font_Heading_4};
`;

const SubInfoTitleText = styled.div`
  ${({ theme }) => theme.fonts.Font_Body_Text};
  margin-bottom: 1.2rem;
`;

const SubInfoImg = styled.img`
  width: 100%;
  margin-bottom: 1.7rem;
`;
