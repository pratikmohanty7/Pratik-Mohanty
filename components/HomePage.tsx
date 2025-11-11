import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MovieSection } from '../types';
import { fetchHomePageSections } from '../services/movieService';
import MovieCard from './MovieCard';
import Spinner from './Spinner';

const HomePage: React.FC = () => {
  const [sections, setSections] = useState<MovieSection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const sectionsData = await fetchHomePageSections();
        setSections(sectionsData);
      } catch (error) {
        console.error("Failed to load homepage data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-224px)]">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="py-8">
        {/* Simple hero section */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                Welcome to <span className="text-accent-red">PopC</span>
            </h1>
            <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                Your ultimate destination for movie reviews, ratings, and recommendations. Discover your next favorite film.
            </p>
        </div>

        <div className="space-y-16">
            {sections.map(section => (
            <div key={section.title}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-6 text-white border-l-4 border-accent-red pl-4">{section.title}</h2>
                </div>
                <div className="flex overflow-x-auto space-x-4 lg:space-x-8 pb-8 pl-4 sm:pl-6 lg:pl-8 snap-x snap-mandatory">
                {section.movies.map(movie => (
                    <Link to={`/movie/${movie.id}`} key={movie.id} className="flex-shrink-0 w-40 sm:w-48 lg:w-56 snap-start">
                    <MovieCard movie={movie} />
                    </Link>
                ))}
                </div>
            </div>
            ))}
        </div>
    </div>
  );
};

export default HomePage;