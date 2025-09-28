import Link from 'next/link';

import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { StatCard } from '@/components/ui/stat-card';
import { GraphCard } from '@/features/graphs/components/graph-card';
import { mockGraphs, mockProfile } from '@/lib/mock-data';

export default function DashboardGraphsPage() {
  return (
    <div className="container">
      <PageHeader
        title="マイグラフ"
        description="作成したモチベーショングラフの管理画面。公開設定や統計を確認できます。"
        actions={
          <Link className="button" href="/graphs/create">
            新しいグラフを作る
          </Link>
        }
      />

      <Section title="グラフ統計">
        <div className="card-grid">
          <StatCard label="総グラフ数" value={`${mockProfile.totalGraphs}`} trend="先月比 +2" />
          <StatCard label="公開中" value={`${mockProfile.publishedGraphs}`} trend="公開率 75%" />
          <StatCard label="累計いいね" value={`${mockProfile.likes}`} trend="今月 +34" />
          <StatCard label="累計閲覧数" value={`${mockProfile.views.toLocaleString()}`} trend="今月 +1,200PV" />
        </div>
      </Section>

      <Section title="下書き">
        <div className="card stack">
          <p className="text-muted">下書き中のグラフはまだありません。（モック）</p>
          <Link className="button secondary" href="/graphs/create">
            最初のグラフを作成
          </Link>
        </div>
      </Section>

      <Section title="公開中のグラフ">
        <div className="card-grid">
          {mockGraphs.map((graph) => (
            <GraphCard key={graph.id} {...graph} />
          ))}
        </div>
      </Section>
    </div>
  );
}
