import Image from "next/image";
import NavBar from "@/components/NavBar/NavBar";
import Header from "@/components/Header/Header";
import Tags from "@/components/Tags/Tags";
import { getEmailCached } from "@/lib/db/blog";

const BlogPostHeader = async ({ heading, tags }) => {
  const emailResult = await getEmailCached();

  return (
    <Header>
      <NavBar />
      <h1>{heading}</h1>
      <Tags tags={tags} />
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <Image
            src="/favicon.ico"
            alt="Profile picture"
            width={32}
            height={32}
            loading="eager"
          />
          <a href={`mailto:${emailResult}`}>Tarun Sri Sai</a>
        </div>
        <p
          className={styles.lastEdited}
        >{`Last edited on: ${new Date(createdAt * 1000)}`}</p>
      </div>
    </Header>
  );
};

export default BlogPostHeader;
