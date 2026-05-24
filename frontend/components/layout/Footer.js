import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <Link href="/" className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
            SkillBridge
          </Link>
          <p>The freelance marketplace built exclusively for students. Connect, collaborate, and grow.</p>
        </div>
        <div className={styles.column}>
          <h4>Platform</h4>
          <Link href="/projects">Browse Projects</Link>
          <Link href="/freelancers">Find Talent</Link>
          <Link href="/signup">Sign Up</Link>
        </div>
        <div className={styles.column}>
          <h4>Resources</h4>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/messages">Messages</Link>
          <Link href="/notifications">Notifications</Link>
        </div>
        <div className={styles.column}>
          <h4>Legal</h4>
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms of Service</Link>
        </div>
      </div>
      <div className={styles.bottom}>
        &copy; {new Date().getFullYear()} SkillBridge. All rights reserved.
      </div>
    </footer>
  );
}
