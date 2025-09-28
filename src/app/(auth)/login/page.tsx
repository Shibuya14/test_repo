import Link from 'next/link';

import { PageHeader } from '@/components/ui/page-header';

export default function LoginPage() {
  return (
    <div className="container" style={{ maxWidth: 640 }}>
      <PageHeader
        title="ログイン"
        description="MotivationGraphにサインインしてモチベーションストーリーを共有しましょう。"
      />

      <div className="card stack">
        <button className="button" type="button">
          GitHubでログイン（モック）
        </button>
        <button className="button" type="button">
          Googleでログイン（モック）
        </button>
        <div style={{ textAlign: 'center', color: '#64748b' }}>または</div>
        <form className="stack">
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#475569' }}>
            <span>メールアドレス</span>
            <input name="email" placeholder="you@example.com" type="email" />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#475569' }}>
            <span>パスワード</span>
            <input name="password" placeholder="••••••••" type="password" />
          </label>
          <button className="button" type="submit">
            ログイン（モック）
          </button>
        </form>
        <p style={{ color: '#475569' }}>
          アカウントをお持ちでない方は <Link href="/register">新規登録</Link>
        </p>
      </div>
    </div>
  );
}
