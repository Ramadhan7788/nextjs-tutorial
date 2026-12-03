import styles from './button.module.css';
import Link from 'next/link';

interface ButtonProps {
  text: string;
  url: string;
}

/** A button component that links to a URL */
const Button = ({ text, url }: ButtonProps) => {
  return (
    <Link href={url} className={styles.button}>
      {text}
    </Link>
  );
};

export default Button;
