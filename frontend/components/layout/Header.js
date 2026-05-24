'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiBell, FiMoon, FiSun, FiMenu } from 'react-icons/fi';
import { useAuthStore } from '@/store/authStore';
import { useNotificationStore } from '@/store/notificationStore';
import { useTheme } from '@/providers/ThemeProvider';
import Button from '@/components/ui/Button';
import styles from './Header.module.css';

export default function Header({ onMenuClick }) {
  const { user, isAuthenticated, logout } = useAuthStore();
  const unreadCount = useNotificationStore((s) => s.unreadCount);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>SB</span>
          <span className="gradient-text">SkillBridge</span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/projects" className={styles.navLink}>Browse Projects</Link>
          <Link href="/freelancers" className={styles.navLink}>Find Talent</Link>
          {isAuthenticated && (
            <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
          )}
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconBtn} onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {isAuthenticated ? (
            <>
              <Link href="/notifications" className={styles.iconBtn}>
                <FiBell size={18} />
                {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
              </Link>
              <Link href="/messages" className={styles.navLink}>Messages</Link>
              <Link href="/settings" className={styles.navLink}>{user?.name?.split(' ')[0]}</Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
            </>
          ) : (
            <>
              <Link href="/login"><Button variant="ghost" size="sm">Log in</Button></Link>
              <Link href="/signup"><Button size="sm">Get Started</Button></Link>
            </>
          )}

          {onMenuClick && (
            <button className={`${styles.iconBtn} ${styles.menuBtn}`} onClick={onMenuClick}>
              <FiMenu size={20} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
