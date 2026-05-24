'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import FreelancerCard from '@/components/freelancers/FreelancerCard';
import Skeleton from '@/components/ui/Skeleton';
import styles from '../projects/page.module.css';

export default function FreelancersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/users/freelancers', { params: { search } }).then(({ data }) => {
      setUsers(data.users);
      setLoading(false);
    });
  }, [search]);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Explore Freelancers</h1>
      <div className={styles.filters}>
        <input
          className={styles.filterInput}
          placeholder="Search by name, skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {loading ? (
        <div className={styles.grid}>
          {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} variant="card" />)}
        </div>
      ) : (
        <div className={styles.grid}>
          {users.map((u) => <FreelancerCard key={u._id} user={u} />)}
        </div>
      )}
    </div>
  );
}
