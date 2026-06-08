"use client";

import { useRef, useState } from "react";
import { useEffect } from "react";
import Image from "next/image";
import FadeUpSection from "../../components/FadeUpSection";
import DarkButton from "../../components/DarkButton";

const stats = [
  { label: "リーチ拡大", value: 40, suffix: "x" },
  { label: "フォロワー増加", value: 25, suffix: "%", prefix: "+" },
  { label: "月間リーチ数", value: 20, suffix: "k" },
  { label: "問い合わせ数", value: 5, suffix: "+" },
];

const story = [
  {
    phase: "課題",
    title: "知名度はあるのに、繋がれる場所がなかった",
    text: "アジアのレース界では名の知られた存在。しかし実務やレースに追われ、SNSも、Webサイトも、何もない状態でした。人づての繋がりだけが頼りで、せっかくの認知が受け皿を持っていなかった。",
  },
  {
    phase: "解決",
    title: "点を作り、線でつなぐ",
    text: "Instagramの立ち上げから、Webサイト制作、各チャンネルの導線設計とコンテンツ企画・デザインまで。持っている魅力を最大限に活かしながら、全体をつなげてユーザーが自然に次のアクションを取れるよう整理しました。",
  },
  {
    phase: "結果",
    title: "１ヶ月で、点が線になった",
    text: "Instagram・Webサイト・Facebookなど複数の接点から問い合わせが発生。人づてだった繋がりを、仕組みにしてどこからでも繋がれるようになりました。",
  },
];

function useCountUp(target: number, duration: number, triggered: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!triggered) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [triggered, target, duration]);
  return count;
}

function StatCard({ label, value, suffix, prefix = "", triggered }: { label: string; value: number; suffix: string; prefix?: string; triggered: boolean }) {
  const count = useCountUp(value, 1500, triggered);
  return (
    <div className="p-5 text-center">
      <p
        className="text-6xl font-bold"
        style={{
          fontFamily: "var(--font-alegreya-sans-sc)",
          color: "var(--color-blue)",
        }}
      >
        {prefix}
        {count}
        {suffix}
      </p>
      <p className="text-xs mt-1">{label}</p>
    </div>
  );
}

export default function SilverSteedCaseStudy() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsTriggered, setStatsTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col lg:flex-row-reverse lg:h-screen lg:overflow-hidden">
      {/*スマホモックアップ */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center gap-10 py-20 px-10" style={{ backgroundColor: "var(--color-blue)" }}>
        {/* スマホモックアップ */}
        <div className="relative w-[220px] xl:w-[260px]">
          <video
            className="absolute rounded-[36px] object-cover"
            style={{
              top: "2%",
              left: "6%",
              width: "88%",
              height: "96%",
            }}
            src="/images/videos/ssr.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <Image src="/images/phone-mockup.webp" alt="phone mockup" width={260} height={530} className="relative z-10 w-full h-auto" priority />
        </div>
      </div>

      {/*テキスト */}
      <div className="w-full lg:w-1/2 overflow-y-auto flex flex-col justify-start px-10 md:px-16 py-20 hide-scrollbar">
        <div className="mb-10">
          <p className="tracking-widest uppercase text-sm mb-2" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            Case Study
          </p>
          <div className="w-40 border-t border-border-main mb-4" />
          <h2 className="text-4xl xl:text-5xl font-bold mb-3" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            Silver Steed Racing Team
          </h2>
          <p className="text-lg">知名度はあった。でも、つかまえる場所がなかった。</p>
        </div>
        {/* 数字 */}
        <div className="w-full max-w-lg mx-auto my-8">
          <p className="font-bold text-center mb-4">はじめて１カ月の変化</p>
          <div ref={statsRef} className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} triggered={statsTriggered} />
            ))}
          </div>
        </div>

        {/* ストーリー */}
        <div className="flex flex-col m-10">
          {story.map((item, i) => (
            <FadeUpSection key={i} delay={i * 150} className="flex gap-6 pb-10 items-stretch">
              <div className="flex flex-col items-center">
                <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--color-blue)" }} />
                {i < story.length - 1 && <div className="w-px flex-1 bg-gray-300" />}
              </div>
              <div className="pb-2">
                <p className="text-sm text-accent-main opacity-75 font-bold mb-1">{item.phase}</p>
                <h4 className="text-2xl font-bold mb-3">{item.title}</h4>
                <p className="leading-relaxed">{item.text}</p>
              </div>
            </FadeUpSection>
          ))}
        </div>

        <div className="flex justify-center">
          <DarkButton label="詳細をみる" href="/blog/ssr" />
        </div>
      </div>
    </div>
  );
}
