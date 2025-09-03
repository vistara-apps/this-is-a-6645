import React, { useState, useEffect } from 'react';
import { Link, useLoaderData } from '@remix-run/react';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { AnimeCard } from '../components/anime/AnimeCard';
import { useUser } from '../contexts/UserContext';
import { useAnime } from '../contexts/AnimeContext';
import { Plus, Search, ArrowRight, Layout } from 'lucide-react';
import { getPopularAnime } from '../services/animeService.server';

export async function loader() {
  const popularAnime = await getPopularAnime(6);
  return { popularAnime };
}

export default function Dashboard() {
  const { popularAnime: initialPopularAnime } = useLoaderData();
  const { user, sites } = useUser();
  const { popularAnime, searchAnime, searchResults, loading } = useAnime();
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    if (searchQuery) {
      const timer = setTimeout(() => {
        searchAnime(searchQuery);
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [searchQuery, searchAnime]);
  
  const displayedAnime = searchQuery ? searchResults : (popularAnime.length > 0 ? popularAnime : initialPopularAnime);
  
  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-dark-text">Welcome{user ? `, ${user.email.split('@')[0]}` : ''}!</h1>
            <p className="text-dark-muted mt-1">Build and manage your anime streaming websites</p>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6">
              <h3 className="text-lg font-medium text-dark-text mb-2">Your Sites</h3>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold text-primary">{sites.length}</span>
                <Link to="/sites">
                  <Button variant="ghost" size="sm" className="flex items-center">
                    <span className="mr-1">View All</span>
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </Card>
            
            <Card className="p-6">
              <h3 className="text-lg font-medium text-dark-text mb-2">Subscription</h3>
              <div className="flex items-end justify-between">
                <span className="text-xl font-bold text-primary capitalize">{user?.subscription || 'Free'}</span>
                <Link to="/billing">
                  <Button variant="ghost" size="sm" className="flex items-center">
                    <span className="mr-1">Upgrade</span>
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </Card>
            
            <Card className="p-6">
              <h3 className="text-lg font-medium text-dark-text mb-2">Quick Actions</h3>
              <div className="flex flex-col space-y-2">
                <Link to="/sites/create">
                  <Button variant="primary" size="sm" className="w-full flex items-center justify-center">
                    <Plus size={16} className="mr-2" />
                    <span>Create New Site</span>
                  </Button>
                </Link>
                <Link to="/sites">
                  <Button variant="outline" size="sm" className="w-full flex items-center justify-center">
                    <Layout size={16} className="mr-2" />
                    <span>Manage Sites</span>
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
          
          {/* Recent Sites */}
          {sites.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-dark-text">Your Recent Sites</h2>
                <Link to="/sites">
                  <Button variant="ghost" size="sm" className="flex items-center">
                    <span className="mr-1">View All</span>
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sites.slice(0, 3).map((site) => (
                  <Card key={site.siteId} hover className="overflow-hidden">
                    <div className="h-40 bg-dark-border flex items-center justify-center">
                      <Layout size={48} className="text-dark-muted" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-dark-text mb-1">{site.name}</h3>
                      <p className="text-sm text-dark-muted mb-3">{site.subdomain}.animeflow.app</p>
                      <div className="flex space-x-2">
                        <Link to={`/sites/${site.siteId}/edit`}>
                          <Button variant="outline" size="sm">Edit</Button>
                        </Link>
                        <a href={`https://${site.subdomain}.animeflow.app`} target="_blank" rel="noopener noreferrer">
                          <Button variant="primary" size="sm">Visit</Button>
                        </a>
                      </div>
                    </div>
                  </Card>
                ))}
                
                {sites.length < 3 && (
                  <Link to="/sites/create">
                    <Card hover className="h-full flex flex-col items-center justify-center p-6 border-2 border-dashed border-dark-border">
                      <Plus size={48} className="text-dark-muted mb-4" />
                      <h3 className="font-semibold text-dark-text mb-1">Create New Site</h3>
                      <p className="text-sm text-dark-muted text-center">Start building your anime website</p>
                    </Card>
                  </Link>
                )}
              </div>
            </div>
          )}
          
          {/* Anime Content */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-dark-text">Discover Anime</h2>
              <div className="relative w-64">
                <Input
                  placeholder="Search anime..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-muted" />
              </div>
            </div>
            
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : displayedAnime.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedAnime.map((anime) => (
                  <AnimeCard key={anime.mal_id} anime={anime} />
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <p className="text-dark-muted mb-4">No anime found. Try a different search term.</p>
                <Button variant="outline" onClick={() => setSearchQuery('')}>
                  Clear Search
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

