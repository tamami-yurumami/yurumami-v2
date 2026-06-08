import CardPageLayout from "../../components/CardPageLayout";
import Card from "../../components/Card";
import { fetchPostsByCategory } from "../../lib/wpTypes";
import PostCard from "../../components/PostCard";
import WaveText from "../../components/WaveText";
import FadeUpSection from "../../components/FadeUpSection";

export default async function WorksPage() {
  const posts = await fetchPostsByCategory(4, 100);

  return (
    <CardPageLayout
      rightBgColor="#E43385"
      left={
        <div className="flex flex-col justify-center text-center h-full px-16 py-20">
          <h1 className="text-6xl lg:text-7xl font-bold leading-none mb-8" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            <WaveText text="Strategy &" />
            <br />
            <WaveText text="Insights" delay={40} />
          </h1>
          <FadeUpSection delay={200}>
            <p className="text-lg leading-relaxed">
              制作やSNS運用、
              <br />
              戦略を立てている裏側で、
              <br />
              どんなことを考えているのか。
            </p>
            <p className="text-lg leading-relaxed pt-4">
              わたしの思考の一部を、
              <br />
              少しだけ言語化しています。
            </p>
            <img src="/images/strategy-img.webp" alt="illustration" className="block mx-auto w-60 lg:w-80 h-auto pt-10" />
          </FadeUpSection>
        </div>
      }
      right={
        <>
          {posts.map((post) => (
            <Card key={post.id}>
              <PostCard post={post} />
            </Card>
          ))}
        </>
      }
    />
  );
}
