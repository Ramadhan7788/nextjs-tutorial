import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import styles from './page.module.css';
import Image from 'next/image';
import { ITEMS } from '@/constants/data';
import Button from '@/components/Button/Button';

type CategoryKey = keyof typeof ITEMS;

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

const getData = (category: string) => {
  const data = ITEMS[category as CategoryKey];

  if (!data) {
    notFound();
  }

  return data;
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const data = ITEMS[category as CategoryKey];

  if (!data) {
    return {
      title: 'Category Not Found',
      description: 'The requested portfolio category could not be found.',
    };
  }

  const formattedCategory =
    category.charAt(0).toUpperCase() + category.slice(1);
  const firstImage = data[0]?.image;

  return {
    title: formattedCategory,
    description: `Explore ${formattedCategory.toLowerCase()} projects and work.`,
    openGraph: {
      title: formattedCategory,
      description: `Explore ${formattedCategory.toLowerCase()} projects and work.`,
      type: 'website',
      images: firstImage ? [{ url: firstImage, alt: formattedCategory }] : [],
    },
  };
}

async function CategoryContent({ params }: CategoryPageProps) {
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

export default function PortfolioCategory({ params }: CategoryPageProps) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}
