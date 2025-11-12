import styled from "styled-components";
import LeftSection from "./LeftSection";
import { useLocation } from "react-router-dom";
import Wallet from "./Wallet";

const Header = () => {
  const { pathname } = useLocation();
  return (
    <>
      <Container>
        <LeftSection />
        {pathname !== "/" && <Wallet />}
      </Container>
    </>
  );
};

export default Header;

const Container = styled.div`
  width: 100%;
  padding: 1rem 3rem;

  z-index: 10;
`;
