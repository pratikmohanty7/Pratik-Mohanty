
import React from 'react';
import { Review } from '../types';
import { StarIcon, ThumbsUpIcon, ThumbsDownIcon } from './icons';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-dark-card p-6 rounded-lg shadow-xl">
      <div className="flex items-start">
        <img src={review.user.avatar} alt={review.user.name} className="w-12 h-12 rounded-full mr-4" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-white">{review.user.name}</p>
              <p className="text-xs text-gray-400">{formatDate(review.createdAt)}</p>
            </div>
            <div className="flex items-center bg-navy-dark px-2 py-1 rounded-full">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-600'}`} />
              ))}
            </div>
          </div>
          {review.isSpoiler && (
            <div className="mt-2">
                <span className="bg-yellow-900 text-yellow-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">Spoiler Warning</span>
            </div>
          )}
          <p className="mt-4 text-gray-300 leading-relaxed">{review.text}</p>
          <div className="flex items-center mt-4 text-sm text-gray-400 space-x-4">
            <span className="font-semibold">Helpful?</span>
            <button className="flex items-center space-x-1 hover:text-green-400">
                <ThumbsUpIcon className="w-5 h-5" />
                <span>{review.helpfulVotes}</span>
            </button>
             <button className="flex items-center space-x-1 hover:text-red-400">
                <ThumbsDownIcon className="w-5 h-5" />
                <span>{review.unhelpfulVotes}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
