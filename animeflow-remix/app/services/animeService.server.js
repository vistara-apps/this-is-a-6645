import axios from 'axios';

const BASE_URL = 'https://api.jikan.moe/v4';

// Cache for API responses to reduce rate limiting issues
const cache = new Map();
const CACHE_TTL = 60 * 60 * 1000; // 1 hour in milliseconds

/**
 * Get data from cache or fetch from API
 */
async function getCachedData(key, fetchFn) {
  const now = Date.now();
  const cachedItem = cache.get(key);
  
  if (cachedItem && now - cachedItem.timestamp < CACHE_TTL) {
    return cachedItem.data;
  }
  
  try {
    // Add delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const data = await fetchFn();
    cache.set(key, { data, timestamp: now });
    return data;
  } catch (error) {
    // If we have stale cache data, return it on error
    if (cachedItem) {
      return cachedItem.data;
    }
    throw error;
  }
}

/**
 * Get popular anime
 */
export async function getPopularAnime(limit = 20) {
  const cacheKey = `popular_${limit}`;
  
  return getCachedData(cacheKey, async () => {
    const response = await axios.get(`${BASE_URL}/top/anime?limit=${limit}`);
    return response.data.data;
  });
}

/**
 * Search anime by query
 */
export async function searchAnime(query, limit = 20) {
  if (!query || query.trim() === '') {
    return [];
  }
  
  const cacheKey = `search_${query}_${limit}`;
  
  return getCachedData(cacheKey, async () => {
    const response = await axios.get(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=${limit}`);
    return response.data.data;
  });
}

/**
 * Get anime by ID
 */
export async function getAnimeById(id) {
  if (!id) {
    throw new Error('Anime ID is required');
  }
  
  const cacheKey = `anime_${id}`;
  
  return getCachedData(cacheKey, async () => {
    const response = await axios.get(`${BASE_URL}/anime/${id}`);
    return response.data.data;
  });
}

/**
 * Get anime by genre
 */
export async function getAnimeByGenre(genreId, limit = 20) {
  if (!genreId) {
    throw new Error('Genre ID is required');
  }
  
  const cacheKey = `genre_${genreId}_${limit}`;
  
  return getCachedData(cacheKey, async () => {
    const response = await axios.get(`${BASE_URL}/anime?genres=${genreId}&limit=${limit}`);
    return response.data.data;
  });
}

/**
 * Get anime genres
 */
export async function getAnimeGenres() {
  const cacheKey = 'genres';
  
  return getCachedData(cacheKey, async () => {
    const response = await axios.get(`${BASE_URL}/genres/anime`);
    return response.data.data;
  });
}

/**
 * Get seasonal anime
 */
export async function getSeasonalAnime(year, season, limit = 20) {
  const currentDate = new Date();
  const currentYear = year || currentDate.getFullYear();
  
  // Determine current season if not provided
  let currentSeason = season;
  if (!currentSeason) {
    const month = currentDate.getMonth();
    if (month >= 0 && month <= 2) currentSeason = 'winter';
    else if (month >= 3 && month <= 5) currentSeason = 'spring';
    else if (month >= 6 && month <= 8) currentSeason = 'summer';
    else currentSeason = 'fall';
  }
  
  const cacheKey = `seasonal_${currentYear}_${currentSeason}_${limit}`;
  
  return getCachedData(cacheKey, async () => {
    const response = await axios.get(`${BASE_URL}/seasons/${currentYear}/${currentSeason}?limit=${limit}`);
    return response.data.data;
  });
}

