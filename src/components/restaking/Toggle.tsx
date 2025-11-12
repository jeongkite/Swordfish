import styled from "styled-components";
import { SelectItem } from "../../types/SelectItem";

interface ToggleProps {
  selectList: SelectItem[];
  selection: number;
  setSelection: (value: number) => void;
  style?: React.CSSProperties;
}

const Toggle = (props: ToggleProps) => {
  const { selectList, selection, setSelection, style } = props;

  return (
    <RootWrapper style={style}>
      {selectList.map((item, idx) => (
        <ItemWrapper
          onClick={() => setSelection(idx)}
          $isSelect={selection === idx}
          key={`toggleItem-${idx}-${item}`}
        >
          {item.title}
          {item.subInfo && <ItemSubInfo>{item.subInfo}</ItemSubInfo>}
        </ItemWrapper>
      ))}
    </RootWrapper>
  );
};

export default Toggle;

const RootWrapper = styled.div`
  display: flex;
  align-items: center;
  width: fit-content;
  padding: 0.4rem;

  border-radius: 3rem;
  background-color: #2172e5;
`;

const ItemWrapper = styled.div<{ $isSelect: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;

  min-width: 16rem;
  width: fit-content;
  padding: 0.5rem 1rem;
  text-align: center;

  border-radius: 3rem;
  ${({ theme }) => theme.fonts.Font_Heading_5_3};
  color: ${({ $isSelect }) => ($isSelect ? `#1540CF` : `#fff`)};
  background-color: ${({ $isSelect }) => $isSelect && `#fff`};

  cursor: pointer;
`;

const ItemSubInfo = styled.div`
  padding: 0 0.6rem;

  ${({ theme }) => theme.fonts.Font_Heading_10};
  color: #2172e5;
  background-color: #cedeff;
  border-radius: 2rem;
`;
