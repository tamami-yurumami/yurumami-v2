import { fetchFeaturedImageUrl, WP_BASE } from "../../../lib/wpTypes";
import FadeUpSection from "../../../components/FadeUpSection";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

async function fetchPostBySlug(slug: string) {
  const url = `${WP_BASE}/wp-json/wp/v2/posts?slug=${slug}&_fields=id,slug,title,content,date,featured_media,acf`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return null;
  const posts = await res.json();
  if (!posts.length) return null;
  const post = posts[0];
  const imgUrl = await fetchFeaturedImageUrl(post.featured_media);
  return { ...post, featured_media_url: imgUrl ?? undefined };
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);
  if (!post) notFound();

  const title = post.title.rendered
    .replace(/&amp;/g, "&")
    .replace(/<[^>]*>/g, "");

  return (
    <div className="relative overflow-hidden mt-20 md:mt-40">
      <section className="section relative z-10 max-w-3xl mx-auto">
        <FadeUpSection>
          <h1 className="text-3xl md:text-5xl text-center font-bold leading-snug mb-4">
            {title}
          </h1>
          <p className="text-md font-bold text-center tracking-widest opacity-80 mb-4">
            {formatDate(post.date)}
          </p>
          <div className="w-20 border-t border-border-main m-auto pb-10" />
          <div
            className="wp-content prose prose-neutral max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content.rendered }}
          />
        </FadeUpSection>
      </section>
    </div>
  );
}
