import React, { useState, useEffect } from "react";
import * as S from "../../styles/PopScreen.styles"; // 위에서 작성한 스타일 파일 import

const PopScreen = () => {
  // --- State Management ---
  const [status, setStatus] = useState("WAIT"); // 'WAIT' or 'RUN'
  const [prodCount, setProdCount] = useState({ good: 142, bad: 3 });
  const [time, setTime] = useState(new Date());

  // --- Effects ---
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- Handlers ---
  const handleTrackIn = () => {
    setStatus("RUN");
    // API Call Logic Here
  };

  const handleTrackOut = () => {
    setStatus("WAIT");
    setProdCount((prev) => ({ ...prev, good: prev.good + 1 }));
    // API Call Logic Here
  };

  const handleStop = () => {
    setStatus("WAIT");
    // API Call Logic Here
  };

  const handleDefect = (defectName) => {
    if (window.confirm(`${defectName} 불량을 등록하시겠습니까?`)) {
      setProdCount((prev) => ({ ...prev, bad: prev.bad + 1 }));
      // API Call Logic Here
    }
  };

  // --- Render ---
  return (
    <S.Container>
      {/* 1. Header */}
      <S.Header>
        <S.HeaderTitle>MES POP - Bonding #01</S.HeaderTitle>
        <S.HeaderInfo>
          <span>작업자: 정동균</span>
          <span>설비: EQ-BOND-01</span>
          <span>{time.toLocaleTimeString()}</span>
        </S.HeaderInfo>
      </S.Header>

      {/* 2. Main Body */}
      <S.GridBody>
        {/* [Left] Work Order Info */}
        <S.Panel>
          <S.PanelTitle>작업 지시 정보 (Work Order)</S.PanelTitle>
          <S.InfoRow>
            <S.InfoLabel>작업 지시 번호</S.InfoLabel>
            <S.InfoValue>WO-20240108-001</S.InfoValue>
          </S.InfoRow>
          <S.InfoRow>
            <S.InfoLabel>제품 모델</S.InfoLabel>
            <S.InfoValue>OLED-65-TV (Premium)</S.InfoValue>
          </S.InfoRow>
          <S.InfoRow>
            <S.InfoLabel>목표 수량 / 진행률</S.InfoLabel>
            <S.InfoValue>200 EA (72%)</S.InfoValue>
          </S.InfoRow>
          <S.InfoRow>
            <S.InfoLabel>현재 LOT ID</S.InfoLabel>
            <S.InfoValue $highlight>LOT-kr-09923</S.InfoValue>
          </S.InfoRow>
        </S.Panel>

        {/* [Center] Main Controls */}
        <S.Panel $center>
          <S.StatusBox $isRun={status === "RUN"}>
            {status === "RUN" ? "가동 중 (RUN)" : "대기 (WAIT)"}
          </S.StatusBox>

          {status === "WAIT" ? (
            <S.ActionButton $variant="start" onClick={handleTrackIn}>
              작업 시작 (Track In)
            </S.ActionButton>
          ) : (
            <>
              <S.ActionButton $variant="end" onClick={handleTrackOut}>
                작업 완료 (Track Out)
              </S.ActionButton>
              <S.ActionButton $variant="stop" $small onClick={handleStop}>
                설비 비가동 (Stop)
              </S.ActionButton>
            </>
          )}
        </S.Panel>

        {/* [Right] Result & Defects */}
        <S.Panel>
          <S.PanelTitle>생산 실적 및 불량 등록</S.PanelTitle>

          <S.CountBox>
            <S.CountItem>
              <S.InfoLabel>양품 (Good)</S.InfoLabel>
              <S.CountNumber>{prodCount.good}</S.CountNumber>
            </S.CountItem>
            <S.CountItem>
              <S.InfoLabel>불량 (Bad)</S.InfoLabel>
              <S.CountNumber $isBad>{prodCount.bad}</S.CountNumber>
            </S.CountItem>
          </S.CountBox>

          <S.InfoLabel style={{ marginBottom: "10px" }}>
            빠른 불량 등록
          </S.InfoLabel>
          <S.DefectGrid>
            {[
              "기포(Bubble)",
              "이물(Particle)",
              "스크래치",
              "찍힘(Dent)",
              "점등불량",
              "기타",
            ].map((defect) => (
              <S.DefectButton key={defect} onClick={() => handleDefect(defect)}>
                {defect}
              </S.DefectButton>
            ))}
          </S.DefectGrid>
        </S.Panel>
      </S.GridBody>
    </S.Container>
  );
};

export default PopScreen;
