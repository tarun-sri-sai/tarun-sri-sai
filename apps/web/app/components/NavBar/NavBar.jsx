"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getFeedForPath } from "@/feeds/feeds";
import styles from "./NavBar.module.css";

const NavBar = () => {
  const pathname = usePathname();
  const feedHref = getFeedForPath(pathname);
  const showBlogTimeline = (
    pathname === "/blog" ||
    pathname.startsWith("/blog/") ||
    pathname === "/blog-timeline" ||
    pathname.startsWith("/blog-timeline/")
  )

  return (
    <nav className={`navbar ${styles.navbar}`}>
      <div className={styles.navLinks}>
        <Link href="/">Home</Link>
        <Link href="/blog">Blog</Link>
        {showBlogTimeline && <Link href="/blog-timeline">Blog Timeline</Link>}
        {feedHref && <a href={feedHref}>RSS</a>}
      </div>
    </nav>
  );
};

export default NavBar;
