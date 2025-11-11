import { Movie, Review, RelatedMovie, MovieSection } from '../types';

const mockMovies: Movie[] = [
  {
    id: '1',
    tmdbId: 693134,
    title: 'Dune: Part Two',
    year: 2024,
    director: 'Denis Villeneuve',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson'],
    genre: ['Sci-Fi', 'Adventure', 'Action'],
    plot: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family...',
    runtime: 166,
    posterUrl: 'https://picsum.photos/id/101/500/750',
    backdropUrl: 'https://picsum.photos/id/10/1280/720',
    trailerUrl: 'https://www.youtube.com/watch?v=U2Qp5pL3ovA',
    criticsScore: 9.3,
    userScore: 94,
    imdbRating: 8.8,
  },
  {
    id: '2',
    tmdbId: 335984,
    title: 'Blade Runner 2049',
    year: 2017,
    director: 'Denis Villeneuve',
    cast: ['Ryan Gosling', 'Harrison Ford', 'Ana de Armas'],
    genre: ['Sci-Fi', 'Thriller', 'Mystery'],
    plot: 'A young blade runner\'s discovery of a long-buried secret leads him to track down former blade runner Rick Deckard, who\'s been missing for thirty years.',
    runtime: 163,
    posterUrl: 'https://picsum.photos/id/102/500/750',
    backdropUrl: 'https://picsum.photos/id/20/1280/720',
    trailerUrl: 'https://www.youtube.com/watch?v=gajG52gPX1I',
    criticsScore: 8.8,
    userScore: 81,
    imdbRating: 8.0,
  },
  {
    id: '3',
    tmdbId: 157336,
    title: 'Interstellar',
    year: 2014,
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    genre: ['Sci-Fi', 'Drama', 'Adventure'],
    plot: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    runtime: 169,
    posterUrl: 'https://picsum.photos/id/103/500/750',
    backdropUrl: 'https://picsum.photos/id/30/1280/720',
    trailerUrl: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
    criticsScore: 7.2,
    userScore: 86,
    imdbRating: 8.6,
  },
  {
    id: '4',
    tmdbId: 76341,
    title: 'Mad Max: Fury Road',
    year: 2015,
    director: 'George Miller',
    cast: ['Tom Hardy', 'Charlize Theron', 'Nicholas Hoult'],
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    plot: 'In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the help of a group of female prisoners, a psychotic worshiper, and a drifter named Max.',
    runtime: 120,
    posterUrl: 'https://picsum.photos/id/106/500/750',
    backdropUrl: 'https://picsum.photos/id/40/1280/720',
    trailerUrl: 'https://www.youtube.com/watch?v=hEJnMQG9ev8',
    criticsScore: 9.7,
    userScore: 88,
    imdbRating: 8.1,
  },
  {
    id: '5',
    tmdbId: 27205,
    title: 'Inception',
    year: 2010,
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page'],
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    runtime: 148,
    posterUrl: 'https://picsum.photos/id/107/500/750',
    backdropUrl: 'https://picsum.photos/id/50/1280/720',
    trailerUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    criticsScore: 8.7,
    userScore: 91,
    imdbRating: 8.8,
  }
];

const mockReviews: { [movieId: string]: Review[] } = {
  '1': [
    { id: 'r1-1', movieId: '1', user: { id: 'u1', name: 'CinemaFanatic', avatar: 'https://picsum.photos/seed/user1/40/40' }, rating: 5, text: "A cinematic masterpiece. Villeneuve has done it again.", isSpoiler: false, helpfulVotes: 123, unhelpfulVotes: 4, createdAt: '2024-03-15T14:48:00.000Z' },
    { id: 'r1-2', movieId: '1', user: { id: 'u2', name: 'BookLover22', avatar: 'https://picsum.photos/seed/user2/40/40' }, rating: 4, text: "As a huge fan of the books, I was mostly satisfied.", isSpoiler: true, helpfulVotes: 88, unhelpfulVotes: 12, createdAt: '2024-03-16T18:21:00.000Z' },
  ],
  '2': [
    { id: 'r2-1', movieId: '2', user: { id: 'u3', name: 'CyberPunk_Dreamer', avatar: 'https://picsum.photos/seed/user3/40/40' }, rating: 5, text: "Visually, this is perhaps the most stunning film ever made. Every frame is a painting.", isSpoiler: false, helpfulVotes: 210, unhelpfulVotes: 8, createdAt: '2017-10-20T10:00:00.000Z' },
  ],
  '3': [
    { id: 'r3-1', movieId: '3', user: { id: 'u4', name: 'AstroNerd', avatar: 'https://picsum.photos/seed/user4/40/40' }, rating: 5, text: "Mind-bending and emotional. The science is fascinating and the father-daughter story is the core.", isSpoiler: false, helpfulVotes: 305, unhelpfulVotes: 15, createdAt: '2014-11-12T12:00:00.000Z' },
  ],
  '4': [
    { id: 'r4-1', movieId: '4', user: { id: 'u5', name: 'AdrenalineJunkie', avatar: 'https://picsum.photos/seed/user5/40/40' }, rating: 5, text: "Two hours of pure, relentless, jaw-dropping action. What a lovely day!", isSpoiler: false, helpfulVotes: 450, unhelpfulVotes: 10, createdAt: '2015-05-18T15:30:00.000Z' },
  ],
   '5': [
    { id: 'r5-1', movieId: '5', user: { id: 'u1', name: 'CinemaFanatic', avatar: 'https://picsum.photos/seed/user1/40/40' }, rating: 5, text: "Nolan's magnum opus. A complex thriller that rewards multiple viewings.", isSpoiler: false, helpfulVotes: 180, unhelpfulVotes: 5, createdAt: '2010-07-25T11:00:00.000Z' },
  ],
};

const apiDelay = 300;

export const fetchMovieData = (id: string): Promise<Movie> => {
  console.log(`Fetching movie data for id: ${id}`);
  const movie = mockMovies.find(m => m.id === id);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (movie) {
        resolve(movie);
      } else {
        reject(new Error('Movie not found'));
      }
    }, apiDelay);
  });
};

export const fetchReviews = (movieId: string): Promise<Review[]> => {
    console.log(`Fetching reviews for movie id: ${movieId}`);
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(mockReviews[movieId] || []);
      }, apiDelay);
    });
};

const toRelatedMovie = (movie: Movie): RelatedMovie => ({
    id: movie.id,
    title: movie.title,
    year: movie.year,
    posterUrl: movie.posterUrl,
    rating: movie.criticsScore / 2, // convert 1-10 to 1-5
});


export const fetchRelatedMovies = (movieId: string): Promise<RelatedMovie[]> => {
    console.log(`Fetching related movies for movie id: ${movieId}`);
    return new Promise(resolve => {
        setTimeout(() => {
            const related = mockMovies
                .filter(m => m.id !== movieId)
                .map(toRelatedMovie);
            resolve(related.slice(0, 6));
        }, apiDelay);
    });
};

export const fetchHomePageSections = (): Promise<MovieSection[]> => {
    console.log('Fetching homepage sections');
    return new Promise(resolve => {
        setTimeout(() => {
            const sections: MovieSection[] = [
                {
                    title: 'Trending Now',
                    movies: mockMovies.slice(0, 5).map(toRelatedMovie),
                },
                {
                    title: 'Sci-Fi Epics',
                    movies: mockMovies.filter(m => m.genre.includes('Sci-Fi')).map(toRelatedMovie),
                },
                {
                    title: 'Directed by Christopher Nolan',
                    movies: mockMovies.filter(m => m.director === 'Christopher Nolan').map(toRelatedMovie),
                }
            ];
            resolve(sections);
        }, apiDelay);
    });
};