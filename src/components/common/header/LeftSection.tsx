import styled from "styled-components";
import logo from "../../../assets/icons/ic-headerLogo.svg";
import { useNavigate } from "react-router-dom";
import MenuContainer from "./components/MenuContainer";
import { useLocation } from "react-router-dom";

const LeftSection = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <LeftTop>
      <Logo
        src={logo}
        onClick={() => {
          navigate("/");
        }}
      />
      {pathname !== "/" && <MenuContainer />}
    </LeftTop>
  );
};

export default LeftSection;

const Logo = styled.img`
  height: 5.5rem;
  margin-right: 0.3rem;
  cursor: pointer;
`;

const LeftTop = styled.div`
  display: flex;
  align-items: center;
  padding-right: 3rem;
`;
