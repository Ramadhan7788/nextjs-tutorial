import React, { Suspense } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import Image from 'next/image';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const getData = async (): Promise<Post[]> => {
  const data = await fetch('https://jsonplaceholder.typicode.com/posts');

  if (!data.ok) {
    throw new Error('Failed to fetch posts');
  }

  return data.json();
};

const BlogPosts = async () => {
  const posts = await getData();

  return (
    <div className={styles.mainContainer}>
      {posts.map((post: Post) => (
        <Link
          className={styles.container}
          href={`blog/${post.id}`}
          key={post.id}
        >
          <div className={styles.imgContainer}>
            <Image
              src="https://images.pexels.com/photos/40352622/pexels-photo-40352622.jpeg"
              alt="image"
              width={400}
              height={250}
              className={styles.img}
              priority
            />
          </div>
          <div className={styles.content}>
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.desc}>{post.body}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default function Blog() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BlogPosts />
    </Suspense>
  );
}
