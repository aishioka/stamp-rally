// src/components/StampCard.tsx
import React from 'react';
import { Rally, StampSpot } from '@/lib/types';

interface StampCardProps {
  rally: Rally;
  collectedSpotIds: string[];
}

const StampCard: React.FC<StampCardProps> = ({ rally, collectedSpotIds }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">{rally.name}</h2>
      <p className="text-center text-gray-600 mb-6">{rally.description}</p>

      <div className="grid grid-cols-3 gap-4">
        {rally.spots.map((spot: StampSpot) => {
          const isCollected = collectedSpotIds.includes(spot.id);
          return (
            <div
              key={spot.id}
              className={`flex flex-col items-center justify-center p-3 border rounded-lg transition-all duration-300 ${
                isCollected ? 'bg-green-100 border-green-500' : 'bg-gray-50 border-gray-300'
              }`}
            >
              <div className="text-4xl">
                {isCollected ? '✅' : '⚪'}
              </div>
              <p className="text-xs text-center mt-1">
                {spot.name}
              </p>
            </div>
          );
        })}
      </div>

      {collectedSpotIds.length === rally.spots.length && (
        <div className="text-center mt-6 text-green-700 font-semibold text-lg">
          ✨ 全てのスタンプを集めました！ ✨
        </div>
      )}
    </div>
  );
};

export default StampCard;
