import Head from 'next/head';
import Image from 'next/image';
import Layout from '@/components/Layout';
import styles from '@/styles/Home.module.css';

export default function Home({ serverTime, featuredProjects }) {
  return (
    <Layout>
      <Head>
        <title>My Portfolio</title>
        <meta name="description" content="Portfolio showcasing my skills and projects" />
      </Head>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div>
            <h1>Hello, I'm <span className={styles.accent}>Your Name</span></h1>
            <p>Frontend Developer specializing in React and Next.js.</p>
            <p className={styles.meta}>Server time: {serverTime}</p>
          </div>
          <div className={styles.avatarWrap}>
            <Image src="/images/profile.svg" alt="Profile" width={180} height={180} priority />
          </div>
        </div>
      </section>

      <section>
        <h2>Featured Projects</h2>
        <div className={styles.grid}>
          {featuredProjects.map((p) => (
            <a key={p.slug} href={`/projects#${p.slug}`} className={styles.card}>
              <Image src={p.image} alt={p.title} width={400} height={240} />
              <div className={styles.cardBody}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export async function getServerSideProps() {
  // SSR example: data resolved at request time
  const { projects } = await import('@/lib/projects');
  const featuredProjects = projects.slice(0, 3);
  return {
    props: {
      serverTime: new Date().toUTCString(),
      featuredProjects,
    },
  };
}
