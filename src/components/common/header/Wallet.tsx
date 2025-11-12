import styled from "styled-components";
import IcWallet from "../../../assets/icons/ic-walletIcon.svg";
import { useState } from "react";
import Web3 from "web3";
import { useRecoilState } from "recoil";
import { addressAtom } from "../../../atom/account";
import IcMetamask from "../../../assets/icons/wallet/ic-metamask.svg";
import IcOkx from "../../../assets/icons/wallet/ic-okx.svg";
import IcCopy from "../../../assets/icons/ic-copy.svg";
import IcLink from "../../../assets/icons/ic-externalLink.svg";
import toast, { Toaster } from "react-hot-toast";

const Wallet = () => {
  const [account, setAccount] = useRecoilState(addressAtom);
  const [isInfoVisible, setIsInfoVisible] = useState(false);
  // const [networkId, setNetworkId] = useState<bigint>();

  async function switchWallet() {
    await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    setAccount("");
  }

  async function disconnectWallet() {
    console.log(`disconnect: ${account}`);
    setAccount("");
  }

  async function initWallet() {
    console.log(`connect: ${account}`);
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
          params: [
            {
              chainId: "0xa9", // Chain ID (16진수)
              chainName: "Manta Pacific Mainnet",
              nativeCurrency: {
                name: "ETH",
                symbol: "ETH",
                // decimals: 18,
              },
              rpcUrls: [`https://pacific-rpc.manta.network/http`], //  RPC URL
              blockExplorerUrls: ["https://pacific-explorer.manta.network"], //  Block Explorer URL
            },
          ],
        });
        console.dir(accounts);
        setAccount(accounts[0]);

        // Create a Web3 instance using the current provider (MetaMask)
        const web3 = new Web3(window.ethereum);
        // Get the network ID
        const id = await web3.eth.net.getId();
        // setNetworkId(id);

        console.log(`network: ${id}`);

        if (id === BigInt(169)) {
          toast.success("Wallet connected!");
        } else {
          // 사용자에게 올바른 네트워크(Mumbai Testnet)에 연결하도록 안내
          toast.error(
            `network ID: ${id}, Please reconnect to the Manta Pacific.`
          );
          switchToMainnet();
        }
      } catch (error) {
        // Handle error if the user denies access or something goes wrong
        console.error("Error getting network ID:", error);
      }
    } else {
      toast.error(
        "MetaMask not detected. Please install MetaMask and try again."
      );
    }
  }

  function copyAddress() {
    window.navigator.clipboard.writeText(account);
    toast("Successfully copied!", { icon: "📄" });
  }

  function viewOnExplorer() {
    // window.open(`https://mumbai.polygonscan.com/address/${account}`);
    toast("To be continued...");
  }

  function shortenAddress(address: string, chars = 4): string {
    // 주소의 길이가 충분히 긴지 확인합니다.
    if (address.length <= chars * 2 + 2) {
      return address; // 너무 짧은 경우, 주소를 그대로 반환합니다.
    }
    // 주소의 시작 부분과 끝 부분을 추출한 후, 중간에 '...'을 추가합니다.
    return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
  }

  // 개발 디버깅용 네트워크 전환 함수
  async function switchToMainnet() {
    console.log(`switch: ${account}`);
    if (typeof window.ethereum !== "undefined") {
      try {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: "0xa9", // Mumbai Testnet의 Chain ID (16진수)
              chainName: "Manta Pacific Mainnet",
              nativeCurrency: {
                name: "ETH",
                symbol: "ETH",
                // decimals: 18,
              },
              rpcUrls: [`https://pacific-rpc.manta.network/http`], //  RPC URL
              blockExplorerUrls: ["https://pacific-explorer.manta.network"], //  Block Explorer URL
            },
          ],
        });
      } catch (error) {
        console.error("Failed to switch to the Manta Pacific Mainnet", error);
      }
    } else {
      console.error(
        "MetaMask not detected. Please install MetaMask and try again."
      );
    }
  }

  // 개발 디버깅용 현재 접속 네트워크 확인 함수
  // async function checkNetwork() {
  //   try {
  //     const web3 = new Web3(window.ethereum);
  //     const id = await web3.eth.net.getId();
  //     window.alert(`network id: ${id}`);
  //   } catch (error) {
  //     window.alert("Please connect wallet");
  //   }
  // }

  return (
    <RightTop>
      <Toaster
        toastOptions={{
          style: {
            fontSize: "14px",
            background: "#252A39",
            color: "#fff",
          },
        }}
      />
      {account ? (
        <>
          {/* <button onClick={switchToMainnet}>switch</button> */}
          {/* <button onClick={checkNetwork}>check</button> */}
          <WalletAddress onClick={() => setIsInfoVisible(!isInfoVisible)}>
            <img
              src={window.ethereum.isMetaMask ? IcMetamask : IcOkx}
              alt={"WalletIcon"}
            />
            {shortenAddress(account)}
          </WalletAddress>

          {isInfoVisible && (
            <WalletInfoWrapper>
              <CenteredWrapper>
                <WalletAddress
                  style={{
                    padding: "0rem",
                    margin: "0rem",
                    backgroundColor: "transparent",
                    cursor: "default",
                  }}
                >
                  <img
                    src={window.ethereum.isMetaMask ? IcMetamask : IcOkx}
                    alt={"WalletIcon"}
                  />
                  {shortenAddress(account)}
                </WalletAddress>
                <div>
                  <SmallButton onClick={switchWallet}>
                    SWITCH WALLET
                  </SmallButton>
                  <SmallButton onClick={disconnectWallet}>
                    DISCONNECT
                  </SmallButton>
                </div>
              </CenteredWrapper>
              <Divider />
              <div>
                <NetworkLabel>Network</NetworkLabel>
                <NetworkValue>
                  {`Manta Pacific\nMainnet`}
                  {/* {networkId === BigInt(169)
                    ? `Manta Pacific\nMainnet`
                    : `Mumbai Testnet`} */}
                </NetworkValue>
              </div>
              <Divider />
              <CenteredWrapper>
                <IconButton onClick={copyAddress}>
                  <img src={IcCopy} alt="CopyIcon" />
                  Copy address
                </IconButton>
                <IconButton onClick={viewOnExplorer}>
                  <img src={IcLink} alt="LinkIcon" />
                  View on Explorer
                </IconButton>
              </CenteredWrapper>
            </WalletInfoWrapper>
          )}
        </>
      ) : (
        <WalletConnect onClick={initWallet}>
          <img src={IcWallet} alt="WalletIcon" />
          Connect wallet
        </WalletConnect>
      )}
    </RightTop>
  );
};

export default Wallet;

const RightTop = styled.div`
  position: absolute;
  top: 1.3rem;
  right: 5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

const WalletConnect = styled.div`
  width: fit-content;
  display: flex;
  align-items: center;
  margin-left: 2rem;
  padding: 1.2rem 2rem;

  border-radius: 2rem;
  background-color: ${(props) => props.theme.colors.navy4};
  color: ${(props) => props.theme.colors.white2};
  ${({ theme }) => theme.fonts.Font_Heading_Montserrat_1};

  img {
    margin-right: 1rem;
  }
  cursor: pointer;
`;

const WalletAddress = styled(WalletConnect)`
  justify-content: center;
  padding: 0.8rem 2rem;
  margin-left: 1rem;

  border-radius: 2rem;
  ${({ theme }) => theme.fonts.Font_Heading_Montserrat};

  img {
    margin-right: 0.6rem;
    padding: 0.4rem;
    background-color: #000;
    border-radius: 2rem;
  }
`;

const WalletInfoWrapper = styled.div`
  margin-top: 2rem;
  display: flex;
  padding: 2rem 1.6rem 2.4rem 1.6rem;
  flex-direction: column;
  align-items: center;
  gap: 2rem;

  border-radius: 1.4rem;
  background: #252a39;
  box-shadow: 0px 4px 24px 0px rgba(0, 0, 0, 0.12);
`;

const CenteredWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
`;

const SmallButton = styled.button`
  padding: 0.4rem 1rem;
  margin: 0rem 0.4rem;

  border-radius: 0.6rem;
  background: #1b1d25;
  color: #cedeff;
  ${({ theme }) => theme.fonts.Font_Heading_8};
`;

const Divider = styled.div`
  width: 6rem;
  height: 0.2rem;
  border-radius: 1rem;
  background-color: #3d4355;
`;

const IconButton = styled.button`
  display: flex;
  align-items: center;
  gap: 1.2rem;

  background-color: transparent;
  color: #b0b0b0;
  ${({ theme }) => theme.fonts.Font_Heading_3_6};

  img {
    width: 2rem;
    height: 2rem;
  }
`;

const NetworkLabel = styled.div`
  color: #d9d9d9;
  ${({ theme }) => theme.fonts.Font_Heading_6_6};
  text-align: center;
`;

const NetworkValue = styled(NetworkLabel)`
  margin-top: 0.4rem;
  white-space: pre-line;
  ${({ theme }) => theme.fonts.Font_Heading_1_2};
  line-height: 2.4rem;
`;
