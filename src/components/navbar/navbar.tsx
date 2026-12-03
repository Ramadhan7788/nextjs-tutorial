'use client';

import Link from 'next/link';
import styles from './navbar.module.css';
import { LINKS } from '@/constants/navigation';

const Navbar = () => {
  return (
    <div className={styles.container}>
      <Link href="/" className={styles.logo}>
        <span className={styles.textLogo1}>L</span>
        <span className={styles.textLogo2}>Q</span>
      </Link>
      <div className={styles.links}>
        {LINKS.map((link) => (
          <Link key={link.id} href={link.url} className={styles.link}>
            {link.title}
          </Link>
        ))}
        <button
          className={styles.button}
          onClick={() => console.log('logout!!')}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
