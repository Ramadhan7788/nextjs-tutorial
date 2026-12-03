import React from 'react';
import styles from './page.module.css';
import Image from 'next/image';

const page = () => {
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.info}>
          <h1 className={styles.title}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </h1>
          <p className={styles.desc}>
            lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            quod. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Quisquam, quod.
          </p>
          <div className={styles.author}>
            <Image
              src="https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt=""
              width={40}
              height={40}
              className={styles.avatar}
            />
            <span className={styles.username}>Fulan</span>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <Image
            src="https://images.pexels.com/photos/39662097/pexels-photo-39662097.jpeg"
            alt=""
            fill={true}
            className={styles.image}
          />
        </div>
      </div>
      <div className={styles.content}>
        <p className={styles.text}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere fugiat
          fuga molestias ipsam perspiciatis quisquam pariatur adipisci cum velit
          rem atque, illo expedita nam enim iste minima, quas, recusandae
          possimus?
          <br />
          <br />
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere fugiat
          fuga molestias ipsam perspiciatis quisquam pariatur adipisci cum velit
          rem atque, illo expedita nam enim iste minima, quas, recusandae
          possimus?
          <br />
          <br />
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere fugiat
          fuga molestias ipsam perspiciatis quisquam pariatur adipisci cum velit
          rem atque, illo expedita nam enim iste minima, quas, recusandae
          possimus?
        </p>
      </div>
    </div>
  );
};

export default page;
