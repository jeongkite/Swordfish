import { useRecoilValue } from "recoil";
import { Background } from "../components/common/Background";
import Header from "../components/common/header/Header";
import { addressAtom } from "../atom/account";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Input } from "../components/common/Input";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import Web3 from "web3";
import { TOKEN_STAKE_ADDRESS } from "../utils/constants/atom.constant";
import tokenStakeArtifact from "../contracts/ABIs/TokenStake.json";
import { parseNumberFromString } from "../utils/numberFormatter";
import Modal from "../components/common/header/Modal";
import IcSuccess from "../assets/icons/ic-Success.svg";
import Loading from "../components/common/header/Loading";

const Admin = () => {
  const walletAddress = useRecoilValue(addressAtom);
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoadingVisible, setIsLoadingVisible] = useState(false);

  useEffect(() => {
    if (
      walletAddress.toLowerCase() !==
      "0x98bd5b06ad246cb4693b3f781264750ffba0589e"
    ) {
      navigate("/");
    }
  }, []);

  async function withdraw() {
    setIsLoadingVisible(true);

    const web3 = new Web3(window.ethereum);
    const gasPrice = await web3.eth.getGasPrice();

    const stakingContract = new web3.eth.Contract(
      tokenStakeArtifact.abi,
      TOKEN_STAKE_ADDRESS
    );

    const amountWei = web3.utils.toWei(parseNumberFromString(amount), "ether");
    try {
      const result = await stakingContract.methods
        .withdraw(amountWei)
        .send({ from: walletAddress, gasPrice: gasPrice.toString() });

      console.dir(result);
      setIsModalVisible(true);
    } catch (error) {
      toast.error(`Error occurred!`);
      console.dir(error);
    }
    setAmount("");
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
          desc={`Your withdraw transaction was successfully processed.`}
          icon={IcSuccess}
          buttonHandler={() => {
            setIsModalVisible(false);
          }}
        />
      )}
      <Background>
        <Header />
        <RootWrapper>
          <AmountWrapper>
            <Input
              value={amount}
              setValue={setAmount}
              topLabelText={"Withdraw amount"}
              placeholder={"0.00"}
            />
            <Button onClick={withdraw}>Withdraw</Button>
          </AmountWrapper>
        </RootWrapper>
      </Background>
    </>
  );
};

export default Admin;

const RootWrapper = styled.div`
  width: 100%;
  display: flex;

  align-items: center;
  flex-direction: column;
`;

const AmountWrapper = styled.div`
  max-width: 45rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  border-radius: 2rem;
  background-color: #fff;
  padding: 3.6rem;
`;

const Button = styled.div<{ $isActive?: boolean }>`
  width: 100%;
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
