import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { GraphEditor } from '@/features/graphs/components/graph-editor';
import { mockGraphs } from '@/lib/mock-data';

export default function GraphEditPage({ params }: { params: { id: string } }) {
  const graph = mockGraphs.find((item) => item.id === params.id);

  return (
    <div className="container">
      <PageHeader
        title={`グラフを編集: ${graph?.title ?? params.id}`}
        description="既存のモチベーショングラフを更新します。保存・公開処理はモックです。"
        actions={<button className="button">変更を保存（モック）</button>}
      />

      <Section title="グラフ内容">
        <GraphEditor />
      </Section>
    </div>
  );
}
