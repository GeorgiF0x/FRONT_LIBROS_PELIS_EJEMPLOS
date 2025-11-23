import { getAuthToken } from './supabase';

const API_URL = import.meta.env.PUBLIC_API_URL;

// Helper para hacer peticiones a la API
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token = await getAuthToken();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Añadir token de autenticación si existe
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
    throw new Error(error.message || `Error ${response.status}`);
  }

  return response.json();
}

// ================== CONTENT (CRUD) ==================

export async function getContent(page = 0, size = 10) {
  return fetchAPI(`/content?page=${page}&size=${size}`);
}

export async function getContentById(id: string) {
  return fetchAPI(`/content/${id}`);
}

// ================== DISCOVER (Business Logic) ==================

export async function getMovies(page = 0, size = 10) {
  return fetchAPI(`/discover/movies?page=${page}&size=${size}`);
}

export async function getBooks(page = 0, size = 10) {
  return fetchAPI(`/discover/books?page=${page}&size=${size}`);
}

export async function getTopRated(page = 0, size = 10) {
  return fetchAPI(`/discover/top-rated?page=${page}&size=${size}`);
}

export async function getTrending(page = 0, size = 10) {
  return fetchAPI(`/discover/trending?page=${page}&size=${size}`);
}

export async function searchContent(params: {
  type?: 'MOVIE' | 'BOOK';
  title?: string;
  genreId?: string;
  year?: number;
  page?: number;
  size?: number;
}) {
  const searchParams = new URLSearchParams();
  if (params.type) searchParams.append('type', params.type);
  if (params.title) searchParams.append('title', params.title);
  if (params.genreId) searchParams.append('genreId', params.genreId);
  if (params.year) searchParams.append('year', String(params.year));
  searchParams.append('page', String(params.page ?? 0));
  searchParams.append('size', String(params.size ?? 10));

  return fetchAPI(`/discover/search?${searchParams.toString()}`);
}

export async function getContentStats(id: string) {
  return fetchAPI(`/discover/${id}/stats`);
}

export async function getRecommendations(id: string, limit = 5) {
  return fetchAPI(`/discover/${id}/recommendations?limit=${limit}`);
}

// ================== GENRES ==================

export async function getGenres() {
  return fetchAPI('/genres');
}

// ================== RATINGS ==================

export async function getRatingsByContent(contentId: string, page = 0, size = 10) {
  return fetchAPI(`/ratings/content/${contentId}?page=${page}&size=${size}`);
}

export async function createOrUpdateRating(data: {
  userId: string;
  contentId: string;
  score: number;
  review?: string;
}) {
  return fetchAPI('/ratings', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function markRatingHelpful(ratingId: string) {
  return fetchAPI(`/ratings/${ratingId}/helpful`, {
    method: 'POST',
  });
}

export async function checkUserRating(userId: string, contentId: string) {
  return fetchAPI(`/ratings/check?userId=${userId}&contentId=${contentId}`);
}

// ================== WATCHLIST ==================

export async function getWatchlist(userId: string, page = 0, size = 10) {
  return fetchAPI(`/watchlist/${userId}?page=${page}&size=${size}`);
}

export async function addToWatchlist(userId: string, contentId: string) {
  return fetchAPI(`/watchlist/${userId}/${contentId}`, {
    method: 'POST',
  });
}

export async function removeFromWatchlist(userId: string, contentId: string) {
  return fetchAPI(`/watchlist/${userId}/${contentId}`, {
    method: 'DELETE',
  });
}

export async function isInWatchlist(userId: string, contentId: string) {
  return fetchAPI(`/watchlist/${userId}/check/${contentId}`);
}

// ================== AUTH ==================

export async function getMyProfile() {
  return fetchAPI('/auth/me');
}

export async function updateMyProfile(data: { username: string }) {
  return fetchAPI('/auth/me', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}
