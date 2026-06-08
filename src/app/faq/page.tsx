"use client";

import { useState } from "react";

type FAQItem = {
  q: string;
  a: string;
  category: string;
};

const faqs: FAQItem[] = [
  {
    category: "ホームページ",
    q: "ホームページって本当に必要ですか？",
    a: "必ずしも全員に必要ではありません。ただ、SNSは流れていくもの。「気になった人がちゃんと調べられる場所」があるかどうかで、信頼感と問い合わせ率が大きく変わります。SNSと組み合わせて初めて機能する、という考え方です。",
  },
  {
    category: "ホームページ",
    q: "HP作ったら集客できますか？",
    a: "作っただけでは集客できません。検索からの流入、SNSからの導線、コンテンツの質——これらが揃って初めて機能します。「作ること」より「どう使うか」の設計が重要です。",
  },
  {
    category: "ホームページ",
    q: "自分で作るのと何が違うんですか？",
    a: "ツールで作ること自体は誰でもできます。違いは、見た目だけでなく「見た人が次に何をするか」まで設計されているかどうか。デザイン・導線・言葉選びがビジネスの目標に向かって整合している状態を作ります。",
  },
  {
    category: "ホームページ",
    q: "作った後はどうなるんですか？",
    a: "納品後も更新方法のレクチャーや運用サポートが可能です。「作って終わり」ではなく、使い続けられる状態を目指しています。",
  },
  {
    category: "SNS運用",
    q: "SNS代行って何をしてくれるんですか？",
    a: "投稿の企画・文章・デザイン・ハッシュタグ選定・スケジュール管理まで対応します。「何を投稿すればいいかわからない」という状態から、発信の仕組みごと作ります。",
  },
  {
    category: "SNS運用",
    q: "フォロワーは増えますか？",
    a: "正直に言うと、必ず増えるとは言えません。ただ、正しいターゲット設定と継続的な発信があれば、数より「繋がるべき人と繋がる」状態は作れます。数字より質を重視しています。",
  },
  {
    category: "SNS運用",
    q: "投稿ネタがありません",
    a: "それが一番多い悩みです。ヒアリングをもとにネタ出しから一緒に行うので、「何もない」状態からでも始められます。",
  },
  {
    category: "SNS運用",
    q: "毎日投稿しないとダメですか？",
    a: "必要ありません。週2〜3回でも、内容と継続性があれば十分機能します。無理な頻度より、続けられる設計を優先します。",
  },
  {
    category: "SNS運用",
    q: "SNSだけで売れますか？",
    a: "商材や単価によります。SNSは「知ってもらう・信頼してもらう」場所。そこからWebサイトや問い合わせへつなぐ導線があって初めて売上に直結します。SNS単体より、全体の設計が大事です。",
  },
  {
    category: "料金・進め方",
    q: "費用はいくらですか？",
    a: "内容によって異なりますが、まずはご相談ください。ヒアリング後に最適なプランをご提案します。相談自体は無料です。",
  },
];

const categories = ["すべて", ...Array.from(new Set(faqs.map((f) => f.category)))];

function AccordionItem({ item, index }: { item: FAQItem; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b" style={{ borderColor: "#e5e5e5" }}>
      <button
        className="w-full flex items-start justify-between gap-4 py-5 text-left"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="flex items-start gap-4">
          <span className="text-xs font-bold mt-1 flex-shrink-0 tracking-widest" style={{ color: "var(--color-font-primary)" }}>
            Q{String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-base font-bold leading-snug">{item.q}</span>
        </span>
        <span className="flex-shrink-0 mt-1">
          <svg
            width="20" height="20" viewBox="0 0 20 20" fill="none"
            style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}
          >
            <line x1="10" y1="2" x2="10" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? "400px" : "0px", opacity: open ? 1 : 0 }}
      >
        <div className="pl-6 pb-5 pr-4">
          <p className="leading-relaxed text-base opacity-90">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("すべて");

  const filtered = activeCategory === "すべて"
    ? faqs
    : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="flex flex-col lg:flex-row-reverse lg:h-screen">

      <div
        className="w-full lg:w-1/2 flex items-center justify-center h-[400px] lg:h-screen lg:sticky lg:top-0"
      >
        <img
          src="/images/faq-bg.webp"
          alt="FAQ illustration"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full lg:w-1/2 bg-white flex flex-col px-6 lg:px-12 py-6 lg:py-12 lg:py-16 lg:h-screen min-h-0">

  {/* タイトル */}
  <div className="mb-8 flex-shrink-0">
    <h1
      className="text-7xl lg:text-9xl font-extrabold leading-none mb-2"
      style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}
    >
      FAQ
    </h1>
    <p className="text-2xl font-bold">よくある質問</p>
  </div>

  {/* カテゴリフィルター */}
  <div className="flex flex-wrap gap-2 mb-8 flex-shrink-0">
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => setActiveCategory(cat)}
        className="px-4 py-1.5 rounded-full border transition-all duration-200 text-sm"
        style={{
          borderColor:
            activeCategory === cat
              ? "var(--color-font-primary)"
              : "#e5e5e5",
          color:
            activeCategory === cat
              ? "var(--color-font-primary)"
              : "inherit",
        }}
      >
        {cat}
      </button>
    ))}
  </div>

  {/* FAQだけスクロール */}
  <div
    className="rounded-xl flex-1 overflow-y-auto min-h-0 hide-scrollbar"
    style={{
      backgroundColor: "#f9f9f9",
      padding: "0 1.5rem",
    }}
  >
    {filtered.map((item, i) => (
      <AccordionItem
        key={item.q}
        item={item}
        index={i}
      />
    ))}
  </div>

</div>
      

    </div>
  );
}