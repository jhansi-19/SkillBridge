'use client';

import Link from 'next/link';
import { FiStar } from 'react-icons/fi';
import Card from '@/components/ui/Card';
import styles from './FreelancerCard.module.css';

export default function FreelancerCard({ user }) {
  const avatar =
    user.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`;

  return (
    <Link href={`/freelancers/${user.username || user._id}`}>
      <Card hover className={styles.card}>
        <img src={avatar} alt={user.name} className={styles.avatar} />
        <div>
          <h3 className={styles.name}>{user.name}</h3>
          <p className={styles.username}>@{user.username}</p>
        </div>
        {user.bio && <p className={styles.bio}>{user.bio}</p>}
        <div className={styles.rating}>
          <FiStar fill="currentColor" />
          {user.ratings?.average?.toFixed(1) || '0.0'} ({user.ratings?.count || 0})
        </div>
        <div className={styles.skills}>
          {user.skills?.slice(0, 4).map((s) => (
            <span key={s} className={styles.skill}>{s}</span>
          ))}
        </div>
      </Card>
    </Link>
  );
}
