'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';

import styles from './profile-form.module.css';

type ProfileFormState = {
  age: string;
  role: string;
  income: string;
  experience: string;
  bio: string;
};

const initialState: ProfileFormState = {
  age: '',
  role: '',
  income: '',
  experience: '',
  bio: ''
};

export function ProfileForm({ onSubmit }: { onSubmit?: (values: ProfileFormState) => void }) {
  const [values, setValues] = useState<ProfileFormState>(initialState);
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(values);
    setMessage('プロフィールを保存しました（ダミー）');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.grid}>
        <label className={styles.field}>
          <span>年齢帯</span>
          <select className={styles.control} name="age" onChange={handleChange} value={values.age}>
            <option value="">選択してください</option>
            <option value="20s">20代</option>
            <option value="30s">30代</option>
            <option value="40s">40代</option>
            <option value="50s">50代</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>職種</span>
          <select className={styles.control} name="role" onChange={handleChange} value={values.role}>
            <option value="">選択してください</option>
            <option value="frontend">フロントエンド</option>
            <option value="backend">バックエンド</option>
            <option value="infra">インフラ</option>
            <option value="pdm">PdM</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>年収帯</span>
          <select className={styles.control} name="income" onChange={handleChange} value={values.income}>
            <option value="">選択してください</option>
            <option value="~5m">〜500万円</option>
            <option value="5-8m">500〜800万円</option>
            <option value="8-12m">800〜1,200万円</option>
            <option value="12m~">1,200万円以上</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>経験年数</span>
          <select className={styles.control} name="experience" onChange={handleChange} value={values.experience}>
            <option value="">選択してください</option>
            <option value="~3">〜3年</option>
            <option value="3-6">3〜6年</option>
            <option value="6-10">6〜10年</option>
            <option value="10+">10年以上</option>
          </select>
        </label>
      </div>

      <label className={styles.field}>
        <span>プロフィール紹介</span>
        <textarea
          className={styles.textarea}
          name="bio"
          onChange={handleChange}
          placeholder="キャリアの背景や興味領域を記載"
          rows={4}
          value={values.bio}
        />
      </label>

      <div className={styles.actions}>
        <button className="button" type="submit">
          保存する
        </button>
      </div>

      {message ? <p className={styles.message}>{message}</p> : null}
    </form>
  );
}
