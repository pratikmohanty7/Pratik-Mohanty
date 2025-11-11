
import React from 'react';
import { RelatedMovie } from '../types';
import { StarIcon } from './icons';

interface MovieCardProps {
  movie: RelatedMovie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div className="group relative rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent-red/20">
      <img src={movie.posterUrl} alt={movie.title} className="w-full h-auto object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute bottom-0 left-0 p-4 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-white font-bold text-md leading-tight">{movie.title}</h3>
        <div className="flex items-center mt-1">
          <StarIcon className="w-4 h-4 text-yellow-400 mr-1" />
          <span className="text-white text-sm font-semibold">{movie.rating.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
