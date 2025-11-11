

import React from 'react';

interface RatingSummaryProps {
  criticsScore: number;
  userScore: number;
  imdbRating: number;
}

const ScoreCircle: React.FC<{ score: number; max: number; label: string }> = ({ score, max, label }) => {
    const percentage = (score / max) * 100;
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const getColor = (p: number) => {
        if (p >= 80) return 'stroke-green-400';
        if (p >= 50) return 'stroke-yellow-400';
        return 'stroke-red-500';
    }

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-28 h-28">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle
                        className="stroke-current text-gray-700"
                        strokeWidth="8"
                        cx="50"
                        cy="50"
                        r="45"
                        fill="transparent"
                    ></circle>
                    <circle
                        className={`transform -rotate-90 origin-center ${getColor(percentage)}`}
                        strokeWidth="8"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        // FIX: Corrected typo from strokeLineCap to strokeLinecap.
                        strokeLinecap="round"
                        cx="50"
                        cy="50"
                        r="45"
                        fill="transparent"
                    ></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">{label === 'User Score' ? `${score}%` : score.toFixed(1)}</span>
                </div>
            </div>
            <p className="mt-2 text-sm font-semibold text-gray-300">{label}</p>
        </div>
    )
}

const RatingSummary: React.FC<RatingSummaryProps> = ({ criticsScore, userScore, imdbRating }) => {
  return (
    <div className="bg-dark-card p-6 rounded-lg shadow-xl">
      <div className="flex items-center justify-around">
        <ScoreCircle score={criticsScore} max={10} label="PopC Critics Score"/>
        <ScoreCircle score={userScore} max={100} label="User Score"/>
        <ScoreCircle score={imdbRating} max={10} label="IMDb Rating"/>
      </div>
    </div>
  );
};

export default RatingSummary;