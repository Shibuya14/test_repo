import Link from 'next/link';

import { PageHeader } from '@/components/ui/page-header';

export default function RegisterPage() {
  return (
    <div className="container" style={{ maxWidth: 640 }}>
      <PageHeader
        title="新規登録"
        description="まずはアカウントを作成。初回ログイン後にプロフィールを設定してグラフを作成できます。"
      />

      <div className="card stack">
        <button className="button" type="button">
          GitHubで登録（モック）
        </button>
        <button className="button" type="button">
          Googleで登録（モック）
        </button>
        <div style={{ textAlign: 'center', color: '#64748b' }}>または</div>
        <form className="stack">
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#475569' }}>
            <span>メールアドレス</span>
            <input name="email" placeholder="you@example.com" type="email" />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#475569' }}>
            <span>パスワード</span>
            <input name="password" placeholder="安全なパスワード" type="password" />
          </label>
          <button className="button" type="submit">
            アカウントを作成（モック）
          </button>
        </form>
        <p style={{ color: '#475569' }}>
          すでにアカウントをお持ちですか？ <Link href="/login">ログイン</Link>
        </p>
      </div>
    </div>
  );
}
