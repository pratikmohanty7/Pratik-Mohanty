import React, { useState, useEffect } from 'react';
import { Review } from '../types';
import ReviewCard from './ReviewCard';
import StarRating from './StarRating';

interface UserReviewsProps {
  initialReviews: Review[];
  movieId: string;
}

const UserReviews: React.FC<UserReviewsProps> = ({ initialReviews, movieId }) => {
  const [reviews, setReviews] = useState(initialReviews);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [isSpoiler, setIsSpoiler] = useState(false);

  // Reset reviews when the movie ID changes
  useEffect(() => {
    setReviews(initialReviews);
  }, [initialReviews, movieId]);


  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || reviewText.trim() === "") {
        alert("Please provide a rating and a review.");
        return;
    }
    const newReview: Review = {
        id: `r${Date.now()}`,
        movieId: movieId,
        user: { id: 'u_current', name: 'You', avatar: 'https://picsum.photos/seed/you/40/40' },
        rating,
        text: reviewText,
        isSpoiler,
        helpfulVotes: 0,
        unhelpfulVotes: 0,
        createdAt: new Date().toISOString(),
    };
    setReviews([newReview, ...reviews]);
    // Reset form
    setShowReviewForm(false);
    setRating(0);
    setReviewText("");
    setIsSpoiler(false);
  };

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4 text-white">User Reviews</h2>
      
      {!showReviewForm && (
          <button 
            onClick={() => setShowReviewForm(true)}
            className="w-full bg-navy hover:bg-navy-light text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition mb-6"
          >
            Write Your Own Review
          </button>
      )}

      {showReviewForm && (
        <div className="bg-dark-card p-6 rounded-lg shadow-xl mb-8">
            <form onSubmit={handleSubmitReview}>
                <h3 className="text-xl font-bold mb-4">Your Review</h3>
                <div className="mb-4">
                    <p className="text-gray-300 mb-2">Your Rating:</p>
                    <StarRating rating={rating} onRatingChange={setRating} />
                </div>
                <textarea 
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full p-3 bg-gray-700 text-white rounded-md h-32 focus:ring-2 focus:ring-accent-red focus:outline-none"
                    placeholder="Share your thoughts on the movie..."
                />
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center">
                        <input
                            id="spoiler"
                            type="checkbox"
                            checked={isSpoiler}
                            onChange={(e) => setIsSpoiler(e.target.checked)}
                            className="h-4 w-4 text-accent-red bg-gray-700 border-gray-600 rounded focus:ring-accent-red"
                        />
                        <label htmlFor="spoiler" className="ml-2 text-sm text-gray-300">Contains spoilers</label>
                    </div>
                    <div className="space-x-2">
                         <button type="button" onClick={() => setShowReviewForm(false)} className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg">Cancel</button>
                         <button type="submit" className="bg-accent-red hover:bg-accent-red-hover text-white font-semibold py-2 px-4 rounded-lg">Submit</button>
                    </div>
                </div>
            </form>
        </div>
      )}

      <div className="space-y-6">
        {reviews.length > 0 ? (
            reviews.map(review => (
                <ReviewCard key={review.id} review={review} />
            ))
        ) : (
            <div className="bg-dark-card p-6 rounded-lg text-center text-gray-400">
                <p>There are no reviews for this movie yet. Be the first to write one!</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default UserReviews;