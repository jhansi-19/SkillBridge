'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import Card from '@/components/ui/Card';
import Skeleton from '@/components/ui/Skeleton';
import { FiStar } from 'react-icons/fi';
import styles from '../../projects/[id]/page.module.css';

export default function FreelancerProfilePage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get(`/users/${id}`),
      api.get(`/users/${id}/reviews`),
    ]).then(([userRes, reviewsRes]) => {
      setUser(userRes.data.user);
      setReviews(reviewsRes.data.reviews);
    });
  }, [id]);

  if (!user) return <div className={styles.page}><Skeleton variant="card" /></div>;

  const avatar = user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`;

  return (
    <div className={styles.page}>
      <Card>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <img src={avatar} alt="" style={{ width: 96, height: 96, borderRadius: '50%' }} />
          <div>
            <h1>{user.name}</h1>
            <p style={{ color: 'var(--text-muted)' }}>@{user.username}</p>
            <div className={styles.meta} style={{ marginTop: '0.5rem' }}>
              <FiStar color="var(--warning)" /> {user.ratings?.average?.toFixed(1)} ({user.ratings?.count} reviews)
            </div>
          </div>
        </div>
        {user.bio && <p className={styles.desc} style={{ marginTop: '1.5rem' }}>{user.bio}</p>}
        <div className={styles.tags}>
          {user.skills?.map((s) => <span key={s} className={styles.tag}>{s}</span>)}
        </div>
      </Card>

      {user.portfolio?.length > 0 && (
        <div style={{ marginTop: '2rem' }}>
          <h2>Portfolio</h2>
          <div className={styles.tags} style={{ marginTop: '1rem' }}>
            {user.portfolio.map((p, i) => (
              <Card key={i} style={{ minWidth: 200 }}>
                <strong>{p.title}</strong>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{p.description}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        <h2>Reviews</h2>
        {reviews.map((r) => (
          <Card key={r._id} style={{ marginTop: '1rem' }}>
            <strong>{r.reviewer?.name}</strong> — {'★'.repeat(r.rating)}
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{r.comment}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
