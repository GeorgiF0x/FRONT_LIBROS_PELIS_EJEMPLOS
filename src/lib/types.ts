export interface Genre {
  id: string;
  name: string;
  description: string;
}

export interface Content {
  id: string;
  title: string;
  description: string;
  type: 'MOVIE' | 'BOOK';
  authorDirector: string;
  releaseYear: number;
  durationMinutes?: number;
  pages?: number;
  coverImageUrl: string;
  genres: Genre[];
  createdAt: string;
  averageScore: number;
  totalRatings: number;
}

export interface Rating {
  id: string;
  userId: string;
  username: string;
  contentId: string;
  contentTitle: string;
  score: number;
  review?: string;
  helpfulCount: number;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
}

export interface ContentStats {
  contentId: string;
  title: string;
  averageScore: number;
  totalRatings: number;
  scoreDistribution: Record<number, number>;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}
