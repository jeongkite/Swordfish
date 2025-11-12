import styled from "styled-components";
import { InfoItemType } from "../../types/InfoItem";
import Tooltip from "./Tooltip";

// interface InfoItemType {
//   title: string;
//   value: string;
//   tooltip?: string;
// }

interface SubInfoDividerProps {
  infos: InfoItemType[];
}

const SubInfoDivider = (props: SubInfoDividerProps) => {
  const { infos } = props;
  return (
    <RootWrapper>
      {infos.map((item, idx) => (
        <InfoItemWrapper key={`info-${idx}-${item.title.split(" ")[0]}`}>
          <TitleWrapper>
            <div>{item.title}</div>
            {item.tooltip && <Tooltip label={item.title} desc={item.tooltip} />}
          </TitleWrapper>
          <div>{item.value}</div>
        </InfoItemWrapper>
      ))}
    </RootWrapper>
  );
};

export default SubInfoDivider;

const RootWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2.2rem 1rem;

  border-top: solid 0.1rem #e1e3ea;
`;

const InfoItemWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${({ theme }) => theme.fonts.Font_Heading_4};
  color: #6a6a6a;
`;

const TitleWrapper = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;
