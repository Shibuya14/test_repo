import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="container" style={{ textAlign: 'center' }}>
      <h1>お探しのページは見つかりませんでした</h1>
      <p className="text-muted">URLが間違っているか、ページが移動した可能性があります。</p>
      <Link className="button" href="/">
        トップに戻る
      </Link>
    </div>
  );
}
