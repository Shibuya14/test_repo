'use client';

import { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import styles from './graph-editor.module.css';

type EditablePoint = {
  year: number;
  score: number;
  phase: string;
  description: string;
};

const defaultPoints: EditablePoint[] = [
  { year: 2018, score: 4, phase: '駆け出しエンジニア', description: '未経験から独学で学習を開始' },
  { year: 2019, score: 6, phase: '初めての転職', description: 'スタートアップでフロントエンド配属' },
  { year: 2020, score: 7, phase: '技術的な飛躍', description: 'モダンなReactスタックに触れる' },
  { year: 2022, score: 9, phase: 'プロダクトリード', description: 'チームリードとしてプロダクト責任を担う' }
];

export function GraphEditor() {
  const [points, setPoints] = useState<EditablePoint[]>(defaultPoints);

  const years = useMemo(() => points.map((point) => point.year), [points]);

  const handlePointChange = (index: number, key: keyof EditablePoint, value: string) => {
    setPoints((prev) => {
      const next = [...prev];
      const current = next[index];
      if (key === 'score') {
        next[index] = { ...current, score: Number(value) };
      } else if (key === 'year') {
        next[index] = { ...current, year: Number(value) };
      } else {
        next[index] = { ...current, [key]: value };
      }
      return next;
    });
  };

  const addPoint = () => {
    const nextYear = Math.max(...years) + 1;
    setPoints((prev) => [
      ...prev,
      { year: nextYear, score: 5, phase: '新しいフェーズ', description: 'ここに詳細を入力' }
    ]);
  };

  return (
    <div className={styles.wrapper}>
      <div className={`card ${styles.chartCard}`}>
        <h3>プレビュー</h3>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={points}>
            <defs>
              <linearGradient id="editor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="#cbd5f5" />
            <XAxis dataKey="year" tick={{ fill: '#475569' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 10]} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 16, border: 'none', boxShadow: '0 12px 32px rgba(15, 23, 42, 0.15)' }} />
            <Area dataKey="score" stroke="#0ea5e9" fillOpacity={1} fill="url(#editor)" type="monotone" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className={`card ${styles.formCard}`}>
        <header className={styles.formHeader}>
          <div>
            <h3>データポイント</h3>
            <p className="text-muted">各年のモチベーション値と背景を編集できます</p>
          </div>
          <button className="button" onClick={addPoint} type="button">
            年を追加
          </button>
        </header>

        <div className={styles.points}>
          {points.map((point, index) => (
            <div key={point.year + index} className={styles.pointRow}>
              <div>
                <label className={styles.field}>
                  <span>年</span>
                  <input
                    className={styles.input}
                    max={new Date().getFullYear() + 5}
                    min={1980}
                    name="year"
                    onChange={(event) => handlePointChange(index, 'year', event.target.value)}
                    type="number"
                    value={point.year}
                  />
                </label>
                <label className={styles.field}>
                  <span>モチベーション</span>
                  <input
                    className={styles.input}
                    max={10}
                    min={1}
                    name="score"
                    onChange={(event) => handlePointChange(index, 'score', event.target.value)}
                    type="number"
                    value={point.score}
                  />
                </label>
              </div>

              <label className={styles.field}>
                <span>フェーズ</span>
                <input
                  className={styles.input}
                  name="phase"
                  onChange={(event) => handlePointChange(index, 'phase', event.target.value)}
                  type="text"
                  value={point.phase}
                />
              </label>

              <label className={styles.field}>
                <span>詳細説明</span>
                <textarea
                  className={styles.textarea}
                  name="description"
                  onChange={(event) => handlePointChange(index, 'description', event.target.value)}
                  placeholder="この時期に何が起こったかを記載"
                  rows={3}
                  value={point.description}
                />
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
