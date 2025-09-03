import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useUser } from '../contexts/UserContext';
import { useAnime } from '../contexts/AnimeContext';
import { AnimeCard } from '../components/anime/AnimeCard';
import { 
  Globe, 
  Heart, 
  TrendingUp, 
  Users, 
  Plus,
  BarChart3,
  Clock,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { user, sites, subscription } = useUser();
  const { popularAnime, favorites, loading } = useAnime();
  const navigate = useNavigate();

  const stats = [
    {
      icon: Globe,
      label: 'Active Sites',
      value: sites.length,
      color: 'text-blue-500'
    },
    {
      icon: Heart,
      label: 'Favorites',
      value: favorites.length,
      color: 'text-red-500'
    },
    {
      icon: TrendingUp,
      label: 'This Month',
      value: '2.4k',
      subtext: 'views',
      color: 'text-green-500'
    },
    {
      icon: Users,
      label: 'Subscribers',
      value: '156',
      color: 'text-purple-500'
    }
  ];

  const recentActivity = [
    { action: 'Created new site', target: 'My Anime Hub', time: '2 hours ago' },
    { action: 'Added anime', target: 'Demon Slayer', time: '5 hours ago' },
    { action: 'Updated template', target: 'Cyberpunk Theme', time: '1 day ago' },
    { action: 'Gained follower', target: 'anime_lover_42', time: '2 days ago' }
  ];

  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-dark-text">Welcome back, {user?.email?.split('@')[0]}</h1>
              <p className="text-dark-muted mt-1">
                Manage your anime universe from here
              </p>
            </div>
            <Button 
              variant="primary"
              onClick={() => navigate('/sites/create')}
              className="flex items-center space-x-2"
            >
              <Plus size={18} />
              <span>Create Site</span>
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-dark-muted text-sm font-medium">{stat.label}</p>
                      <div className="flex items-baseline space-x-2">
                        <p className="text-2xl font-bold text-dark-text">{stat.value}</p>
                        {stat.subtext && (
                          <span className="text-dark-muted text-sm">{stat.subtext}</span>
                        )}
                      </div>
                    </div>
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Sites */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-dark-text">Your Sites</h2>
                <Button variant="ghost" size="sm" onClick={() => navigate('/sites')}>
                  View All
                </Button>
              </div>
              
              {sites.length === 0 ? (
                <div className="text-center py-8">
                  <Globe className="w-12 h-12 text-dark-muted mx-auto mb-3" />
                  <h3 className="text-dark-text font-medium mb-2">No sites yet</h3>
                  <p className="text-dark-muted text-sm mb-4">
                    Create your first anime website to get started
                  </p>
                  <Button variant="primary" onClick={() => navigate('/sites/create')}>
                    Create Your First Site
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {sites.slice(0, 3).map((site) => (
                    <div
                      key={site.siteId}
                      className="flex items-center justify-between p-3 rounded-lg border border-dark-border hover:bg-dark-border/50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/sites/${site.siteId}`)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                          <Globe className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-medium text-dark-text">{site.name}</h3>
                          <p className="text-sm text-dark-muted">{site.subdomain}.animeflow.app</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-dark-text font-medium">Active</div>
                        <div className="text-xs text-dark-muted">Updated {new Date(site.updatedAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-dark-text mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm text-dark-text">
                        <span className="font-medium">{activity.action}</span>{' '}
                        <span className="text-primary">{activity.target}</span>
                      </p>
                      <p className="text-xs text-dark-muted">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Trending Anime */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-dark-text">Trending Anime</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('/favorites')}>
                View All
              </Button>
            </div>
            
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-dark-border rounded-lg h-64 mb-3" />
                    <div className="bg-dark-border rounded h-4 mb-2" />
                    <div className="bg-dark-border rounded h-3 w-2/3" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {popularAnime.slice(0, 4).map((anime) => (
                  <AnimeCard 
                    key={anime.mal_id} 
                    anime={anime} 
                    variant="grid"
                    onSelect={() => navigate(`/anime/${anime.mal_id}`)}
                  />
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppShell>
  );
};