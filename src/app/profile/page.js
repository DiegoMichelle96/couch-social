import { fetchCurrentUser } from '@/lib/api';
import styles from './page.module.css';

export default async function ProfilePage() {
  const user = await fetchCurrentUser();

  if (!user) {
    return (
      <main className={styles.page}>
        <section className={styles.container}>
          <p>Unable to load profile.</p>
        </section>
      </main>
    );
  }

  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <main className={styles.page}>
      <section className={styles.container}>
        <div className={styles.card}>
          <img
            src={user.avatarUrl}
            alt={user.username}
            className={styles.avatar}
          />

          <div className={styles.info}>
            <h1 className={styles.name}>{fullName}</h1>
            <p className={styles.username}>@{user.username}</p>
            <p className={styles.bio}>{user.bio}</p>

            <div className={styles.details}>
              <div className={styles.detailItem}>
                <span className={styles.label}>Email</span>
                <span className={styles.value}>{user.email}</span>
              </div>

              <div className={styles.detailItem}>
                <span className={styles.label}>Location</span>
                <span className={styles.value}>{user.location}</span>
              </div>

              <div className={styles.detailItem}>
                <span className={styles.label}>Friends</span>
                <span className={styles.value}>{user.friendCount}</span>
              </div>

              <div className={styles.detailItem}>
                <span className={styles.label}>Posts</span>
                <span className={styles.value}>{user.postCount}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}