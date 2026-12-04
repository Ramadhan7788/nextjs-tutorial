import { notFound } from 'next/navigation';
import { getPostById } from '@/utils/postService';
import { connection } from 'next/server';
import { Suspense } from 'react';
import styles from './page.module.css';
import Image from 'next/image';
import { Metadata } from 'next';

interface BlogPostPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  await connection();

  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.',
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      images: post.image ? [{ url: post.image, alt: post.title }] : [],
    },
  };
}

export async function BlogPost({ params }: BlogPostPageProps) {
  await connection();

  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.info}>
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.desc}>{post.description}</p>
          <div className={styles.author}>
            <Image
              src={post.image}
              alt={post.title}
              width={40}
              height={40}
              className={styles.avatar}
            />
            <span className={styles.username}>{post.username}</span>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <Image
            src={post.image}
            alt={post.title}
            fill
            className={styles.image}
          />
        </div>
      </div>
      <div className={styles.content}>
        <p className={styles.text}>{post.content}</p>
      </div>
    </div>
  );
}

export default function BlogPostPage(props: BlogPostPageProps) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BlogPost {...props} />
    </Suspense>
  );
}
