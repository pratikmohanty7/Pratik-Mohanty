import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Movie, Review, RelatedMovie } from '../types';
import { fetchMovieData, fetchReviews, fetchRelatedMovies } from '../services/movieService';
import MovieHeader from './MovieHeader';
import RatingSummary from './RatingSummary';
import UserReviews from './UserReviews';
import RelatedMovies from './RelatedMovies';
import Spinner from './Spinner';
import AISummary from './AISummary';
import TrailerModal from './TrailerModal';

const MovieDetailPage: React.FC = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [relatedMovies, setRelatedMovies] = useState<RelatedMovie[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const loadMovieData = useCallback(async () => {
    if (!movieId) return;
    setLoading(true);
    // Scroll to top on new movie load
    window.scrollTo(0, 0);
    try {
      const [movieData, reviewsData, relatedMoviesData] = await Promise.all([
        fetchMovieData(movieId),
        fetchReviews(movieId),
        fetchRelatedMovies(movieId),
      ]);
      setMovie(movieData);
      setReviews(reviewsData);
      setRelatedMovies(relatedMoviesData);
    } catch (error) {
      console.error("Failed to load movie data:", error);
      setMovie(null); // Clear out old data on error
    } finally {
      setLoading(false);
    }
  }, [movieId]);

  useEffect(() => {
    loadMovieData();
  }, [loadMovieData]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-224px)]">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!movie) {
    return <div className="text-center mt-20 text-2xl text-gray-400">Movie not found.</div>;
  }

  return (
    <div>
      <MovieHeader movie={movie} onWatchTrailer={() => setIsTrailerOpen(true)} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-[-100px] sm:mt-[-150px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <RatingSummary 
              criticsScore={movie.criticsScore} 
              userScore={movie.userScore} 
              imdbRating={movie.imdbRating} 
            />
            <div className="mt-8 bg-dark-card p-6 rounded-lg shadow-xl">
                 <h2 className="text-2xl font-bold mb-4 text-white">Plot Summary</h2>
                 <p className="text-gray-300 leading-relaxed">{movie.plot}</p>
            </div>
            {reviews && reviews.length > 0 && <AISummary movie={movie} reviews={reviews} />}
            <UserReviews initialReviews={reviews || []} movieId={movie.id} />
          </div>
          <div className="lg:col-span-1">
            <div className="bg-dark-card p-6 rounded-lg shadow-xl sticky top-24">
                <h3 className="text-xl font-bold mb-4 border-b-2 border-accent-red pb-2">Details</h3>
                <div className="space-y-3 text-gray-300">
                    <p><strong className="text-white">Director:</strong> {movie.director}</p>
                    <p><strong className="text-white">Cast:</strong> {movie.cast.join(', ')}</p>
                    <p><strong className="text-white">Genres:</strong> {movie.genre.join(', ')}</p>
                    <p><strong className="text-white">Runtime:</strong> {movie.runtime} minutes</p>
                </div>
            </div>
          </div>
        </div>
      </div>
      {relatedMovies && relatedMovies.length > 0 && <RelatedMovies movies={relatedMovies} />}
      {movie && (
        <TrailerModal 
          isOpen={isTrailerOpen} 
          onClose={() => setIsTrailerOpen(false)} 
          trailerUrl={movie.trailerUrl} 
        />
      )}
    </div>
  );
};

export default MovieDetailPage;