
import React from 'react';
import { Movie } from '../types';
import { StarIcon, PlayIcon } from './icons';

interface MovieHeaderProps {
  movie: Movie;
  onWatchTrailer: () => void;
}

const MovieHeader: React.FC<MovieHeaderProps> = ({ movie, onWatchTrailer }) => {
  return (
    <div className="relative h-[60vh] md:h-[70vh] w-full">
      {/* Backdrop Image */}
      <div className="absolute inset-0">
        <img src={movie.backdropUrl} alt={`${movie.title} backdrop`} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/70 to-transparent"></div>
        <div className="absolute inset-0 bg-dark-bg opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-8">
        <div className="flex flex-col md:flex-row items-center md:items-end w-full">
          <div className="flex-shrink-0 w-48 md:w-64 -mt-24 md:mt-0">
            <img 
              src={movie.posterUrl} 
              alt={`${movie.title} poster`} 
              className="rounded-lg shadow-2xl w-full h-auto border-4 border-dark-card"
            />
          </div>
          <div className="md:ml-8 mt-4 md:mt-0 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">{movie.title}</h1>
            <p className="text-lg text-gray-300 mt-2">{movie.year} &bull; {movie.genre[0]} &bull; {movie.runtime} min</p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                    onClick={onWatchTrailer}
                    className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-6 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
                >
                    <PlayIcon className="w-5 h-5 mr-2"/>
                    Watch Trailer
                </button>
                <button className="w-full sm:w-auto bg-accent-red hover:bg-accent-red-hover text-white font-bold py-3 px-6 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105">
                    <StarIcon className="w-5 h-5 mr-2"/>
                    Write a Review
                </button>
                <button className="w-full sm:w-auto bg-navy hover:bg-navy-light text-white font-bold py-3 px-6 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105">
                    + Add to Watchlist
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieHeader;