import React from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import MovieDetailPage from './components/MovieDetailPage';
import HomePage from './components/HomePage';
import ImageAnalyzerPage from './components/ImageAnalyzerPage';

const App: React.FC = () => {
  
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive
        ? 'bg-navy text-white'
        : 'text-gray-300 hover:bg-navy-light hover:text-white'
    }`;
    
  return (
    <div className="min-h-screen bg-dark-bg font-sans flex flex-col">
      <header className="bg-navy-dark shadow-lg sticky top-0 z-50">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
                <Link to="/" className="text-3xl font-bold tracking-wider text-white">Pop<span className="text-accent-red">C</span></Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink to="/" className={navLinkClass} end>Movies</NavLink>
                <NavLink to="/analyze" className={navLinkClass}>AI Image Analyzer</NavLink>
                <a href="#" className="text-gray-400 cursor-not-allowed px-3 py-2 rounded-md text-sm font-medium">TV Shows</a>
                <a href="#" className="text-gray-400 cursor-not-allowed px-3 py-2 rounded-md text-sm font-medium">Critics</a>
              </div>
            </div>
            <div className="flex items-center">
                <button className="bg-accent-red hover:bg-accent-red-hover text-white font-bold py-2 px-4 rounded-full text-sm">
                    Sign In
                </button>
            </div>
          </div>
        </nav>
      </header>
      <main className="flex-grow">
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:movieId" element={<MovieDetailPage />} />
            <Route path="/analyze" element={<ImageAnalyzerPage />} />
        </Routes>
      </main>
      <footer className="bg-navy-dark mt-16 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
            <p>&copy; 2024 PopC. All Rights Reserved. A demo by a world-class frontend engineer.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;