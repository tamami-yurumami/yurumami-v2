import DarkButton from "../components/DarkButton";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-4">
        <p
          className="text-8xl lg:text-9xl font-bold leading-none mb-8"
          style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}
        >
          404
        </p>
        <p className="text-xl mb-2 font-bold">ページが見つかりませんでした。</p>
        <p className="text-base mb-12 leading-relaxed">
          URLが間違っているか、ページが移動・削除された可能性があります。
        </p>
        <div className="flex justify-center pt-8">
          <DarkButton label="トップに戻る" href="/" />
        </div>
 </div>
  );
}