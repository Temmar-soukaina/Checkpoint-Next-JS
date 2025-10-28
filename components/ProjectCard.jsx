import Image from 'next/image';
import styles from '@/styles/ProjectCard.module.css';

export default function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <Image src={project.image} alt={project.title} width={480} height={270} />
      <div className={styles.body}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className={styles.meta}>
          <span>{project.tech.join(' · ')}</span>
          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className={styles.link}>
              View project →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
