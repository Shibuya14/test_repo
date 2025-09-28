import styles from './graph-timeline.module.css';

type TimelineItem = {
  phase: string;
  period: string;
  description: string;
  score: number;
};

type GraphTimelineProps = {
  items: TimelineItem[];
};

export function GraphTimeline({ items }: GraphTimelineProps) {
  return (
    <ol className={styles.timeline}>
      {items.map((item) => (
        <li key={item.phase} className={styles.item}>
          <div className={styles.marker} aria-hidden />
          <div className={styles.content}>
            <header>
              <h3>
                {item.phase} <span>{item.period}</span>
              </h3>
              <span className="badge">モチベーション {item.score}/10</span>
            </header>
            <p>{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
