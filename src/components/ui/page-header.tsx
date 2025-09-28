import { type ReactNode } from 'react';

import styles from './page-header.module.css';

type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  badge?: string;
};

export function PageHeader({ title, description, actions, badge }: PageHeaderProps) {
  return (
    <div className={styles.wrapper}>
      <div>
        {badge ? <span className="badge">{badge}</span> : null}
        <h1>{title}</h1>
        {description ? <p className="text-muted">{description}</p> : null}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </div>
  );
}
