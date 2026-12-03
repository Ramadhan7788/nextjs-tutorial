'use client';

import styles from './DarkModeToggle.module.css';
import { useTheme } from '@/context/ThemeContext';

const DarkModeToggle = () => {
  const { toggle, mode } = useTheme();
  return (
    <button
      type="button"
      className={styles.container}
      onClick={toggle}
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
    >
      <div className={styles.icon}>🌙</div>
      <div className={styles.icon}>☀️</div>
      <div
        className={styles.ball}
        style={mode === 'light' ? { left: '2px' } : { right: '2px' }}
      />
    </button>
  );
};

export default DarkModeToggle;
