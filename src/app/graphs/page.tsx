import { GraphCard } from '@/features/graphs/components/graph-card';
import { mockGraphs } from '@/lib/mock-data';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';

const filters = [
  { label: '全て', value: 'all' },
  { label: 'フロントエンド', value: 'frontend' },
  { label: 'バックエンド', value: 'backend' },
  { label: 'インフラ', value: 'infra' },
  { label: 'PdM', value: 'pdm' }
];

export default function GraphListPage() {
  return (
    <div className="container">
      <PageHeader
        description="公開されたモチベーショングラフを検索。職種や経験年数で絞り込み可能です。（モックデータ）"
        title="公開グラフ一覧"
      />

      <Section title="フィルタリング" description="職種・経験年数・年収帯などで絞り込みが可能になる予定です。">
        <div className="row">
          {filters.map((filter) => (
            <button key={filter.value} className="button secondary" type="button">
              {filter.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="みんなのモチベーショングラフ">
        <div className="card-grid">
          {mockGraphs.map((graph) => (
            <GraphCard key={graph.id} {...graph} />
          ))}
        </div>
      </Section>
    </div>
  );
}
