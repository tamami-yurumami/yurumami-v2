"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const COLORS = ["#FEF00D", "#E43385", "#FEA20D", "#02A35F", "#029BDA"];

export default function CurtainTransition() {
  const pathname = usePathname();
  const [color, setColor] = useState(COLORS[0]);
  const [scaleX, setScaleX] = useState(0);
  const [origin, setOrigin] = useState<"left" | "right">("left");
  const [visible, setVisible] = useState(false);
  const prevPathname = useRef(pathname);
  const [isClosed, setIsClosed] = useState(false);

  useEffect(() => {
    if (pathname === prevPathname.current) return;
    prevPathname.current = pathname;

    setColor(COLORS[Math.floor(Math.random() * COLORS.length)]);

    // 1. 左から閉じる：origin left, scaleX 0→1
    setOrigin("left");
    setScaleX(0);
    setVisible(true);

    // 少し待ってからscaleX 1に（マウント後にアニメーション発火させるため）
    const t1 = setTimeout(() => {
      setScaleX(1);
      setIsClosed(true); // 閉じ始めたらtrue
    }, 0);

    // 2. 閉じ切ったら origin right に切り替えて開く
    const t2 = setTimeout(() => {
      setOrigin("right");
      setScaleX(1);
      setIsClosed(false); // 閉じ切ったらfalseに戻す
    }, 500);

    const t3 = setTimeout(() => setScaleX(0), 820); // 開くアニメーション開始

    const t4 = setTimeout(() => setVisible(false), 1250); // 完全に開いたら非表示

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <>
      {isClosed && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "white",
            zIndex: 99,
            pointerEvents: "none",
          }}
        />
      )}

      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: color,
          zIndex: 100,
          pointerEvents: "none",
          transformOrigin: origin,
          transform: `scaleX(${scaleX})`,
          transition: "transform 0.4s ease-in-out",
        }}
      />
    </>
  );
}
