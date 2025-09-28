import { PageHeader } from '@/components/ui/page-header';
import { ProfileForm } from '@/features/profile/components/profile-form';

export default function ProfileSetupPage() {
  return (
    <div className="container" style={{ maxWidth: 720 }}>
      <PageHeader
        title="プロフィール設定"
        description="経験や現在の状況を入力すると、あなたに近いグラフが見つけやすくなります。"
      />

      <div className="card">
        <ProfileForm />
      </div>
    </div>
  );
}
