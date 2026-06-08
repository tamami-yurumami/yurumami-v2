"use client";

import { useEffect, useRef } from "react";

type Props = {
  left: React.ReactNode;
  right: React.ReactNode;
  rightBgColor?: string;
};

export default function CardPageLayout({ left, right, rightBgColor = "var(--color-blue)" }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let dragTimeout: ReturnType<typeof setTimeout>;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      isDragging.current = true;
      track.scrollLeft += e.deltaY * 1.2;
      clearTimeout(dragTimeout);
      dragTimeout = setTimeout(() => {
        isDragging.current = false;
      }, 150);
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", onWheel);
      clearTimeout(dragTimeout);
    };
  }, []);

  return (
    <div className="flex flex-col lg:flex-row md:h-screen lg:overflow-hidden">
      <div className="w-full lg:w-1/2 bg-white flex flex-col">{left}</div>
      <div
        className="w-full lg:w-1/2 flex flex-col justify-center"
        style={{ backgroundColor: rightBgColor }}
      >
        <div
          ref={trackRef}
          className="flex items-center overflow-x-auto gap-6 px-8 py-10 mt-10 lg:mt-16"
          style={{ scrollBehavior: "auto", msOverflowStyle: "none", scrollbarWidth: "none" }}
        >
          {right}
        </div>
      </div>
    </div>
  );
}