import React, { useState } from 'react';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { AnimeCard } from '../components/anime/AnimeCard';
import { useAnime } from '../contexts/AnimeContext';
import { Search, Heart } from 'lucide-react';
import { Modal } from '../components/ui/Modal';

export default function Favorites() {
  const { favorites, removeFromFavorites } = useAnime();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [showAnimeModal, setShowAnimeModal] = useState(false);
  
  const filteredFavorites = favorites.filter(anime => 
    anime.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleAnimeSelect = (anime) => {
    setSelectedAnime(anime);
    setShowAnimeModal(true);
  };
  
  const handleRemoveFromFavorites = () => {
    if (selectedAnime) {
      removeFromFavorites(selectedAnime.mal_id);
      setShowAnimeModal(false);
    }
  };
  
  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 space-y-4 md:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-dark-text">My Favorites</h1>
              <p className="text-dark-muted mt-1">Your favorite anime collection</p>
            </div>
            
            <div className="relative w-64">
              <Input
                placeholder="Search favorites..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
              <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-muted" />
            </div>
          </div>
          
          {/* Favorites Grid */}
          {filteredFavorites.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFavorites.map((anime) => (
                <AnimeCard 
                  key={anime.mal_id} 
                  anime={anime} 
                  onSelect={handleAnimeSelect}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              {searchQuery ? (
                <div>
                  <p className="text-dark-muted mb-4">No favorites found matching "{searchQuery}"</p>
                  <Button variant="outline" onClick={() => setSearchQuery('')}>
                    Clear Search
                  </Button>
                </div>
              ) : (
                <div>
                  <Heart size={64} className="text-dark-muted mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-dark-text mb-2">No Favorites Yet</h2>
                  <p className="text-dark-muted mb-6">
                    Browse anime and add them to your favorites
                  </p>
                  <Button variant="primary" onClick={() => window.location.href = '/dashboard'}>
                    Discover Anime
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Anime Detail Modal */}
      <Modal
        isOpen={showAnimeModal}
        onClose={() => setShowAnimeModal(false)}
        title={selectedAnime?.title}
        variant="large"
      >
        {selectedAnime && (
          <div>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3">
                <img
                  src={selectedAnime.images?.jpg?.image_url}
                  alt={selectedAnime.title}
                  className="w-full h-auto rounded-md"
                />
              </div>
              
              <div className="md:w-2/3">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    {selectedAnime.score && (
                      <span className="px-2 py-1 bg-yellow-500/20 text-yellow-500 text-sm rounded font-medium">
                        ★ {selectedAnime.score}
                      </span>
                    )}
                    
                    {selectedAnime.status && (
                      <span className="px-2 py-1 bg-primary/20 text-primary text-sm rounded font-medium">
                        {selectedAnime.status}
                      </span>
                    )}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRemoveFromFavorites}
                    className="text-red-500 border-red-500"
                  >
                    <Heart size={16} className="mr-2 fill-current" />
                    <span>Remove from Favorites</span>
                  </Button>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-lg font-medium text-dark-text mb-1">Synopsis</h3>
                  <p className="text-dark-muted">{selectedAnime.synopsis}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {selectedAnime.episodes && (
                    <div>
                      <h4 className="text-sm font-medium text-dark-text">Episodes</h4>
                      <p className="text-dark-muted">{selectedAnime.episodes}</p>
                    </div>
                  )}
                  
                  {selectedAnime.aired?.string && (
                    <div>
                      <h4 className="text-sm font-medium text-dark-text">Aired</h4>
                      <p className="text-dark-muted">{selectedAnime.aired.string}</p>
                    </div>
                  )}
                </div>
                
                {selectedAnime.genres && (
                  <div>
                    <h4 className="text-sm font-medium text-dark-text mb-2">Genres</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAnime.genres.map((genre) => (
                        <span
                          key={genre.name}
                          className="px-2 py-1 bg-dark-border text-sm text-dark-text rounded"
                        >
                          {genre.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex justify-end mt-6">
              <Button variant="primary" onClick={() => setShowAnimeModal(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}

