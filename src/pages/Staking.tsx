/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Background } from "../components/common/Background";
import { Footer } from "../components/common/Footer";
import { INPUTTICKERS, Input } from "../components/common/Input";
import Header from "../components/common/header/Header";
import MyBalance from "../components/staking/MyBalance";
import { TitleText } from "../styles/styledComponents/TitleText";
import styled from "styled-components";
import BigNumber from "bignumber.js";
import { GradientButton } from "../styles/styledComponents/GradientButton";
import { useRecoilValue } from "recoil";
import { addressAtom } from "../atom/account";
import tokenStakeArtifact from "../contracts/ABIs/TokenStake.json";
import myTokenArtifact from "../contracts/ABIs/MyToken.json";
import synToken1Artifact from "../contracts/ABIs/SyntheticToken1.json";
// import synToken2Artifact from "../contracts/ABIs/SyntheticToken2.json";
import Web3, { Contract } from "web3";
import Toggle from "../components/restaking/Toggle";
import SubInfoDivider from "../components/common/SubInfoDivider";
import { InfoItemType } from "../types/InfoItem";
import {
  MY_TOKEN_ADDRESS,
  SYNTHETIC_TOKEN_1_ADDRESS,
  // SYNTHETIC_TOKEN_2_ADDRESS,
  TOKEN_STAKE_ADDRESS,
} from "../utils/constants/atom.constant";
import {
  formatNumberWithCommas,
  parseNumberFromString,
} from "../utils/numberFormatter";
import { StakeInfoType } from "../types/StakeInfo";
import Modal from "../components/common/header/Modal";
import IcArrow from "../assets/icons/ic-downArrow.svg";
import IcMantaG from "../assets/icons/ic-mantaGradient.svg";
import IcMantaM from "../assets/icons/ic-mantaMono.svg";
import IcSuccess from "../assets/icons/ic-Success.svg";
import toast, { Toaster } from "react-hot-toast";
import { RegisteredSubscription } from "web3-eth";
import Loading from "../components/common/header/Loading";
import { UnstakeRequestsType } from "../types/UnstakeRequests";

const stakingSubInfo2: InfoItemType[] = [
  { title: "APR", value: "30%" },
  { title: "Total staked", value: "1,000,000,000 Manta" },
  { title: "sfManta market cap", value: "$ 10,000,000" },
  { title: "Unstaking pending", value: "7 days" },
];

const Staking = () => {
  const typeList = [{ title: "Stake" }, { title: "Unstake" }];
  const [type, setType] = useState<number>(0);
  const [stakeAmount, setStakeAmount] = useState("");
  const [receiveAmount, setReceiveAmount] = useState("");
  const [receiveSelect, setReceiveSelect] = useState("");
  const [available, setAvailable] = useState("0.00");
  const [staked, setStaked] = useState("0.00");
  const [unstakedEvents, setUnstakedEvents] = useState<UnstakeRequestsType[]>(
    []
  );
  // const [rewardPaidEvents, setRewardPaidEvents] = useState<
  //   UnstakeRequestsType[]
  // >([]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [isLoadingVisible, setIsLoadingVisible] = useState(false);

  const [web3, setWeb3] = useState<Web3 | null>(null);
  const [contractsReady, setContractsReady] = useState(false);
  const [myTokenContract, setMyTokenContract] = useState<Contract<any> | null>(
    null
  );
  const [stakeContract, setStakeContract] = useState<Contract<any> | null>(
    null
  );
  const [syntheticToken1Contract, setSyntheticToken1Contract] =
    useState<Contract<any> | null>(null);
  // const [syntheticToken2Contract, setSyntheticToken2Contract] =
  //   useState<Contract<any> | null>(null);

  const walletAddress = useRecoilValue(addressAtom);
  const mantaToSfMantaRate = 1;

  const stakingSubInfo1: InfoItemType[] = [
    { title: "You will receive", value: `${receiveAmount} sfManta` },
    { title: "Exchange rate", value: "1 Manta = 1 sfManta" },
    // {
    //   title: "Transaction cost",
    //   value: "$ 34.63",
    //   tooltip: "pacific gas fee + atlantic gas fee",
    // },
  ];

  const unstakingSubInfo: InfoItemType[] = [
    { title: "You will receive", value: `${receiveAmount} sfManta` },
    // {
    //   title: "Transaction cost",
    //   value: "$ 34.63",
    //   tooltip: "pacific gas fee + atlantic gas fee",
    // },
    { title: "Exchange rate", value: "1 Manta = 1 sfManta" },
    { title: "Unstaking pending", value: "7 days" },
  ];

  useEffect(() => {
    if (window.ethereum) {
      const web3Instance = new Web3(window.ethereum);
      setWeb3(web3Instance);
      initContracts(web3Instance);
    }
  }, [window.ethereum]);

  const initContracts = async (web3Instance: Web3<RegisteredSubscription>) => {
    const myToken = new web3Instance.eth.Contract(
      myTokenArtifact.abi,
      MY_TOKEN_ADDRESS
    );
    const stake = new web3Instance.eth.Contract(
      tokenStakeArtifact.abi,
      TOKEN_STAKE_ADDRESS
    );
    const syntheticToken1 = new web3Instance.eth.Contract(
      synToken1Artifact.abi,
      SYNTHETIC_TOKEN_1_ADDRESS
    );

    setMyTokenContract(myToken);
    setStakeContract(stake);
    setSyntheticToken1Contract(syntheticToken1);
    setContractsReady(true);
  };

  useEffect(() => {
    setContract();
  }, []);

  async function setContract() {
    if (web3) {
      const myToken = new web3.eth.Contract(
        myTokenArtifact.abi,
        MY_TOKEN_ADDRESS
      );
      setMyTokenContract(myToken);
      setStakeContract(
        new web3.eth.Contract(tokenStakeArtifact.abi, TOKEN_STAKE_ADDRESS)
      );
      setSyntheticToken1Contract(
        new web3.eth.Contract(synToken1Artifact.abi, SYNTHETIC_TOKEN_1_ADDRESS)
      );
    }
  }

  useEffect(() => {
    if (walletAddress) {
      getBalance();
    } else {
      setAvailable("0.00");
      setStaked("0.00");
    }
  }, [contractsReady, walletAddress]);

  useEffect(() => {
    if (stakeAmount !== "") inputHandler();
    else setReceiveAmount("");
  }, [stakeAmount]);

  // useEffect(() => {
  //   if (stakeContract && walletAddress) {
  //     stakeContract.events
  //       .Unstaked({ filter: { user: walletAddress } })
  //       .on("data", (event) => {
  //         console.log("Unstake event:", event.returnValues);
  //         getBalance();
  //       });
  //     // .on("error", console.error);
  //   }
  // }, [stakeContract, walletAddress]);

  function inputHandler() {
    let targetNumber: number = parseNumberFromString(stakeAmount);
    targetNumber *= mantaToSfMantaRate;

    setReceiveAmount(formatNumberWithCommas(targetNumber));
  }

  function maxHandler() {
    if (type === 0) {
      setStakeAmount(formatNumberWithCommas(available));
    } else {
      setStakeAmount(formatNumberWithCommas(staked));
    }
  }

  function toggleHandler(value: number) {
    setType(value);
    setStakeAmount("");
    setReceiveAmount("");
  }

  function padZero(num: number): string {
    return num.toString().padStart(2, "0");
  }

  function formatDate(date: Date): string {
    const yyyy = date.getFullYear();
    const mm = date.getMonth() + 1; // getMonth()는 0부터 시작합니다.
    const dd = date.getDate();
    const hh = date.getHours();
    const min = date.getMinutes();
    const ss = date.getSeconds();
    // 숫자를 항상 두 자리로 표시합니다.
    return `${yyyy}/${padZero(mm)}/${padZero(dd)} ${padZero(hh)}:${padZero(
      min
    )}:${padZero(ss)}`;
  }

  async function getBlockTimestampFormatted(
    blockNumber: number
  ): Promise<string> {
    try {
      if (web3) {
        const block = await web3.eth.getBlock(blockNumber);
        if (!block) {
          console.error("No block information found.");
          return "2000/01/01 00:00:00"; // 기본값 반환
        }
        const timestamp = Number(block.timestamp);
        const date = new Date(timestamp * 1000);
        return formatDate(date);
      } else {
        return "2000/01/01 00:00:00";
      }
    } catch (error) {
      console.error("Error fetching block information:", error);
      return "2000/01/01 00:00:00"; // 오류 발생 시 기본값 반환
    }
  }

  async function getUnstakeEvents() {
    if (web3 && stakeContract) {
      try {
        const unstakedEventResults = await stakeContract.getPastEvents(
          "Unstaked",
          {
            fromBlock: 0,
            toBlock: "latest",
            filter: { user: walletAddress },
          }
        );

        const newUnstakedEventsPromises = unstakedEventResults.map(
          async (event: any) => ({
            amount: bigNumberToString(event.returnValues.amount),
            timestamp: await getBlockTimestampFormatted(event.blockNumber), // Assumed event.returnValues.timestamp is the block number
          })
        );

        const newUnstakedEvents = await Promise.all(newUnstakedEventsPromises);
        setUnstakedEvents(newUnstakedEvents);
      } catch (error) {
        console.error("Failed to fetch unstake events:", error);
        // Optionally handle errors or set default state
      }

      // const rewardPaidEventResults = await stakeContract.getPastEvents(
      //   "RewardPaid",
      //   {
      //     fromBlock: 0,
      //     toBlock: "latest",
      //     filter: { user: walletAddress },
      //   }
      // );
      // const newRewardPaidEvents = rewardPaidEventResults.map((event: any) => ({
      //   amount: bigNumberToString(event.returnValues.amount),
      //   timestamp: event.returnValues.timestamp.toString(),
      // }));
      // setRewardPaidEvents(newRewardPaidEvents);
    }
  }

  function bigNumberToString(bigNumber: any) {
    return new BigNumber(bigNumber)
      .dividedBy(new BigNumber(10).pow(18))
      .toFixed();
  }

  // async function convertBlockNumberToDateTime(blockNumber: number) {
  //   try {
  //     if (web3) {
  //       const block = await web3.eth.getBlock(blockNumber);
  //       if (block) {
  //         const timestampBigNumber = new BigNumber(block.timestamp);
  //         // BigNumber 객체를 사용해 안전하게 1000을 곱합니다.
  //         const timestampMillis = timestampBigNumber.multipliedBy(1000);
  //         // BigNumber 객체를 일반 숫자로 변환하여 Date 객체를 생성합니다.
  //         const date = new Date(timestampMillis.toNumber());

  //         const date = new Date(block.timestamp * 1000);
  //         // 날짜 포매팅
  //         const formattedDate = `${date.getFullYear()}/${
  //           date.getMonth() + 1
  //         }/${date.getDate()} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
  //         console.log(`Block Number: ${blockNumber}`);
  //         console.log(`Date: ${formattedDate}`);
  //         return formattedDate;
  //       } else {
  //         console.log("No block information found for this block number.");
  //         return null;
  //       }
  //     }
  //   } catch (error) {
  //     console.error("Error fetching block information:", error);
  //     return null;
  //   }
  // }

  async function getBalance() {
    try {
      if (myTokenContract && stakeContract) {
        const tokenBalance: BigNumber.Value = await myTokenContract.methods
          .balanceOf(walletAddress)
          .call();
        setAvailable(bigNumberToString(tokenBalance));

        const stakeInfo: StakeInfoType = await stakeContract.methods
          .stakes(walletAddress)
          .call();
        setStaked(bigNumberToString(stakeInfo.amount));

        getUnstakeEvents();
      } else {
        console.log(
          `Error at getBalance!\n MyTokenContract: ${myTokenContract} or stakeContract: ${stakeContract} is missing`
        );
      }
    } catch (error) {
      console.log(`error: ${error}`);
      console.dir(error);
    }
  }

  async function claimHandler() {
    setIsLoadingVisible(true);
    try {
      if (web3 && stakeContract) {
        const gasPrice = await web3.eth.getGasPrice();

        const claimResult = await stakeContract.methods
          .claimUnstake()
          .send({ from: walletAddress, gas: gasPrice.toString() })
          .then((receipt) => {
            console.log("Restake transaction receipt:", receipt);
          });
        console.dir(claimResult);

        setModalTitle("claim");
        setIsModalVisible(true);
      }
    } catch (error) {
      toast(`No tokens available to claim!`);
      console.dir(error);
    }
    setIsLoadingVisible(false);
  }

  async function stakeHandler() {
    if (walletAddress === "") {
      // 지갑 연결 필요
      toast.error("Please connect your wallet and try again!");
      return;
    } else if (stakeAmount === "") {
      // input에 입력된 값이 없음
      toast.error(
        `Please enter the amount to ${type === 0 ? "stake" : "unstake"}!`
      );
      return;
    } else if (
      // 스테이킹 가능한 금액보다 더 큰 값 입력
      type === 0 &&
      parseNumberFromString(stakeAmount) > parseNumberFromString(available)
    ) {
      toast.error("You can't stake more than you have available!");
      return;
    } else if (
      // 언스테이킹 가능한 금액보다 더 큰 값 입력
      type === 1 &&
      parseNumberFromString(stakeAmount) > parseNumberFromString(staked)
    ) {
      toast.error("You can't unstake more than you staked!");
      return;
    }

    try {
      if (web3 && myTokenContract && stakeContract && syntheticToken1Contract) {
        setIsLoadingVisible(true);
        const amountWei = web3.utils.toWei(
          parseNumberFromString(stakeAmount),
          "ether"
        );
        console.log(`amountWei: ${amountWei}`);

        // TODO: 각 func 호출 부분 별도 함수로 분리해 호출하기

        const gasPrice = await web3.eth.getGasPrice();
        console.log(`gasPrice: ${gasPrice}`);

        const approveResult = await myTokenContract.methods
          .approve(TOKEN_STAKE_ADDRESS, amountWei)
          .send({ from: walletAddress });
        console.dir(approveResult);

        if (type === 0) {
          const result = await stakeContract.methods.stake(amountWei).send({
            from: walletAddress,
            // gas: estimatedGas.toString(),
            gasPrice: gasPrice.toString(),
          });
          console.dir(result);
          setModalTitle("staking");
        } else {
          const synResult = await syntheticToken1Contract.methods
            .approve(TOKEN_STAKE_ADDRESS, amountWei)
            .send({ from: walletAddress });
          console.dir(synResult);

          const result = await stakeContract.methods.unstake(amountWei).send({
            from: walletAddress,
            gasPrice: gasPrice.toString(),
          });
          console.dir(result);
          setModalTitle("unstaking");
        }

        setStakeAmount("");
        setReceiveAmount("");
        setIsModalVisible(true);
      } else {
        console.log(
          `Error at stakeHandler!\n MyTokenContract: ${myTokenContract} or stakeContract: ${stakeContract} or syntheticToken1Contract: ${syntheticToken1Contract} is missing`
        );
      }
    } catch (error) {
      toast.error(`Error occurred!`);
      console.dir(error);
    }
    setIsLoadingVisible(false);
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
          desc={`Your ${modalTitle} transaction was successfully processed.`}
          icon={IcSuccess}
          buttonHandler={() => {
            getBalance();
            setIsModalVisible(false);
          }}
        />
      )}
      <Background>
        <Header />
        <RootWrapper>
          <ContentWrapper>
            <TitleText>Earn</TitleText>
            <MyBalance
              available={available}
              availableIcon={IcMantaG}
              staked={staked}
              stakedIcon={IcMantaM}
              array1={unstakedEvents}
              // array2={rewardPaidEvents}
              handleButton={claimHandler}
            />

            <AmountWrapper>
              <Toggle
                selectList={typeList}
                selection={type}
                setSelection={toggleHandler}
                style={{ marginBottom: "3rem" }}
              />
              <Input
                value={stakeAmount}
                setValue={setStakeAmount}
                topLabelText={type === 0 ? "Stake amount" : "Unstake amount"}
                maxBtnOnClick={maxHandler}
                placeholder={"0.00"}
                ticker={type === 0 ? INPUTTICKERS.manta : INPUTTICKERS.sfManta}
                tooltip={"you can switch Network Manta pacific or atlantic"}
              />
              <ArrowIcon>
                <img src={IcArrow} alt="Down Arrow Icon" />
              </ArrowIcon>
              <Input
                value={receiveAmount}
                setValue={setReceiveAmount}
                topLabelText="Receive"
                placeholder={"0.00"}
                ticker={type === 0 ? INPUTTICKERS.sfManta : INPUTTICKERS.manta}
                selectedValue={receiveSelect}
                setSelectedValue={setReceiveSelect}
                style={{ marginBottom: "3rem" }}
                readonly
              />
              {type === 0 ? (
                <>
                  <SubInfoDivider infos={stakingSubInfo1} />
                  <SubInfoDivider infos={stakingSubInfo2} />
                </>
              ) : (
                <SubInfoDivider infos={unstakingSubInfo} />
              )}
            </AmountWrapper>
            <GradientButton onClick={stakeHandler}>
              {type === 0 ? "Staking" : "Unstaking"}
            </GradientButton>
          </ContentWrapper>
        </RootWrapper>
        <Footer />
      </Background>
    </>
  );
};

export default Staking;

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
