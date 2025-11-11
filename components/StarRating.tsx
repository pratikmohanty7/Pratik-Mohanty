
import React, { useState } from 'react';
import { StarIcon } from './icons';

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onRatingChange }) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          // FIX: Moved onMouseEnter and onMouseLeave props to the label element, as the StarIcon component doesn't accept them.
          <label
            key={ratingValue}
            onMouseEnter={() => setHoverRating(ratingValue)}
            onMouseLeave={() => setHoverRating(0)}
          >
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              onClick={() => onRatingChange(ratingValue)}
              className="sr-only"
            />
            <StarIcon
              className={`w-8 h-8 cursor-pointer transition-colors ${
                ratingValue <= (hoverRating || rating)
                  ? 'text-yellow-400'
                  : 'text-gray-600'
              }`}
            />
          </label>
        );
      })}
    </div>
  );
};

export default StarRating;
