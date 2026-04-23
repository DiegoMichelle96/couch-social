import { fetchPostById } from '@/lib/api';
import styles from './page.module.css';

export default async function PostDetailPage({ params }) {
  const { id } = await params;
  const post = await fetchPostById(id);

  if (!post) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <p>Post not found.</p>
        </div>
      </main>
    );
  }

  const { content, createdAt, author } = post;
  const formattedDate = new Date(createdAt).toLocaleDateString();

  return (
    <main className={styles.page}>
      <section className={styles.container}>
        <div className={styles.card}>
          <div className={styles.header}>
            <img
              src={author.avatarUrl}
              alt={author.username}
              className={styles.avatar}
            />

            <div className={styles.userInfo}>
              <span className={styles.name}>
                {author.firstName} {author.lastName}
              </span>
              <span className={styles.username}>@{author.username}</span>
            </div>
          </div>

          <p className={styles.content}>{content}</p>

          <span className={styles.date}>{formattedDate}</span>
        </div>
      </section>
    </main>
  );
}