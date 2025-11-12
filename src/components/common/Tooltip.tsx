import styled from "styled-components";
import IcTooltip from "../../assets/icons/ic-tooltip.svg";

interface TooltipProps {
  label: string;
  desc: string;
}

const Tooltip = (props: TooltipProps) => {
  const { label, desc } = props;
  return (
    <TooltipWrapper>
      <Icon src={IcTooltip} />
      <TooltipTextWrapper>
        <TooltipLabelText>{label}</TooltipLabelText>
        <TooltipValueText>{desc}</TooltipValueText>
      </TooltipTextWrapper>
    </TooltipWrapper>
  );
};

export default Tooltip;

const TooltipTextWrapper = styled.div`
  width: max-content;
  max-width: 40rem;
  padding: 2.4rem;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;

  border-radius: 1rem;
  background: #1e2f46;
  box-shadow: 0px 4px 24px 0px rgba(0, 0, 0, 0.12);
  color: #fff;

  visibility: hidden;

  position: absolute;
  z-index: 1;
  bottom: calc(100% + 0.6rem);
  left: 50%;
  transform: translate(-50%, 0);

  &:after {
    content: " ";
    position: absolute;
    top: 100%; /* At the bottom of the tooltip */
    left: 50%;
    margin-left: -5px;
    border-width: 5px;
    border-style: solid;
    border-color: #1e2f46 transparent transparent transparent;
  }
`;

const TooltipWrapper = styled.div`
  width: 1.2rem;
  height: 1.2rem;

  position: relative;

  &:hover ${TooltipTextWrapper} {
    visibility: visible;
  }
`;

const Icon = styled.img`
  width: 1.2rem;
  height: 1.2rem;
  position: absolute;
`;

const TooltipLabelText = styled.div`
  ${({ theme }) => theme.fonts.Font_Heading_4_5};
`;
const TooltipValueText = styled.div`
  ${({ theme }) => theme.fonts.Font_Heading_4};
  line-height: 2.4rem; /* 171.429% */
  white-space: pre-wrap;
`;
