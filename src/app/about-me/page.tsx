"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const photos = [{ src: "/images/photo1.webp" }, { src: "/images/photo2.webp" }, { src: "/images/photo3.webp" }, { src: "/images/photo4.webp" }, { src: "/images/photo5.webp" }, { src: "/images/photo6.webp" }];

const defaultTransforms = ["rotate(0deg)", "rotate(-0.5deg) translateY(2px)", "rotate(1deg) translateY(4px)", "rotate(-1.5deg) translateY(6px)", "rotate(2deg) translateY(8px)", "rotate(-2.5deg) translateY(10px)"];

export default function AboutMePage() {
  const [activePhoto, setActivePhoto] = useState(0);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rightRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const next = activePhoto + (e.deltaY > 0 ? 1 : -1);
      setActivePhoto(Math.max(0, Math.min(photos.length - 1, next)));
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [activePhoto]);

  return (
    <div className="flex flex-col lg:flex-row-reverse lg:h-screen lg:overflow-hidden">
      <div className="w-full lg:w-1/2 relative overflow-hidden py-20 h-[600px] lg:h-auto" style={{ backgroundColor: "var(--color-green)" }}>
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            drag
            dragMomentum={false}
            className="absolute overflow-hidden cursor-grab active:cursor-grabbing"
            style={{
              width: "30%",
              aspectRatio: "3/4",
              top: `${[15, 20, 45, 15, 35, 55][i]}%`,
              left: `${[10, 45, 10, 50, 30, 48][i]}%`,
              rotate: [-3, 4, -2, 5, -4, 2][i],
              zIndex: i,
              boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
            }}
            whileDrag={{
              scale: 1.1,
              zIndex: 20,
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              cursor: "grabbing",
            }}
            whileHover={{
              scale: 1.05,
              zIndex: 20,
            }}
          >
            <img src={photo.src} alt={`photo-${i}`} className="w-full h-full object-cover pointer-events-none" />
          </motion.div>
        ))}
      </div>

      <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center text-center px-16 py-20 overflow-y-auto">
        <h1 className="text-6xl lg:text-7xl font-bold leading-none mb-10" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
          About Me
        </h1>
        <p className="text-2xl lg:text-3xl font-bold mb-2" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>Hatano Tamami</p>
        <p className="text-lg mb-8">波多野 珠美</p>
        <p className="text-lg leading-relaxed mb-4">島根県出身、現在マカオ在住。</p>
        <p className="text-lg leading-relaxed mb-4">
          Web制作とSNS発信を通して、
          <br />
          「伝えたい価値がきちんと届く形」に
          <br />
          整えるデジタルパートナーです。
        </p>
        <p className="text-lg leading-relaxed">
          地元の高校卒業後、
          <br />
          東京にも行ったことないまま、
          <br />
          単身でアメリカ・ワシントン州へ進学。
          <br />
          その後、マカオで就職・結婚し、
          <br />
          現在は二人の男子を育てながら
          <br />
          フリーランスとして活動しています。
        </p>
      </div>
    </div>
  );
}
