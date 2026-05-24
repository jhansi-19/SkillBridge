'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useProjectStore } from '@/store/projectStore';
import { useAuthStore } from '@/store/authStore';
import ProjectCard from '@/components/projects/ProjectCard';
import Button from '@/components/ui/Button';
import Skeleton from '@/components/ui/Skeleton';
import styles from './page.module.css';

export default function ProjectsPage() {
  const { projects, fetchProjects, isLoading } = useProjectStore();
  const user = useAuthStore((s) => s.user);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchProjects({ status: 'open', search, category });
  }, [search, category, fetchProjects]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Browse Projects</h1>
        {user?.role === 'client' && (
          <Link href="/projects/create"><Button>Post Project</Button></Link>
        )}
      </div>

      <div className={styles.filters}>
        <input
          className={styles.filterInput}
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className={styles.filterInput}
          style={{ maxWidth: 200 }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="web-development">Web Development</option>
          <option value="mobile-development">Mobile</option>
          <option value="design">Design</option>
          <option value="writing">Writing</option>
          <option value="marketing">Marketing</option>
          <option value="data-science">Data Science</option>
        </select>
      </div>

      {isLoading ? (
        <div className={styles.grid}>
          {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} variant="card" />)}
        </div>
      ) : projects.length === 0 ? (
        <p className={styles.empty}>No projects found. Check back soon!</p>
      ) : (
        <div className={styles.grid}>
          {projects.map((p) => <ProjectCard key={p._id} project={p} />)}
        </div>
      )}
    </div>
  );
}
