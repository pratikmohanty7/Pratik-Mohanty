export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Movie {
  id: string;
  tmdbId: number;
  title: string;
  year: number;
  director: string;
  cast: string[];
  genre: string[];
  plot: string;
  runtime: number;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  criticsScore: number; // 1-10
  userScore: number; // 0-100
  imdbRating: number; // 1-10
}

export interface Review {
  id: string;
  user: User;
  movieId: string;
  rating: number; // 1-5
  text: string;
  isSpoiler: boolean;
  helpfulVotes: number;
  unhelpfulVotes: number;
  createdAt: string;
}

export interface RelatedMovie {
    id: string;
    title: string;
    year: number;
    posterUrl: string;
    rating: number; // 1-5
}

export interface MovieSection {
    title: string;
    movies: RelatedMovie[];
}