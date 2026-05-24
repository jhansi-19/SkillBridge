'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { useToastStore } from '@/store/toastStore';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Skeleton from '@/components/ui/Skeleton';
import styles from './page.module.css';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const user = useAuthStore((s) => s.user);
  const addToast = useToastStore((s) => s.addToast);
  const router = useRouter();
  const [project, setProject] = useState(null);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit } = useForm();

  useEffect(() => {
    Promise.all([
      api.get(`/projects/${id}`),
      user ? api.get(`/projects/${id}/bids`).catch(() => ({ data: { bids: [] } })) : null,
    ]).then(([projRes, bidsRes]) => {
      setProject(projRes.data.project);
      if (bidsRes) setBids(bidsRes.data.bids || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id, user]);

  const onBid = async (data) => {
    try {
      await api.post(`/projects/${id}/bids`, {
        amount: parseFloat(data.amount),
        proposal: data.proposal,
        estimatedDelivery: parseInt(data.estimatedDelivery, 10),
      });
      addToast('Bid submitted!', 'success');
    } catch (err) {
      addToast(err.response?.data?.message || 'Bid failed', 'error');
    }
  };

  const hire = async (bidId) => {
    try {
      await api.post(`/projects/${id}/hire`, { bidId });
      addToast('Freelancer hired!', 'success');
      router.refresh();
    } catch (err) {
      addToast(err.response?.data?.message || 'Hire failed', 'error');
    }
  };

  const fund = async () => {
    try {
      await api.post(`/payments/${id}/fund`, { amount: project.budget });
      addToast('Project funded (mock escrow)', 'success');
    } catch (err) {
      addToast(err.response?.data?.message || 'Funding failed', 'error');
    }
  };

  if (loading) return <div className={styles.page}><Skeleton variant="title" /><Skeleton variant="card" /></div>;
  if (!project) return <div className={styles.page}>Project not found</div>;

  const clientId = project.client?._id || project.client;
  const isClient = user?._id === clientId?.toString?.() || user?._id === clientId;
  const isStudent = user?.role === 'student';

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.main}>
          <h1>{project.title}</h1>
          <div className={styles.meta}>
            <span className={styles.budget}>${project.budget?.toLocaleString()}</span>
            <span>{project.category?.replace('-', ' ')}</span>
            <span>Status: {project.status}</span>
          </div>
          <p className={styles.desc}>{project.description}</p>
          <div className={styles.tags}>
            {project.skillsRequired?.map((s) => <span key={s} className={styles.tag}>{s}</span>)}
          </div>

          {isClient && bids.length > 0 && (
            <div className={styles.bids}>
              <h2>Bids ({bids.length})</h2>
              {bids.map((bid) => (
                <div key={bid._id} className={styles.bidItem}>
                  <strong>{bid.freelancer?.name}</strong> — ${bid.amount} — {bid.estimatedDelivery} days
                  <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>{bid.proposal}</p>
                  {bid.status === 'pending' && project.status === 'open' && (
                    <Button size="sm" onClick={() => hire(bid._id)} style={{ marginTop: '0.75rem' }}>
                      Hire
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.sidebar}>
          {isStudent && project.status === 'open' && (
            <Card>
              <h3 style={{ marginBottom: '1rem' }}>Submit Proposal</h3>
              <form className={styles.bidForm} onSubmit={handleSubmit(onBid)}>
                <Input label="Bid Amount ($)" type="number" {...register('amount', { required: true })} />
                <Input label="Delivery (days)" type="number" {...register('estimatedDelivery', { required: true })} />
                <Input label="Cover Letter" textarea {...register('proposal', { required: true })} />
                <Button type="submit" full>Submit Bid</Button>
              </form>
            </Card>
          )}
          {isClient && project.status === 'in_progress' && (
            <Card>
              <h3>Escrow</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.5rem 0' }}>
                Funded: ${project.escrow?.fundedAmount || 0} / ${project.budget}
              </p>
              <Button full onClick={fund}>Fund Project (Mock)</Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
