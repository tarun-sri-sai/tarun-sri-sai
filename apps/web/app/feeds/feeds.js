// Each entry mirrors a feed route at /feeds/<segments>/rss.xml.
// The RSS nav link is shown only on the exact page /<segments>.
export const feeds = [{ segments: ["blog"] }];

export const getFeedForPath = (pathname) => {
  const pathSegments = pathname.split("/").filter(Boolean);

  const feed = feeds.find(
    ({ segments }) =>
      segments.length === pathSegments.length &&
      segments.every((segment, index) => segment === pathSegments[index]),
  );

  return feed ? `/feeds/${feed.segments.join("/")}/rss.xml` : null;
};
