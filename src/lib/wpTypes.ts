export const WP_BASE = "https://wp.yurumami.com";

export type WPPost = {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  date: string;
  link: string;
  featured_media: number;
  featured_media_url?: string;
  acf: Record<string, string>;
};

type WPMediaResponse = {
  source_url: string;
};

export async function fetchFeaturedImageUrl(mediaId: number): Promise<string | null> {
  if (!mediaId) return null;
  try {
    const res = await fetch(`${WP_BASE}/wp-json/wp/v2/media/${mediaId}?_fields=source_url`);
    if (!res.ok) return null;
    const data: WPMediaResponse = await res.json();
    return data.source_url ?? null;
  } catch {
    return null;
  }
}

export async function fetchPostsByCategory(categoryId: number, perPage = 3): Promise<WPPost[]> {
  const res = await fetch(`${WP_BASE}/wp-json/wp/v2/posts?_fields=id,slug,title,link,featured_media,acf,date&per_page=${perPage}&categories=${categoryId}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("fetch failed");
  const posts: WPPost[] = await res.json();

  return Promise.all(
    posts.map(async (post) => {
      const imgUrl = await fetchFeaturedImageUrl(post.featured_media);
      return { ...post, featured_media_url: imgUrl ?? undefined };
    }),
  );
}
