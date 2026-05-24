'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import api from '@/lib/api';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useToastStore } from '@/store/toastStore';
import styles from '../page.module.css';

export default function CreateProjectPage() {
  const { register, handleSubmit } = useForm();
  const addToast = useToastStore((s) => s.addToast);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const skills = data.skills?.split(',').map((s) => s.trim()).filter(Boolean) || [];
      const { data: res } = await api.post('/projects', {
        ...data,
        budget: parseFloat(data.budget),
        skillsRequired: skills,
        status: data.publish ? 'open' : 'draft',
      });
      if (data.publish) {
        await api.post(`/projects/${res.project._id}/publish`);
      }
      addToast('Project created!', 'success');
      router.push(`/projects/${res.project._id}`);
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to create', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute roles={['client', 'admin']}>
      <div className={styles.page}>
        <h1 className={styles.title}>Post a Project</h1>
        <Card style={{ maxWidth: 640 }}>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Input label="Title" {...register('title', { required: true })} />
            <Input label="Description" textarea {...register('description', { required: true })} />
            <Input label="Budget ($)" type="number" {...register('budget', { required: true })} />
            <Input label="Category" {...register('category')} placeholder="web-development" />
            <Input label="Skills (comma separated)" {...register('skills')} />
            <Input label="Deadline" type="date" {...register('deadline')} />
            <input type="hidden" {...register('publish')} value="true" />
            <Button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Publish Project'}</Button>
          </form>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
