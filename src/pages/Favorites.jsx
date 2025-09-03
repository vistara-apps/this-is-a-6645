import React, { useState } from 'react';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { AnimeCard } from '../components/anime/AnimeCard';
import { useAnime } from '../contexts/AnimeContext';
import { Heart, Search, Grid, List } from 'lucide-react';
import { motion } from 'framer-motion';

export const Favorites = () => {
  const { favorites, searchAnime, searchResults } = useAnime();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showSearch, setShowSearch] = useState(false);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query) {
      searchAnime(query);
      setShowSearch(true);
    } else {
      setShowSearch(false);
    }
  };

  const displayAnime = showSearch ? searchResults : favorites;

  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-dark-text">
                {showSearch ? 'Search Results' : 'My Favorites'}
              </h1>
              <p className="text-dark-muted mt-1">
                {showSearch 
                  ? `Found ${searchResults.length} results for "${searchQuery}"`
                  : `${favorites.length} anime in your favorites`
                }
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center bg-dark-surface rounded-lg border border-dark-border">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid size={16} />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List size={16} />
                </Button>
              </div>
            </div>
          </div>

          {/* Search */}
          <Card className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-muted" size={18} />
              <Input
                placeholder="Search for anime to add to favorites..."
                value={searchQuery}
                onChange={handleSearch}
                className="pl-10"
              />
            </div>
          </Card>

          {/* Content */}
          {displayAnime.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Heart className="w-16 h-16 text-dark-muted mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-dark-text mb-2">
                {showSearch ? 'No search results' : 'No favorites yet'}
              </h2>
              <p className="text-dark-muted mb-6 max-w-md mx-auto">
                {showSearch 
                  ? 'Try searching with different keywords'
                  : 'Start adding anime to your favorites by exploring popular titles or searching above'
                }
              </p>
              {!showSearch && (
                <Button 
                  variant="primary"
                  onClick={() => document.querySelector('input').focus()}
                >
                  Search Anime
                </Button>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {displayAnime.map((anime, index) => (
                    <motion.div
                      key={anime.mal_id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <AnimeCard anime={anime} variant="grid" />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {displayAnime.map((anime, index) => (
                    <motion.div
                      key={anime.mal_id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <AnimeCard anime={anime} variant="list" />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </AppShell>
  );
};