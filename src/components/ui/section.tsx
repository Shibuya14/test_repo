import styles from './section.module.css';

type SectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
};

export function Section({ title, description, children, action }: SectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <h2>{title}</h2>
          {description ? <p className="text-muted">{description}</p> : null}
        </div>
        {action ? <div>{action}</div> : null}
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
