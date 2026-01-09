import styled, { css } from "styled-components";

// --- Layout Components ---
export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background-color: #1e1e24;
  color: #ffffff;
  font-family: "Segoe UI", "Malgun Gothic", sans-serif;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const Header = styled.header`
  height: 60px;
  background-color: #2b2b36;
  border-bottom: 2px solid #444;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
`;

export const HeaderTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  color: #00bcd4;
  margin: 0;
`;

export const HeaderInfo = styled.div`
  span {
    margin-left: 20px;
    font-size: 1.1rem;
    color: #ccc;
    font-weight: 500;
  }
`;

export const GridBody = styled.main`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr; /* 좌:중:우 비율 */
  gap: 15px;
  padding: 15px;
`;

// --- Panel Components ---
export const Panel = styled.section`
  background-color: #2b2b36;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;

  /* 중앙 패널일 경우 내용 중앙 정렬 */
  ${(props) =>
    props.$center &&
    css`
      justify-content: center;
      align-items: center;
      gap: 20px;
    `}
`;

export const PanelTitle = styled.h2`
  font-size: 1.2rem;
  color: #aaa;
  margin: 0 0 15px 0;
  border-bottom: 1px solid #444;
  padding-bottom: 10px;
`;

// --- Info Components ---
export const InfoRow = styled.div`
  margin-bottom: 20px;
`;

export const InfoLabel = styled.span`
  display: block;
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 5px;
`;

export const InfoValue = styled.span`
  display: block;
  font-size: 1.4rem;
  font-weight: bold;
  color: ${(props) => (props.$highlight ? "#ffd700" : "#fff")};
`;

// --- Status & Action Components ---
export const StatusBox = styled.div`
  width: 100%;
  text-align: center;
  padding: 30px;
  border-radius: 10px;
  margin-bottom: 20px;

  /* Props에 따른 동적 스타일링 */
  background-color: ${(props) =>
    props.$isRun ? "rgba(0, 230, 118, 0.1)" : "#424242"};
  border: 2px solid ${(props) => (props.$isRun ? "#00e676" : "#666")};
  color: ${(props) => (props.$isRun ? "#00e676" : "#aaa")};

  font-size: 3rem;
  font-weight: 900;
  transition: all 0.3s ease;
`;

export const ActionButton = styled.button`
  width: 100%;
  height: ${(props) => (props.$small ? "80px" : "120px")};
  font-size: ${(props) => (props.$small ? "1.5rem" : "2rem")};
  font-weight: bold;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: transform 0.1s, filter 0.2s;
  color: #fff;

  /* 버튼 타입별 색상 지정 */
  background-color: ${(props) => {
    switch (props.$variant) {
      case "start":
        return "#00e676";
      case "end":
        return "#2979ff";
      case "stop":
        return "#ff5252";
      default:
        return "#555";
    }
  }};

  color: ${(props) => (props.$variant === "start" ? "#000" : "#fff")};

  &:active {
    transform: scale(0.98);
    filter: brightness(0.9);
  }
`;

// --- Counter & Defect Components ---
export const CountBox = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
`;

export const CountItem = styled.div`
  text-align: center;
  width: 48%;
  background: #333;
  padding: 10px;
  border-radius: 8px;
`;

export const CountNumber = styled.div`
  font-size: 2rem;
  font-weight: bold;
  /* 양품이면 초록, 불량이면 빨강 */
  color: ${(props) => (props.$isBad ? "#ff5252" : "#00e676")};
`;

export const DefectGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

export const DefectButton = styled.button`
  height: 80px;
  background-color: #444;
  color: #fff;
  border: 1px solid #555;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background-color: #ff5252;
    border-color: #ff5252;
  }

  &:active {
    background-color: #d32f2f;
  }
`;
