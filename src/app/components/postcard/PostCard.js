import Link from 'next/link';
import styles from './postCard.module.css';

export default function PostCard({ post }) {
  const { id, content, createdAt, author } = post;

  const formattedDate = new Date(createdAt).toLocaleDateString();

  return (
    <Link href={`/post/${id}`} className={styles.card}>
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
    </Link>
  );
}