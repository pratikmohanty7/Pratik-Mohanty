import React from 'react';
import { Link } from 'react-router-dom';
import { RelatedMovie } from '../types';
import MovieCard from './MovieCard';

interface RelatedMoviesProps {
  movies: RelatedMovie[];
}

const RelatedMovies: React.FC<RelatedMoviesProps> = ({ movies }) => {
  return (
    <div className="mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-6 text-white border-l-4 border-accent-red pl-4">You Might Also Like</h2>
      </div>
      <div className="flex overflow-x-auto space-x-4 lg:space-x-8 pb-8 pl-4 sm:pl-6 lg:pl-8 snap-x snap-mandatory">
        {movies.map(movie => (
          <Link to={`/movie/${movie.id}`} key={movie.id} className="flex-shrink-0 w-40 sm:w-48 lg:w-56 snap-start">
            <MovieCard movie={movie} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedMovies;