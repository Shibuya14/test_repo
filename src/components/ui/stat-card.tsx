import styles from './stat-card.module.css';

type StatCardProps = {
  label: string;
  value: string;
  trend?: string;
};

export function StatCard({ label, value, trend }: StatCardProps) {
  return (
    <div className={`card ${styles.card}`}>
      <p className="text-muted">{label}</p>
      <div className={styles.value}>{value}</div>
      {trend ? <span className={styles.trend}>{trend}</span> : null}
    </div>
  );
}
