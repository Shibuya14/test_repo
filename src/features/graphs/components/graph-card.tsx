'use client';

import Link from 'next/link';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import styles from './graph-card.module.css';

export type MotivationPoint = {
  year: number;
  score: number;
};

type GraphCardProps = {
  id: string;
  title: string;
  author: string;
  description: string;
  points: MotivationPoint[];
  tags?: string[];
};

export function GraphCard({ id, title, author, description, points, tags }: GraphCardProps) {
  return (
    <Link className={`card ${styles.card}`} href={`/graphs/${id}`}>
      <div className={styles.header}>
        <div>
          <h3>{title}</h3>
          <p className="text-muted">{description}</p>
        </div>
        <span className="badge">{author}</span>
      </div>

      <div className={styles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={points}>
            <defs>
              <linearGradient id={`color-${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="#cbd5f5" />
            <XAxis dataKey="year" tick={{ fill: '#475569' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 10]} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 16, border: 'none', boxShadow: '0 12px 32px rgba(15, 23, 42, 0.15)' }} />
            <Area dataKey="score" stroke="#6366f1" fillOpacity={1} fill={`url(#color-${id})`} type="monotone" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {tags ? (
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className="badge">
              #{tag}
            </span>
          ))}
        </div>
      ) : null}
    </Link>
  );
}
