import { WPPost } from "../lib/wpTypes";
import Link from "next/link";

type Props = {
  post: WPPost;
  excerptField?: string;
};

export default function PostCard({ post, excerptField = "works-text" }: Props) {
  const title = post.title.rendered.replace(/&amp;/g, "&").replace(/<[^>]*>/g, "");
  const excerpt = post.acf?.[excerptField] ?? "";

  return (
    <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
      {/* サムネイル */}
      <div className="aspect-[16/10] overflow-hidden rounded-tl-xl rounded-tr-xl mb-4 bg-gray-100">
        {post.featured_media_url ? (
          <img
            src={post.featured_media_url}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-20 text-xs tracking-widest rounded-tl-xl rounded-tr-xl">
            NO IMAGE
          </div>
        )}
      </div>

      {/* テキスト */}
      <h4 className="font-bold text-2xl leading-snug mb-4 px-4">{title}</h4>
      {excerpt && (
        <p className="leading-relaxed line-clamp-3 px-4">{excerpt}</p>
      )}
    </Link>
  );
}