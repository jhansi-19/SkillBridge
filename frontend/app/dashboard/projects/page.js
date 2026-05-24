'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import styles from '../layout.module.css';

export default function MyProjectsPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.get('/projects/my/list').then(({ data }) => setProjects(data.projects));
  }, []);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 className={styles.pageTitle}>My Projects</h1>
        <Link href="/projects/create"><Button>Post New</Button></Link>
      </div>
      {projects.map((p) => (
        <Card key={p._id} style={{ marginBottom: '0.75rem' }}>
          <Link href={`/projects/${p._id}`}><strong>{p.title}</strong></Link>
          <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
            ${p.budget} — {p.status} — {p.hiredFreelancer ? `Hired: ${p.hiredFreelancer.name}` : 'No hire yet'}
          </p>
        </Card>
      ))}
    </>
  );
}
