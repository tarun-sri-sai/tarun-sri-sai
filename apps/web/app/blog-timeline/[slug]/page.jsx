import ListingPageHeader from "@/components/ListingPageHeader/ListingPageHeader";
import Link from "next/link";
import { getBlogHistoryCached } from "@/lib/db/blog-history";
import {
  formatAbsoluteDate,
  formatRelativeDate,
  toIsoString,
} from "@/lib/date";

export const revalidate = 86400;

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;

  return {
    title: `Blog Timeline: ${slug}`,
  };
};

const BlogTimelineSlugPage = async ({ params }) => {
  const { slug } = await params;

  const historyResult = await getBlogHistoryCached(slug);
  const columnMap = Object.fromEntries(
    historyResult.columns.map((v, i) => [v, i]),
  );

  return (
    <div className="content-container">
      <ListingPageHeader heading={`${slug}`} />
      <main className="content">
        <section>
          <h2>Revisions</h2>

          <ul>
            {[...historyResult.rows]
              .sort(
                (a, b) =>
                  new Date(b[columnMap["created_at"]] * 1000) -
                  new Date(a[columnMap["created_at"]] * 1000),
              )
              .map((r) => {
                const createdAt = r[columnMap["created_at"]];

                return (
                  <li key={createdAt}>
                    <Link href={`/blog-timeline/${slug}/${createdAt}`}>
                      <time
                        dateTime={toIsoString(createdAt)}
                        title={formatAbsoluteDate(createdAt)}
                      >
                        {formatRelativeDate(createdAt)}
                      </time>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default BlogTimelineSlugPage;
