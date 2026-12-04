import styles from './page.module.css';
import Link from 'next/link';
import { CATEGORIES } from '@/constants/navigation';

/** Represents a category in the portfolio. */
interface Category {
  id: number;
  title: string;
  url: string;
}

export const metadata = {
  title: 'Portfolio',
  description: 'Explore our portfolio categories.',
};

/** Renders the Portfolio page with a list of categories. */
const Portfolio = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.selectTitle}>Choose a Category</h1>
      <div className={styles.items}>
        {CATEGORIES.map((category: Category) => (
          <Link
            key={category.id}
            href={`/portfolio/${category.url}`}
            className={styles.item}
          >
            <span className={styles.title}>{category.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
