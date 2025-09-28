'use client';

import Link from 'next/link';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container" style={{ textAlign: 'center' }}>
      <h1>エラーが発生しました</h1>
      <p className="text-muted">{error.message || '予期しないエラーが発生しました。'}</p>
      <div style={{ display: 'flex', justify-content: 'center', gap: '1rem' }}>
        <button className="button" onClick={() => reset()} type="button">
          再試行
        </button>
        <Link className="button secondary" href="/">
          トップに戻る
        </Link>
      </div>
    </div>
  );
}
