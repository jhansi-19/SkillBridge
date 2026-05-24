'use client';

import Link from 'next/link';
import Card from '@/components/ui/Card';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project._id}`}>
      <Card hover className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>{project.title}</h3>
          <span className={styles.budget}>${project.budget?.toLocaleString()}</span>
        </div>
        <p className={styles.desc}>{project.description}</p>
        <div className={styles.tags}>
          {project.skillsRequired?.slice(0, 4).map((skill) => (
            <span key={skill} className={styles.tag}>{skill}</span>
          ))}
        </div>
        <div className={styles.footer}>
          <span>{project.category?.replace('-', ' ')}</span>
          <span className={`${styles.status} ${styles[project.status]}`}>{project.status}</span>
        </div>
      </Card>
    </Link>
  );
}
