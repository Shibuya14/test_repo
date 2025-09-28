'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Sparkles } from 'lucide-react';
import { useState } from 'react';

import styles from './app-shell.module.css';

const navItems = [
  { href: '/', label: 'トップ' },
  { href: '/graphs', label: '公開グラフ' },
  { href: '/dashboard/graphs', label: 'マイグラフ' },
  { href: '/graphs/create', label: 'グラフ作成' }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/">
          <Sparkles size={20} />
          <span>MotivationGraph</span>
        </Link>

        <nav className={styles.nav} data-open={open}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                className={isActive ? styles.navLinkActive : styles.navLink}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link className={`button ${styles.cta}`} href="/login">
            ログイン
          </Link>
        </nav>

        <button
          aria-label="メニューを開閉"
          className={styles.menuButton}
          onClick={() => setOpen((prev) => !prev)}
          type="button"
        >
          <Menu size={20} />
        </button>
      </header>

      <main>{children}</main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} MotivationGraph</p>
        <p>エンジニアのキャリアを共にアップデートしよう</p>
      </footer>
    </div>
  );
}
