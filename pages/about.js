import Head from 'next/head';
import Layout from '@/components/Layout';

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About - My Portfolio</title>
      </Head>
      <h1>About Me</h1>
      <p>
        I'm a developer who enjoys building fast, accessible web apps with React and Next.js. I focus on clean
        architecture, reusable components, and great UX.
      </p>
    </Layout>
  );
}
