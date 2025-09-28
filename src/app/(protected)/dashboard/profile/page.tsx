import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { ProfileForm } from '@/features/profile/components/profile-form';
import { mockProfile } from '@/lib/mock-data';

export default function DashboardProfilePage() {
  return (
    <div className="container" style={{ maxWidth: 800 }}>
      <PageHeader
        title="プロフィール編集"
        description="公開プロフィールを編集し、他のエンジニアがあなたを見つけやすくしましょう。"
      />

      <Section title="現在のプロフィール">
        <div className="card stack">
          <h3>{mockProfile.username}</h3>
          <div className="row">
            <span className="badge">職種: {mockProfile.role}</span>
            <span className="badge">経験: {mockProfile.experience}</span>
            <span className="badge">年収帯: {mockProfile.income}</span>
          </div>
        </div>
      </Section>

      <Section title="プロフィールを更新">
        <div className="card">
          <ProfileForm />
        </div>
      </Section>
    </div>
  );
}
