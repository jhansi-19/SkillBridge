'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiBriefcase, FiMessageCircle, FiShield, FiZap } from 'react-icons/fi';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

const features = [
  { icon: FiBriefcase, title: 'Student-Only Talent', desc: 'Verified student freelancers ready to deliver quality work at competitive rates.' },
  { icon: FiMessageCircle, title: 'Real-Time Collaboration', desc: 'Chat, typing indicators, and instant notifications keep projects moving.' },
  { icon: FiShield, title: 'Escrow Payments', desc: 'Secure milestone-based payments with Stripe-ready architecture.' },
  { icon: FiZap, title: 'Fast Hiring', desc: 'Post projects, receive bids, and hire the perfect match in minutes.' },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <motion.span
            className={styles.badge}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Built for students, by students
          </motion.span>
          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            The freelance marketplace for{' '}
            <span className="gradient-text">ambitious students</span>
          </motion.h1>
          <motion.p
            className={styles.heroDesc}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Connect with clients, bid on projects, collaborate in real-time, and get paid through
            our secure escrow system.
          </motion.p>
          <motion.div
            className={styles.heroCta}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/signup"><Button size="lg">Start Free</Button></Link>
            <Link href="/projects"><Button variant="secondary" size="lg">Browse Projects</Button></Link>
          </motion.div>
        </div>
      </section>

      <section className={styles.stats}>
        {[
          { value: '10K+', label: 'Student Freelancers' },
          { value: '5K+', label: 'Projects Posted' },
          { value: '$2M+', label: 'Paid to Students' },
          { value: '4.9', label: 'Average Rating' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            className={styles.stat}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </motion.div>
        ))}
      </section>

      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Everything you need to succeed</h2>
        <div className={styles.featureGrid}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className={styles.feature}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={styles.featureIcon}><f.icon /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <h2 className={styles.sectionTitle}>Ready to bridge your skills?</h2>
        <Link href="/signup"><Button size="lg">Create Your Account</Button></Link>
      </section>
    </>
  );
}
