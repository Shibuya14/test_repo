import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { GraphEditor } from '@/features/graphs/components/graph-editor';

export default function GraphCreatePage() {
  return (
    <div className="container">
      <PageHeader
        title="モチベーショングラフを作成"
        description="年次でモチベーションスコアを入力し、転機となった出来事をストーリーとして記録できます。"
        actions={<button className="button">下書きを保存（モック）</button>}
      />

      <Section title="グラフ基本情報">
        <div className="card stack">
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#475569' }}>
            <span>タイトル</span>
            <input name="title" placeholder="例: フロントエンドリードに至るまで" />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#475569' }}>
            <span>説明</span>
            <textarea name="description" placeholder="キャリアの背景や学びを記載" rows={3} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#475569' }}>
            <span>タグ</span>
            <input name="tags" placeholder="例: フロントエンド, PdM, キャリアチェンジ" />
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <input id="isPublic" type="checkbox" />
            <label htmlFor="isPublic" style={{ color: '#475569' }}>
              公開する（モック）
            </label>
          </div>
        </div>
      </Section>

      <Section title="データポイント編集" description="モチベーションスコアと詳細説明を入力しましょう。">
        <GraphEditor />
      </Section>

      <div style={{ display: 'flex', justify-content: 'flex-end', gap: '1rem' }}>
        <button className="button secondary" type="button">
          下書き保存（モック）
        </button>
        <button className="button" type="button">
          公開する（モック）
        </button>
      </div>
    </div>
  );
}
