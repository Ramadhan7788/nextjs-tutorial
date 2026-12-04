import { Suspense } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import Image from 'next/image';

interface Post {
  _id: string;
  title: string;
  description: string;
  image: string;
  content: string;
  username: string;
}

export const metadata = {
  title: 'Blog',
  description: 'Explore our latest blog posts.',
};

const getData = async (): Promise<Post[]> => {
  const data = await fetch('http://localhost:3000/api/posts');

  if (!data.ok) {
    throw new Error(`Failed to fetch data: ${data.status} ${data.statusText}`);
  }

  return data.json();
};

const BlogPosts = async () => {
  const posts = await getData();
  console.log(posts);

  return (
    <div className={styles.mainContainer}>
      {posts.map((post: Post) => (
        <Link
          className={styles.container}
          href={`/blog/${post._id}`}
          key={post._id}
        >
          <div className={styles.imgContainer}>
            <Image
              src={post.image}
              alt="image"
              width={400}
              height={250}
              className={styles.img}
              priority
            />
          </div>
          <div className={styles.content}>
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.desc}>{post.description}</p>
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
