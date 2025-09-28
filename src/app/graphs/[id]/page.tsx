import { notFound } from 'next/navigation';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { GraphTimeline } from '@/features/graphs/components/graph-timeline';
import { mockGraphs, motivationTimeline } from '@/lib/mock-data';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';

export default function GraphDetailPage({ params }: { params: { id: string } }) {
  const graph = mockGraphs.find((item) => item.id === params.id);

  if (!graph) {
    notFound();
  }

  return (
    <div className="container">
      <PageHeader
        badge={graph.tags[0]}
        description={graph.description}
        title={graph.title}
        actions={<button className="button">いいね（モック）</button>}
      />

      <Section title="モチベーショングラフ" description="年次ごとのモチベーション推移を確認できます。">
        <div className="card" style={{ height: 360 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={graph.points}>
              <defs>
                <linearGradient id={`detail-${graph.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#cbd5f5" />
              <XAxis dataKey="year" tick={{ fill: '#475569' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 10]} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 16, border: 'none', boxShadow: '0 12px 32px rgba(15, 23, 42, 0.15)' }} />
              <Area dataKey="score" stroke="#ea580c" fillOpacity={1} fill={`url(#detail-${graph.id})`} type="monotone" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Section>

      <Section title="詳細ストーリー" description="タイムラインでキャリアの転機とモチベーションの変化を追体験できます。">
        <GraphTimeline items={motivationTimeline} />
      </Section>

      <Section title="作者情報">
        <div className="card">
          <h3>{graph.author}</h3>
          <div className="row">
            <span className="badge">職種: {graph.role}</span>
            <span className="badge">経験年数: {graph.experience}年</span>
            <span className="badge">年収帯: {graph.income}</span>
          </div>
          <p className="text-muted">公開グラフ {graph.views.toLocaleString()}PV / いいね {graph.likes}</p>
        </div>
      </Section>
    </div>
  );
}
