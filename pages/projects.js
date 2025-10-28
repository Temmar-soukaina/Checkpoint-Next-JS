import Head from 'next/head';
import Layout from '@/components/Layout';
import ProjectCard from '@/components/ProjectCard';
import styles from '@/styles/Home.module.css';

export default function Projects() {
  const { projects } = require('@/lib/projects');
  return (
    <Layout>
      <Head>
        <title>Projects - My Portfolio</title>
      </Head>
      <h1>Projects</h1>
      <div className={styles.grid}>
        {projects.map((p) => (
          <div id={p.slug} key={p.slug}>
            <ProjectCard project={p} />
          </div>
        ))}
      </div>
    </Layout>
  );
}
