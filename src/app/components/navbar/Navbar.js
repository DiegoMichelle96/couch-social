import Link from 'next/link';
import styles from './navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.content}>
        <Link href='/' className={styles.logo}>
          Couch Social
        </Link>

        <nav className={styles.actions}>
          <Link href='/profile' className={styles.profileButton}>
            Profile
          </Link>
        </nav>
      </div>
    </header>
  );
}