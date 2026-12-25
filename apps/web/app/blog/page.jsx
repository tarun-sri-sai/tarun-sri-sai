import Link from "next/link";
import { getRecentBlogsCached } from "@/lib/db/blog";
import ListingPageHeader from "@/components/ListingPageHeader/ListingPageHeader";

export const revalidate = 86400;

export const metadata = {
  title: "Tarun Sri Sai - Blog",
  description:
    "Welcome to my blog! I write about software, take it or leave it.",
};

const BlogPage = async () => {
  const recentBlogsResult = await getRecentBlogsCached();
  const columnMap = Object.fromEntries(
    recentBlogsResult.columns.map((v, i) => [v, i]),
  );

  return (
    <div className="content-container">
      <ListingPageHeader heading={"Welcome to my blog!"} />
      <main className="content">
        <section>
          <h2>Recent</h2>

          <ul>
            {[...recentBlogsResult.rows]
              .sort(
                (a, b) =>
                  b[columnMap["created_at"]] - a[columnMap["created_at"]],
              )
              .map((r) => (
                <li key={r[columnMap["slug"]]}>
                  <Link href={`/blog/${r[columnMap["slug"]]}`}>
                    {r[columnMap["title"]]}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default BlogPage;
