"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Footer from "../components/Footer";

const cards = [
  { id: 1, href: "/about", title: "About", image: "/images/card-about.webp", rotate: "-6deg" },
  { id: 2, href: "/service", title: "Service Flow", image: "/images/card-service.webp", rotate: "4deg" },
  { id: 3, href: "/about-me", title: "About Me", image: "/images/card-aboutme.webp", rotate: "-3deg" },
  { id: 4, href: "/contact", title: "Contact", image: "/images/card-contact.webp", rotate: "5deg" },
  { id: 5, href: "/faq", title: "FAQ", image: "/images/card-faq.webp", rotate: "-4deg" },
  { id: 6, href: "/silver-steed", title: "Silver Steed", image: "/images/card-silver.webp", rotate: "3deg" },
  { id: 7, href: "/works", title: "My works", image: "/images/card-works.webp", rotate: "-5deg" },
  { id: 8, href: "/strategy", title: "Strategy & Insights", image: "/images/card-strategy.webp", rotate: "4deg" },
];

// ループのためにカードを3回繰り返す
const loopedCards = [...cards, ...cards, ...cards];

export default function Home() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let dragTimeout: ReturnType<typeof setTimeout>;

    // 最初は真ん中のセットにシーク
    const scrollToMiddle = () => {
      const third = track.scrollWidth / 3;
      track.scrollLeft = third;
    };
    scrollToMiddle();

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      isDragging.current = true;
      track.scrollLeft += e.deltaY * 2;
      clearTimeout(dragTimeout);
      dragTimeout = setTimeout(() => {
        isDragging.current = false;
      }, 150);
    };

    // ループ処理
    const onScroll = () => {
      const third = track.scrollWidth / 3;
      if (track.scrollLeft < third * 0.1) {
        track.scrollLeft += third;
      }
      if (track.scrollLeft > third * 1.9) {
        track.scrollLeft -= third;
      }
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    track.addEventListener("scroll", onScroll);

    return () => {
      track.removeEventListener("wheel", onWheel);
      track.removeEventListener("scroll", onScroll);
      clearTimeout(dragTimeout);
    };
  }, []);

  return (
    <>
    <div style={{ height: "calc(100dvh - 3.5rem)" }} className="overflow-hidden relative bg-bg-main flex flex-col">
      {/* カードエリア */}
      <div
        ref={trackRef}
        className="flex-1 flex items-center overflow-x-auto overflow-y-hidden px-24 gap-8"
        style={{
          scrollBehavior: "auto",
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        {loopedCards.map((card, i) => (
          <Link
            key={i}
            href={card.href}
            onClick={(e) => { if (isDragging.current) e.preventDefault(); }}
            className="flex-shrink-0 w-72 h-96 rounded-2xl cursor-pointer overflow-hidden"
            style={{ transform: `rotate(${card.rotate})`, transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = `rotate(0deg) scale(1.1)`;
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
              (e.currentTarget as HTMLAnchorElement).style.zIndex = "10";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = `rotate(${card.rotate})`;
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
              (e.currentTarget as HTMLAnchorElement).style.zIndex = "0";
            }}
          >
            <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
          </Link>
        ))}
      </div>

      {/* 左下テキスト */}
      <div className="absolute bottom-12 left-12 z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-wide mb-2" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
          Hatano Tamami
        </h1>
        <p className="text-lg italic mb-4 opacity-70">Multilingual Digital Content Creator & Strategist</p>
        <p className="text-lg md:text-2xl leading-relaxed">
          点々としているSNSでの発信やHPを繋げて、ビジネスを広げるお手伝いをいたします。
          <br />
          製作から企画・運用まで全部おまかせください。
        </p>
      </div>
    </div>

    <Footer /></>
  );
}