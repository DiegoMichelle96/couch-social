import PostCard from './components/postcard/PostCard';
import { fetchPosts } from '@/lib/api';
import styles from './page.module.css';

export default async function HomePage() {
  const posts = await fetchPosts();

  return (
    <main className={styles.page}>
      <section className={styles.feed}>
        <div className={styles.feedHeader}>
          <h1 className={styles.title}>Friend Feed</h1>
          <p className={styles.subtitle}>See recent updates from your friends.</p>
        </div>

        <div className={styles.postsList}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}