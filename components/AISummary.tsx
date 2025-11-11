
import React, { useState, useCallback } from 'react';
import { summarizeReviewsWithAI } from '../services/geminiService';
import { Movie, Review } from '../types';
import { SparklesIcon } from './icons';
import Spinner from './Spinner';

interface AISummaryProps {
    movie: Movie;
    reviews: Review[];
}

const AISummary: React.FC<AISummaryProps> = ({ movie, reviews }) => {
    const [summary, setSummary] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateSummary = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await summarizeReviewsWithAI(movie.title, movie.plot, reviews);
            setSummary(result);
        } catch (err) {
            setError('Failed to generate AI summary.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [movie, reviews]);

    return (
        <div className="mt-8 bg-gradient-to-br from-navy to-navy-light p-6 rounded-lg shadow-xl">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white flex items-center">
                    <SparklesIcon className="w-6 h-6 mr-3 text-yellow-300" />
                    AI Review Summary
                </h2>
                {!summary && !isLoading && (
                    <button
                        onClick={handleGenerateSummary}
                        className="bg-accent-red hover:bg-accent-red-hover text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                    >
                        Generate
                    </button>
                )}
            </div>
            {isLoading && (
                <div className="flex justify-center items-center py-4">
                    <Spinner />
                </div>
            )}
            {error && <p className="text-red-400">{error}</p>}
            {summary && <p className="text-gray-200 leading-relaxed">{summary}</p>}
        </div>
    );
};

export default AISummary;
