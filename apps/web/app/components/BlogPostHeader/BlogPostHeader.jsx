import Image from "next/image";
import NavBar from "@/components/NavBar/NavBar";
import Header from "@/components/Header/Header";
import Tags from "@/components/Tags/Tags";
import { getEmailCached } from "@/lib/db/blog";
import {
  formatAbsoluteDate,
  formatRelativeDate,
  toIsoString,
} from "@/lib/date";
import styles from "./BlogPostHeader.module.css";

const BlogPostHeader = async ({ heading, tags, createdAt }) => {
  const emailResult = await getEmailCached();

  return (
    <>
      <Header>
        <NavBar />
        <h1>{heading}</h1>
        <Tags tags={tags} />
      </Header>
      <div className={`${styles.postMetaGlobal} ${styles.postMetaCommon}`}>
        <span className={styles.postMetaCommon}>
          <Image
            src="/favicon.ico"
            alt="Profile picture"
            width={32}
            height={32}
            priority
          />
          <a href={`mailto:${emailResult}`}>Tarun Sri Sai</a>
        </span>
        <span className={styles.lastEdited}>
          Last edited{" "}
          <time
            dateTime={toIsoString(createdAt)}
            title={formatAbsoluteDate(createdAt)}
          >
            {formatRelativeDate(createdAt)}
          </time>
        </span>
      </div>
    </>
  );
};

export default BlogPostHeader;
