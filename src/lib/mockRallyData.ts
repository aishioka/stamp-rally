// src/lib/mockRallyData.ts
import { Rally } from './types';

export const mockRallies: Rally[] = [
  {
    id: 'rally-001',
    name: '都内歴史散策ラリー',
    description: '東京の歴史的な場所を巡るスタンプラリーです。',
    spots: [
      {
        id: 'spot-001',
        name: '浅草寺',
        location: { latitude: 35.714769, longitude: 139.796656 },
        hint: '雷門をくぐり、本堂を目指しましょう。',
      },
      {
        id: 'spot-002',
        name: '東京駅',
        location: { latitude: 35.681236, longitude: 139.767125 },
        hint: '丸の内駅舎の雄大さに感動。',
      },
      {
        id: 'spot-003',
        name: '皇居東御苑',
        location: { latitude: 35.688174, longitude: 139.757048 },
        hint: 'かつての江戸城本丸跡。',
      },
    ],
  },
  {
    id: 'rally-002',
    name: '横浜グルメ探索ラリー',
    description: '横浜の美味しいお店を巡るスタンプラリーです。',
    spots: [
      {
        id: 'spot-004',
        name: '横浜中華街',
        location: { latitude: 35.443708, longitude: 139.643343 },
        hint: '食べ放題のお店が立ち並ぶメインストリート。',
      },
      {
        id: 'spot-005',
        name: '赤レンガ倉庫',
        location: { latitude: 35.452932, longitude: 139.642598 },
        hint: '海風を感じながらショッピングや食事を楽しめます。',
      },
    ],
  },
];
