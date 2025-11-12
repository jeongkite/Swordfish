import styled from "styled-components";
import IcClose from "../../../assets/icons/ic-modalClose.svg";

interface ModalProps {
  title: string;
  desc: string;
  icon?: string;
  buttonHandler: () => void;
}

const Modal = (props: ModalProps) => {
  const { title, desc, icon, buttonHandler } = props;

  return (
    <RootWrapper onClick={buttonHandler}>
      <ModalWhiteBox>
        <TitleText>{title}</TitleText>
        <CloseIcon src={IcClose} />

        {icon && <Icon src={icon} />}
        <DescText>{desc}</DescText>
        <Button
          onClick={(e) => {
            e.stopPropagation();
            buttonHandler();
          }}
        >
          Done
        </Button>
      </ModalWhiteBox>
    </RootWrapper>
  );
};

export default Modal;

const RootWrapper = styled.div`
  position: fixed; // 포지션 픽스, 화면이 스크롤되더라도 고정되기 위함
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;

  width: 100vw;
  background-color: rgba(8, 17, 29, 0.5);

  z-index: 1000;
`;

const ModalWhiteBox = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);

  width: 39.4rem;
  padding: 2.5rem 2.7rem;

  border-radius: 1.6rem;
  color: #3e4064;
  background-color: #fff;
  box-shadow: 0px 4px 24px 0px rgba(0, 0, 0, 0.12);
  text-align: center;
`;

const CloseIcon = styled.img`
  position: absolute;
  top: 2.5rem;
  right: 3rem;

  width: 2rem;
  height: 2rem;
`;

const TitleText = styled.div`
  ${({ theme }) => theme.fonts.Font_Heading_1};
`;

const DescText = styled.div`
  max-width: 30rem;
  margin-bottom: 2rem;
  white-space: pre-wrap;
  ${({ theme }) => theme.fonts.Font_Heading_3};
`;

const Button = styled.button`
  width: 100%;
  padding: 1.4rem 2.2rem;

  border-radius: 1.6rem;
  background: #2172e5;
  ${({ theme }) => theme.fonts.Font_Heading_1};
  color: #fff;
`;

const Icon = styled.img`
  width: 6.2rem;
  height: 6.2rem;
  margin: 2rem;
`;
