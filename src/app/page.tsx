import Link from 'next/link';

import { GraphCard } from '@/features/graphs/components/graph-card';
import { mockGraphs } from '@/lib/mock-data';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';

const featureHighlights = [
  {
    title: 'モチベーションの可視化',
    description: 'キャリアの転機ごとにモチベーション推移を記録し、自分だけのグラフを作成。',
    action: 'グラフ作成'
  },
  {
    title: '同世代・同職種のリアルな声',
    description: '職種や年収帯でフィルタリングして、自分に近いロールモデルのグラフを探索。',
    action: 'グラフ一覧'
  },
  {
    title: '学びを共有しよう',
    description: 'キャリアの山と谷をストーリーとともに公開し、エンジニア同士で刺激し合う。',
    action: 'アウトプット'
  }
];

export default function HomePage() {
  return (
    <div className="container">
      <PageHeader
        badge="New"
        description="エンジニアのキャリアをモチベーショングラフで可視化。リアルなストーリーから新しい学びを得ましょう。"
        title="次のキャリアの一歩を描こう"
        actions={
          <div className="row">
            <Link className="button" href="/graphs/create">
              無料ではじめる
            </Link>
            <Link className="button secondary" href="/login">
              ログイン
            </Link>
          </div>
        }
      />

      <Section
        description="公開中の人気モチベーショングラフから、キャリアの変遷と学びをのぞいてみましょう。"
        title="注目のストーリー"
        action={
          <Link className="button secondary" href="/graphs">
            すべて見る
          </Link>
        }
      >
        <div className="card-grid">
          {mockGraphs.map((graph) => (
            <GraphCard key={graph.id} {...graph} />
          ))}
        </div>
      </Section>

      <Section description="MotivationGraphが提供する体験。モチベーションを軸にキャリアをアップデート。" title="プロダクトの特徴">
        <div className="card-grid">
          {featureHighlights.map((feature) => (
            <div key={feature.title} className="card">
              <span className="badge">{feature.action}</span>
              <h3>{feature.title}</h3>
              <p className="text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
