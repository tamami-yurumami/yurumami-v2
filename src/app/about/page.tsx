"use client";

import { useState } from "react";
import Image from "next/image";
import WaveText from "../../components/WaveText";
import FadeUpSection from "../../components/FadeUpSection";

type Skill = {
  id: number;
  title: string;
  detail: React.ReactNode;
  image: string;
};

const skills: Skill[] = [
  {
    id: 1,
    title: "Web戦略・ディレクション",
    detail: (
      <>
        <p>事業内容やターゲットを整理し、HP、SNS、LINE、ECサイト、多言語展開をどう組み合わせるかを設計します。</p>
        <p className="mt-4">
          「何を作るか」ではなく、<span className="font-bold text-2xl">「どう集客や認知につなげるか」</span>を一緒に考えます。
        </p>
      </>
    ),
    image: "/images/skills/img-p01.webp",
  },
  {
    id: 2,
    title: "Webサイト制作・リニューアル",
    detail: (
      <>
        <p>HP制作のデザインからコーディング、反映まで全部おまかせください。</p>
        <p>ビジネスの規模、形態にあわせて、最適な形をご提案します。</p>
        <p className="mt-4">
          <span className="font-bold text-2xl">「とりあえずHPが欲しい」</span>から<span className="font-bold text-2xl">「集客につなげたい」</span>までご相談ください。
        </p>
      </>
    ),
    image: "/images/skills/img-p02.webp",
  },
  {
    id: 3,
    title: "起業サポート",
    detail: (
      <>
        <p>起業したばかりってやることたくさんありますよね。</p>
        <p className="mt-4">
          SNSの設定、LINE公式アカウント取得～設定、HP？ドメイン？サーバー？？
          <br />
          何から始めればいいかわからない状態でも大丈夫‼
        </p>
        <p className="mt-4">
          本業に集中できるよう、<span className="font-bold text-2xl">Web周りをまとめてサポート</span>します。
        </p>
      </>
    ),
    image: "/images/skills/img-p03.webp",
  },
  {
    id: 4,
    title: "SNS企画・運用サポート",
    detail: (
      <>
        <p>
          SNS何をあげたらいいの？
          <br />
          そんな状態からでもお手伝いします。
        </p>
        <p className="mt-4">
          ターゲット設定から、コンテンツの企画・製作まで、SNSを単なる更新作業ではなく、<span className="font-bold text-2xl">集客や信頼づくりにつながる発信</span>へ育てていきます。
        </p>
      </>
    ),
    image: "/images/skills/img-p04.webp",
  },
  {
    id: 5,
    title: "多言語ローカライズ",
    detail: (
      <>
        <p>英語・繁体字（香港/台湾）への翻訳はAIで簡単にできる時代です。</p>
        <p className="mt-4">
          でも私がするのはただの翻訳ではなく、その<span className="font-bold text-2xl">文化に合わせた調整</span>。
        </p>
        <p className="mt-4">
          日本語でも「ちょっと言い回しがきついな～」とか
          <br />
          「なんか親しみやすいな～」って文章から感じますよね。
        </p>
        <p className="mt-4">そこのところ！意識してやってます！</p>
      </>
    ),
    image: "/images/skills/img-p05.webp",
  },
  {
    id: 6,
    title: "導線設計・改善",
    detail: (
      <>
        <p>
          HPはある、ネットショップもある、SNSもある。
          <br />
          でもお問い合わせが来ない、購入してもらえない。。。
        </p>
        <p className="mt-4">それってもしかしたら、導線がうまくつながってないからかもしれません。</p>
        <p className="mt-4">
          すべての発信を繋げ、うまく次のアクションに繋げられるよう、
          <br />
          <span className="font-bold text-2xl">導線を整理し繋げていきます</span>。
        </p>
      </>
    ),
    image: "/images/skills/img-p06.webp",
  },
  {
    id: 7,
    title: "LINE公式アカウント構築",
    detail: (
      <>
        <p>
          LINE公式アカウントの設定から運用準備まで対応します。
          <br />
          メニュー作成、自動応答設定、初期構築など、
          <br />
          「作ったけど活用できてない」を解消します。
        </p>
      </>
    ),
    image: "/images/skills/img-p07.webp",
  },
  {
    id: 8,
    title: "コンテンツ活用サポート",
    detail: (
      <>
        <p>
          ブログを書いて終わり。SNSに投稿して終わり。
          <br />
          では、<span className="font-bold text-2xl">もったいない‼</span>
        </p>
        <p className="mt-4">ひとつのコンテンツを、各種プラットフォームへ展開し、発信効率を高めます。</p>
      </>
    ),
    image: "/images/skills/img-p08.webp",
  },
  {
    id: 9,
    title: "運用伴走サポート",
    detail: (
      <>
        <p>作って終わりではなく、運用を続けるためのお手伝いです。</p>
        <p className="mt-4">HPの更新、SNS投稿、ブログ記事作成など、原稿や写真をいただければ媒体ごとに調整して反映します。</p>
      </>
    ),
    image: "/images/skills/img-p09.webp",
  },
  {
    id: 10,
    title: "保守・セキュリティサポート",
    detail: (
      <>
        <p>
          ホームページ公開後の管理もお任せください。
          <br />
          各種更新作業、セキュリティ対策、バックアップ管理など、
          <br />
          安心して事業運営に集中できる環境を維持します。
        </p>
        <p className="mt-4">ホームページの表示が崩れたり、攻撃されるのを防ぐ対策もおこないます。</p>
      </>
    ),
    image: "/images/skills/img-p10.webp",
  },
];

export default function AboutPage() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden">
      {/* 左 */}
      <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center text-center px-12 py-20 overflow-y-auto">
        <h1 className="text-7xl lg:text-8xl font-bold leading-none" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
          <WaveText text="My Skills" />
        </h1>
        <FadeUpSection delay={200}>
          <p className="text-2xl mt-4">私にできる10のこと</p>
          <p className="mt-4">
            設計から運用まで、私が一緒に動きます。
            <br />
            今あるものを活かして、繋げていく。
          </p>
          <p className="mt-4">お手伝いできることありませんか？</p>
          <img src="/images/img-myskills.webp" alt="illustration" className="block mx-auto w-60 lg:w-80 h-auto" />
        </FadeUpSection>
      </div>

      {/* 右 */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-4 py-20" style={{ backgroundColor: "var(--color-orange)" }}>
        <div className="flex lg:w-lg flex-col gap-3">
          {skills.map((skill, i) => (
            <button
              key={skill.id}
              onClick={() => setSelected(i)}
              className="flex items-center gap-4 px-6 py-4 rounded-xl text-left border-2 border-[var(--color-bg-main)] bg-[var(--color-white90)] hover:bg-white"
              style={{ transition: "transform 0.2s ease, box-shadow 0.2s ease" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              <span className="text-sm font-bold opacity-40" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-bold text-lg">{skill.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* モーダル */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setSelected(null)} // 背景クリックで閉じる
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl p-10"
            style={{ backgroundColor: "var(--color-bg-main)" }}
            onClick={(e) => e.stopPropagation()} // モーダル内クリックは閉じない
          >
            {/* 閉じるボタン */}
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-2xl font-bold opacity-50 hover:opacity-100 transition-opacity">
              ✕
            </button>

            <p className="text-sm font-bold tracking-widest opacity-50 mb-2" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
              {String(selected + 1).padStart(2, "0")}
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold mb-6" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
              {skills[selected].title}
            </h2>
            <div className="text-lg leading-relaxed">{skills[selected].detail}</div>
            {skills[selected].image && (
              <div className="relative w-60 lg:w-80 h-60 lg:h-80 mx-auto mt-6">
                <Image src={skills[selected].image} alt={skills[selected].title} fill className="object-cover" />
              </div>
            )}

            {/* 前後ナビ（オプション） */}
            <div className="flex justify-between mt-8 opacity-80 text-md">
              <button onClick={() => setSelected((prev) => (prev! > 0 ? prev! - 1 : prev))} disabled={selected === 0} className="disabled:opacity-30">
                ← 前へ
              </button>
              <button onClick={() => setSelected((prev) => (prev! < skills.length - 1 ? prev! + 1 : prev))} disabled={selected === skills.length - 1} className="disabled:opacity-30">
                次へ →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
