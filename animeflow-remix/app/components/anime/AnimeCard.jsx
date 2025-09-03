import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Heart, Star, Calendar, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAnime } from '../../contexts/AnimeContext';

export const AnimeCard = ({ anime, variant = 'grid', onSelect }) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useAnime();
  const isInFavorites = isFavorite(anime.mal_id);

  const handleFavoriteToggle = (e) => {
    e.stopPropagation();
    if (isInFavorites) {
      removeFromFavorites(anime.mal_id);
    } else {
      addToFavorites(anime);
    }
  };

  // Server-side rendering fallback
  if (typeof window === 'undefined') {
    if (variant === 'list') {
      return (
        <Card hover className="p-4 cursor-pointer">
          <div className="flex space-x-4">
            <img
              src={anime.images?.jpg?.image_url}
              alt={anime.title}
              className="w-16 h-24 object-cover rounded"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-dark-text truncate">{anime.title}</h3>
              <div className="flex items-center space-x-4 mt-1 text-sm text-dark-muted">
                {anime.score && (
                  <div className="flex items-center space-x-1">
                    <Star size={14} className="text-yellow-500" />
                    <span>{anime.score}</span>
                  </div>
                )}
                {anime.episodes && (
                  <span>{anime.episodes} episodes</span>
                )}
              </div>
              <p className="text-sm text-dark-muted mt-2 line-clamp-2">
                {anime.synopsis}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="shrink-0"
            >
              <Heart 
                size={16} 
                className={isInFavorites ? 'text-red-500 fill-current' : ''} 
              />
            </Button>
          </div>
        </Card>
      );
    }

    return (
      <Card hover className="group cursor-pointer">
        <div className="relative">
          <img
            src={anime.images?.jpg?.image_url}
            alt={anime.title}
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <Play className="w-12 h-12 text-white" />
          </div>
          <button
            className="absolute top-2 right-2 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
          >
            <Heart 
              size={16} 
              className={`text-white ${isInFavorites ? 'fill-current text-red-500' : ''}`} 
            />
          </button>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-dark-text mb-2 line-clamp-1">{anime.title}</h3>
          
          <div className="flex items-center justify-between text-sm text-dark-muted mb-3">
            {anime.score && (
              <div className="flex items-center space-x-1">
                <Star size={14} className="text-yellow-500" />
                <span>{anime.score}</span>
              </div>
            )}
            {anime.aired?.string && (
              <div className="flex items-center space-x-1">
                <Calendar size={14} />
                <span>{anime.aired.string.split(' to ')[0]}</span>
              </div>
            )}
          </div>

          {anime.genres && (
            <div className="flex flex-wrap gap-1 mb-3">
              {anime.genres.slice(0, 3).map((genre) => (
                <span
                  key={genre.name}
                  className="px-2 py-1 bg-dark-border text-xs text-dark-text rounded"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          <p className="text-sm text-dark-muted line-clamp-3">
            {anime.synopsis}
          </p>
        </div>
      </Card>
    );
  }

  if (variant === 'list') {
    return (
      <Card hover className="p-4 cursor-pointer" onClick={() => onSelect?.(anime)}>
        <div className="flex space-x-4">
          <img
            src={anime.images?.jpg?.image_url}
            alt={anime.title}
            className="w-16 h-24 object-cover rounded"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-dark-text truncate">{anime.title}</h3>
            <div className="flex items-center space-x-4 mt-1 text-sm text-dark-muted">
              {anime.score && (
                <div className="flex items-center space-x-1">
                  <Star size={14} className="text-yellow-500" />
                  <span>{anime.score}</span>
                </div>
              )}
              {anime.episodes && (
                <span>{anime.episodes} episodes</span>
              )}
            </div>
            <p className="text-sm text-dark-muted mt-2 line-clamp-2">
              {anime.synopsis}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFavoriteToggle}
            className="shrink-0"
          >
            <Heart 
              size={16} 
              className={isInFavorites ? 'text-red-500 fill-current' : ''} 
            />
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card hover className="group cursor-pointer" onClick={() => onSelect?.(anime)}>
      <div className="relative">
        <img
          src={anime.images?.jpg?.image_url}
          alt={anime.title}
          className="w-full h-64 object-cover"
        />
        <motion.div 
          className="absolute inset-0 bg-black/60 flex items-center justify-center"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <Play className="w-12 h-12 text-white" />
        </motion.div>
        <motion.button
          onClick={handleFavoriteToggle}
          className="absolute top-2 right-2 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
          whileTap={{ scale: 0.9 }}
        >
          <Heart 
            size={16} 
            className={`text-white ${isInFavorites ? 'fill-current text-red-500' : ''}`} 
          />
        </motion.button>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-dark-text mb-2 line-clamp-1">{anime.title}</h3>
        
        <div className="flex items-center justify-between text-sm text-dark-muted mb-3">
          {anime.score && (
            <div className="flex items-center space-x-1">
              <Star size={14} className="text-yellow-500" />
              <span>{anime.score}</span>
            </div>
          )}
          {anime.aired?.string && (
            <div className="flex items-center space-x-1">
              <Calendar size={14} />
              <span>{anime.aired.string.split(' to ')[0]}</span>
            </div>
          )}
        </div>

        {anime.genres && (
          <div className="flex flex-wrap gap-1 mb-3">
            {anime.genres.slice(0, 3).map((genre) => (
              <span
                key={genre.name}
                className="px-2 py-1 bg-dark-border text-xs text-dark-text rounded"
              >
                {genre.name}
              </span>
            ))}
          </div>
        )}

        <p className="text-sm text-dark-muted line-clamp-3">
          {anime.synopsis}
        </p>
      </div>
    </Card>
  );
};

