import CardPageLayout from "../../components/CardPageLayout";
import Card from "../../components/Card";
import { fetchPostsByCategory } from "../../lib/wpTypes";
import PostCard from "../../components/PostCard";
import WaveText from "../../components/WaveText";
import FadeUpSection from "../../components/FadeUpSection";

export default async function WorksPage() {
  const posts = await fetchPostsByCategory(3, 100);

  return (
    <CardPageLayout
      rightBgColor="#FEF00D"
      left={
        <div className="flex flex-col justify-center text-center h-full px-16 py-20">
          <h1 className="text-6xl lg:text-8xl font-bold leading-none mb-8" style={{ fontFamily: "var(--font-alegreya-sans-sc)" }}>
            <WaveText text="Works" />
          </h1>
          <FadeUpSection delay={200}>
            <p className="text-lg leading-relaxed">
              Webサイト制作からSNS運用、多言語対応まで。
              <br />
              お客さまの想いや強みを整理し、
              <br />
              「伝わる形」にするお手伝いをしてきました。
            </p>
            <p className="text-lg leading-relaxed pt-4">
              これまで携わったプロジェクトの一部をご紹介します。
            </p>
            <img src="/images/works-img.webp" alt="illustration" className="block mx-auto w-60 h-auto pt-10" />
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
