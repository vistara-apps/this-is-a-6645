import React, { createContext, useContext, useState, useEffect } from 'react';
import { animeService } from '../services/animeService.client';

const AnimeContext = createContext();

export const useAnime = () => {
  const context = useContext(AnimeContext);
  if (!context) {
    throw new Error('useAnime must be used within an AnimeProvider');
  }
  return context;
};

export const AnimeProvider = ({ children }) => {
  const [popularAnime, setPopularAnime] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadPopularAnime();
    loadFavorites();
  }, []);

  const loadPopularAnime = async () => {
    setLoading(true);
    try {
      const data = await animeService.getPopularAnime();
      setPopularAnime(data);
    } catch (error) {
      console.error('Failed to load popular anime:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchAnime = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setLoading(true);
    try {
      const data = await animeService.searchAnime(query);
      setSearchResults(data);
    } catch (error) {
      console.error('Failed to search anime:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToFavorites = (anime) => {
    const updatedFavorites = [...favorites, anime];
    setFavorites(updatedFavorites);
    localStorage.setItem('animeflow_favorites', JSON.stringify(updatedFavorites));
  };

  const removeFromFavorites = (animeId) => {
    const updatedFavorites = favorites.filter(anime => anime.mal_id !== animeId);
    setFavorites(updatedFavorites);
    localStorage.setItem('animeflow_favorites', JSON.stringify(updatedFavorites));
  };

  const loadFavorites = () => {
    const savedFavorites = localStorage.getItem('animeflow_favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  };

  const isFavorite = (animeId) => {
    return favorites.some(anime => anime.mal_id === animeId);
  };

  const value = {
    popularAnime,
    searchResults,
    loading,
    favorites,
    searchAnime,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    loadPopularAnime
  };

  return (
    <AnimeContext.Provider value={value}>
      {children}
    </AnimeContext.Provider>
  );
};

