import styled from "styled-components";
import { Button } from "../../../../styles/styledComponents/Button";
import { LightText } from "../../../../styles/styledComponents/LightText";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const MenuContainer = () => {
  const navigate = useNavigate();

  return (
    <MiddleTop>
      <Toaster
        toastOptions={{
          style: {
            fontSize: "14px",
            background: "#252A39",
            color: "#fff",
          },
        }}
      />
      <MenuButton onClick={() => navigate("/earning")}>
        <MenuButtonText>Earn</MenuButtonText>
      </MenuButton>

      <MenuButton onClick={() => navigate("/restaking")}>
        <MenuButtonText>Restake</MenuButtonText>
      </MenuButton>
      <MenuButton
        // onClick={() => navigate("/dashboard")}
        onClick={() => toast("To be continued...")}
      >
        <MenuButtonText>Dashboard</MenuButtonText>
      </MenuButton>
    </MiddleTop>
  );
};

export default MenuContainer;

const MenuButton = styled(Button)`
  background-color: transparent;
  color: white;
  display: flex;
  align-items: center;
  text-align: center;
  width: max-content;
  height: 3rem;
  margin-left: 3rem;
  border: none;
  border-radius: 0.5rem;
  font-family: Pretendard;
  @media screen and (max-width: 1199px) {
    display: none;
  }

  &.active {
    color: white;
  }

  &.disactive {
    color: rgba(246, 247, 252, 0.8);
  }
`;

const MenuButtonText = styled(LightText)`
  display: inline-block;
  position: relative;

  padding: 0.3rem 0;

  ${({ theme }) => theme.fonts.Font_Heading_4_1};

  &:hover {
    color: white;
  }
  text-decoration: none;
`;

const MiddleTop = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-left: 1rem;
`;
