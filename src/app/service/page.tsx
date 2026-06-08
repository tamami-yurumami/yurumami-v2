import CardPageLayout from "../../components/CardPageLayout";
import Card from "../../components/Card";

export default function ServicePage() {
  const cards = [
    {
      id: 1,
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
          <p className="font-bold text-4xl pb-4" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            Step 01
          </p>
          <p className="font-bold text-4xl pb-8">無料相談</p>
          <img src="/images/step01.webp" alt="step1" className="w-25 h-25 object-contain" />
          <p className="text-2xl pt-8 font-bold">
            現状とお悩みを
            <br />
            ヒアリング
          </p>
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
          <p className="font-bold text-4xl pb-4" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            Step 02
          </p>
          <p className="font-bold text-4xl pb-8">提案</p>
          <img src="/images/step02.webp" alt="step2" className="w-25 h-25 object-contain" />
          <p className="text-2xl pt-8 font-bold">
            課題を整理し、
            <br />
            方針をご提案
          </p>
        </div>
      ),
    },
    {
      id: 3,
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
          <p className="font-bold text-4xl pb-4" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            Step 03
          </p>
          <p className="font-bold text-4xl pb-8">制作・実装</p>
          <img src="/images/step03.webp" alt="step3" className="w-25 h-25 object-contain" />
          <p className="text-2xl pt-8 font-bold">
            設計から運用まで
            <br />
            一貫して対応
          </p>
        </div>
      ),
    },
    {
      id: 4,
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
          <p className="font-bold text-4xl pb-4" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            Step 04
          </p>
          <p className="font-bold text-4xl pb-8">伴走</p>
          <img src="/images/step04.webp" alt="step4" className="w-25 h-25 object-contain" />
          <p className="text-2xl pt-8 font-bold">
            作って終わりにしない
            <br />
            継続サポート
          </p>
        </div>
      ),
    },
  ];

  return (
    <CardPageLayout
      rightBgColor="var(--color-orange)"
      left={
        <div className="flex flex-col justify-center h-full px-16 py-20 text-center">
          <h1 className="text-6xl lg:text-8xl font-bold leading-none mb-8" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            Service
            <br />
            Flow
          </h1>
          <p className="text-lg mb-4">
            「ホームページを作りたい」
            <br />
            そう思ったとき、本当に必要なのは
            <br />
            ホームページだけとは限りません。
          </p>
          <p className="text-lg mb-8">
            今の状況や目標を伺いながら、
            <br />
            一緒に優先順位を整理して進めていきます。
          </p>
          <p className="text-lg font-bold">30分 / オンライン可 / まずは無料で</p>
          <img src="/images/service-img.webp" alt="illustration" className="block mx-auto w-80 md:w-90 h-auto mt-8" />
        </div>
      }
      right={
        <>
          {cards.map((card) => (
            <Card key={card.id}>{card.content}</Card>
          ))}
        </>
      }
    />
  );
}
