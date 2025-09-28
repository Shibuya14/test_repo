import type { MotivationPoint } from '@/features/graphs/components/graph-card';

type Graph = {
  id: string;
  title: string;
  author: string;
  description: string;
  points: MotivationPoint[];
  tags: string[];
  likes: number;
  views: number;
  role: string;
  experience: string;
  income: string;
};

type Profile = {
  username: string;
  role: string;
  income: string;
  experience: string;
  totalGraphs: number;
  publishedGraphs: number;
  likes: number;
  views: number;
};

export const mockGraphs: Graph[] = [
  {
    id: 'frontend-lead',
    title: 'フロントエンドリードへの道',
    author: 'Aiko Tanaka',
    description: '新卒からフロントエンドスペシャリストとして成長した軌跡',
    points: [
      { year: 2017, score: 5 },
      { year: 2018, score: 6 },
      { year: 2019, score: 8 },
      { year: 2020, score: 7 },
      { year: 2021, score: 9 },
      { year: 2022, score: 9 }
    ],
    tags: ['React', 'リーダーシップ', 'スタートアップ'],
    likes: 128,
    views: 2500,
    role: 'frontend',
    experience: '6-10',
    income: '8-12m'
  },
  {
    id: 'backend-architect',
    title: 'モノリスからマイクロサービスへの挑戦',
    author: 'Koji Sato',
    description: 'レガシーシステムを刷新した経験を公開',
    points: [
      { year: 2015, score: 6 },
      { year: 2016, score: 7 },
      { year: 2017, score: 5 },
      { year: 2018, score: 6 },
      { year: 2019, score: 8 },
      { year: 2020, score: 9 }
    ],
    tags: ['バックエンド', 'アーキテクチャ', '組織開発'],
    likes: 98,
    views: 1900,
    role: 'backend',
    experience: '10+',
    income: '12m~'
  },
  {
    id: 'pdm-journey',
    title: 'PdM転身後のキャリアモチベーション',
    author: 'Mai Suzuki',
    description: 'エンジニアからPdMに転身したリアルな気づき',
    points: [
      { year: 2018, score: 4 },
      { year: 2019, score: 5 },
      { year: 2020, score: 7 },
      { year: 2021, score: 8 },
      { year: 2022, score: 9 }
    ],
    tags: ['PdM', 'キャリアチェンジ', 'SaaS'],
    likes: 210,
    views: 4200,
    role: 'pdm',
    experience: '6-10',
    income: '8-12m'
  }
];

export const mockProfile: Profile = {
  username: 'Aiko Tanaka',
  role: 'フロントエンドエンジニア / EM',
  income: '900万円',
  experience: '8年',
  totalGraphs: 12,
  publishedGraphs: 9,
  likes: 1460,
  views: 28400
};

export const motivationTimeline = [
  {
    phase: '新卒入社',
    period: '2017年 春',
    description: '受託開発会社に入社。ReactとTypeScriptに出会いモダンな開発体験に感動。',
    score: 6
  },
  {
    phase: '技術的転換期',
    period: '2019年 秋',
    description: 'スタートアップへ転職し、フロントエンドの技術選定を任される。GraphQLやNext.jsを導入。',
    score: 8
  },
  {
    phase: 'チームリード就任',
    period: '2021年 春',
    description: '5名チームのテックリードとしてオンボーディングや品質改善を牽引。モチベーションが最高潮に。',
    score: 9
  }
];
