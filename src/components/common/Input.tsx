import styled from "styled-components";
import IcChevron from "../../assets/icons/ic-chevronDown.svg";
import IcManta from "../../assets/icons/ic-mantaGradientLight.svg";
import IcSfManta from "../../assets/icons/ic-mantaMono.svg";
import IcSword from "../../assets/icons/ic-swordTicker.svg";
import Tooltip from "./Tooltip";

interface TokenTicker {
  image: string;
  name: string;
}

// input값에 붙는 단위 추가시 이미지 및 표시되는 이름 추가 필요
type InputTickersType = Record<string, TokenTicker>;
export const INPUTTICKERS: InputTickersType = {
  manta: { image: IcManta, name: "Manta" },
  sfManta: { image: IcSfManta, name: "sfManta" },
  wsfManta: { image: IcSword, name: "wsfManta" },
};

export interface InputProps {
  topLabelText?: string; // 상단 라벨
  tooltip?: string; // 상단 라벨 옆 툴팁 텍스트
  topLabelSubInfo?: string; // 상단 라벨 우측 정보박스 텍스트
  value: string; // input에서 처리할 값
  setValue: (input: string) => void; // 처리값에 대한 set함수
  placeholder?: string;
  ticker?: TokenTicker; // input값의 단위를 표시하는 ticker 이름 및 아이콘
  // tickerName?: string;
  leftLabelTexts?: string[]; // 하단 좌측 도움말
  rightLabelTexts?: string[]; // 하단 우측 도움말
  maxBtnOnClick?: () => void; // max 버튼 표시 및 클릭시 실행 함수
  selectList?: string[];
  selectedValue?: string;
  setSelectedValue?: (select: string) => void;
  readonly?: boolean;
  style?: React.CSSProperties;
}

export const Input = (props: InputProps) => {
  const {
    topLabelText,
    tooltip,
    topLabelSubInfo,
    value,
    setValue,
    placeholder,
    ticker,
    // tickerName,
    leftLabelTexts,
    rightLabelTexts,
    maxBtnOnClick,
    selectList,
    selectedValue,
    setSelectedValue,
    readonly,
    style,
  } = props;

  function onChangeHandler(value: string) {
    let inputValue = value;
    // Remove all commas for processing
    inputValue = inputValue.replace(/,/g, "");

    // 숫자와 소수점만 입력 가능한 정규식 검사
    if (!/^[\d.]*$/.test(inputValue)) return;

    // 소수점은 하나만 허용
    if ((inputValue.match(/\./g) || []).length > 1) return;

    // 숫자는 1,000 단위마다 콤마로 구분
    const parts = inputValue.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    setValue(parts.join("."));
  }

  return (
    <Root style={style}>
      {topLabelText && (
        <LabelWrapper>
          <LargeLabel>{topLabelText}</LargeLabel>
          {tooltip && <Tooltip label={topLabelText} desc={tooltip} />}
          {topLabelSubInfo && (
            <TopLabelSubInfo>{topLabelSubInfo}</TopLabelSubInfo>
          )}
        </LabelWrapper>
      )}
      <InputWrapper>
        <input
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChangeHandler(e.target.value)}
          readOnly={readonly}
          style={{
            cursor: readonly ? "default" : "auto",
          }}
        />
        <TickerWrapper>
          {maxBtnOnClick && <MaxButton onClick={maxBtnOnClick}>MAX</MaxButton>}
          {ticker && (
            <>
              <TickerImage src={ticker.image} />
              <span>{ticker.name}</span>
            </>
          )}
          {selectList && setSelectedValue && (
            <SelectWrapper>
              <StyledSelect
                onChange={(e) => {
                  setSelectedValue(e.target.value);
                }}
                value={selectedValue}
              >
                {selectList.map((item) => (
                  <option value={item} key={item}>
                    {item}
                  </option>
                ))}
              </StyledSelect>
              <img src={IcChevron} />
            </SelectWrapper>
          )}
        </TickerWrapper>
      </InputWrapper>
      <BottomLabelWrapper>
        {leftLabelTexts && (
          <div>
            {leftLabelTexts.map((text) => {
              return <span key={text}>{text}</span>;
            })}
          </div>
        )}
        {rightLabelTexts && (
          <div>
            {rightLabelTexts.map((text) => {
              return <span key={text}>{text}</span>;
            })}
          </div>
        )}
      </BottomLabelWrapper>
    </Root>
  );
};

const Root = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const LabelWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const LargeLabel = styled.span`
  color: #33343e;
  ${({ theme }) => theme.fonts.Font_Heading_3};
  padding-left: 10px;
`;

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 24px 22px 24px 30px;
  border-radius: 20px;
  border: 1px solid #d1d1d1;

  input {
    width: 100%;
    ${({ theme }) => theme.fonts.Font_Sub_Title_4};
    color: #15151a;
    outline: none;
    border: none;

    &::placeholder {
      color: #e8e8ee;
    }
  }
`;

const TickerWrapper = styled.div`
  display: flex;
  gap: 7px;
  justify-content: center;
  align-items: center;

  span {
    ${({ theme }) => theme.fonts.Font_Heading_3_4};
    color: #09090a;
  }
`;

const TickerImage = styled.img<{ $isAleo?: boolean }>`
  width: 26px;
  height: 26px;
  ${({ $isAleo }) =>
    $isAleo && "filter: drop-shadow(0px 6px 14px rgba(98, 98, 105, 0.15));"};
`;

const MaxButton = styled.div`
  margin-right: 0.6rem;
  padding: 4px 8px;
  border-radius: 4px;
  background: #eef5ff;
  ${({ theme }) => theme.fonts.Font_Heading_5_1};
  color: #65a5ff;
  cursor: pointer;
`;

const BottomLabelWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 11px;

  div {
    display: flex;
    gap: 10px;
  }
  span {
    ${({ theme }) => theme.fonts.Font_Heading_6_5};
    color: #4a5967;
    white-space: pre-line;
  }
`;

const SelectWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0px 12px;

  border-radius: 20px;
  /* border: 1px solid #e8e8ee; */
  background: #f8f8fb;
  ${({ theme }) => theme.fonts.Font_Heading_3_4};

  img {
    width: 20px;
    height: 20px;
  }
`;

const StyledSelect = styled.select`
  -webkit-appearance: none;
  -moz-appearance: none;
  appearence: none;
  border: none;
  background: #f8f8fb;
  ${({ theme }) => theme.fonts.Font_Heading_3_4};
  padding: 6px 2px;
  &:focus {
    outline: none;
  }
`;

const TopLabelSubInfo = styled.div`
  padding: 0.4rem 0.8rem;

  border-radius: 2rem;
  color: #2172e5;
  background: #dfecff;
  ${({ theme }) => theme.fonts.Font_Heading_6_0};
`;
