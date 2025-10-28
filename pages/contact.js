import Head from 'next/head';
import Layout from '@/components/Layout';

export default function Contact() {
  return (
    <Layout>
      <Head>
        <title>Contact - My Portfolio</title>
      </Head>
      <h1>Contact</h1>
      <p>Feel free to reach out via any of the platforms below:</p>
      <ul>
        <li>Email: <a href="mailto:you@example.com">you@example.com</a></li>
        <li>GitHub: <a href="https://github.com/yourhandle" target="_blank" rel="noreferrer">@yourhandle</a></li>
        <li>LinkedIn: <a href="https://www.linkedin.com/in/yourhandle/" target="_blank" rel="noreferrer">yourhandle</a></li>
      </ul>
    </Layout>
  );
}
