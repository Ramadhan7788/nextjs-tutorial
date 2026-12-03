import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import Image from 'next/image';
import { ITEMS } from '@/constants/data';
import Button from '@/components/button/button';

type CategoryKey = keyof typeof ITEMS;

const getData = (category: string) => {
  const data = ITEMS[category as CategoryKey];

  console.log('category:', category);
  console.log('data:', data);

  if (!data) {
    notFound();
  }

  return data;
};

async function CategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const data = getData(category);

  return (
    <div className={styles.container}>
      <h1 className={styles.catTitle}>{category}</h1>

      {data.map((item) => (
        <div className={styles.item} key={item.id}>
          <div className={styles.content}>
            <h1 className={styles.title}>{item.title}</h1>
            <p className={styles.desc}>{item.desc}</p>
            <Button text="See More" url="#" />
          </div>
          <div className={styles.imgContainer}>
            <Image className={styles.img} fill={true} src={item.image} alt="" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PortfolioCategory({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}
