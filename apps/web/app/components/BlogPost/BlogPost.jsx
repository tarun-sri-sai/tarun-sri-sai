import BlogPostHeader from "@/components/BlogPostHeader/BlogPostHeader";
import styles from "./BlogPost.module.css";

const BlogPost = async ({ heading, tags, content, createdAt }) => {
  return (
    <div className={`content-container ${styles.post}`}>
      <div className="content">
        <BlogPostHeader heading={heading} tags={tags} createdAt={createdAt} />
        <main dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  );
};

export default BlogPost;
