import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useUser } from '../contexts/UserContext';
import { 
  Globe, 
  Plus, 
  Settings, 
  ExternalLink, 
  MoreVertical,
  Eye,
  Trash2,
  Edit3
} from 'lucide-react';

export const Sites = () => {
  const { sites, subscription } = useUser();
  const navigate = useNavigate();
  const [selectedSite, setSelectedSite] = useState(null);

  const canCreateMore = subscription === 'pro' || subscription === 'enterprise' || sites.length === 0;

  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-dark-text">My Sites</h1>
              <p className="text-dark-muted mt-1">
                Manage your anime websites ({sites.length} {subscription === 'free' ? '/ 1' : 'sites'})
              </p>
            </div>
            <Button 
              variant="primary"
              onClick={() => navigate('/sites/create')}
              disabled={!canCreateMore}
              className="flex items-center space-x-2"
            >
              <Plus size={18} />
              <span>Create Site</span>
            </Button>
          </div>

          {/* Upgrade Notice for Free Users */}
          {subscription === 'free' && sites.length >= 1 && (
            <Card className="p-4 border-accent/20 bg-accent/5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-dark-text">Upgrade to Pro</h3>
                  <p className="text-sm text-dark-muted">
                    Create unlimited sites, access premium templates, and more
                  </p>
                </div>
                <Button 
                  variant="accent"
                  onClick={() => navigate('/billing')}
                >
                  Upgrade Now
                </Button>
              </div>
            </Card>
          )}

          {/* Sites Grid */}
          {sites.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Globe className="w-16 h-16 text-dark-muted mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-dark-text mb-2">
                No sites created yet
              </h2>
              <p className="text-dark-muted mb-6 max-w-md mx-auto">
                Create your first anime website and start building your community. 
                Choose from beautiful templates and customize everything to your liking.
              </p>
              <Button 
                variant="primary" 
                onClick={() => navigate('/sites/create')}
                className="flex items-center space-x-2"
              >
                <Plus size={18} />
                <span>Create Your First Site</span>
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sites.map((site, index) => (
                <motion.div
                  key={site.siteId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card hover className="overflow-hidden">
                    {/* Site Preview */}
                    <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                      <div className="absolute inset-0 bg-dark-surface/80 flex items-center justify-center">
                        <Globe className="w-12 h-12 text-dark-muted" />
                      </div>
                      <div className="absolute top-4 right-4">
                        <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                          <MoreVertical size={16} />
                        </Button>
                      </div>
                    </div>

                    {/* Site Info */}
                    <div className="p-6">
                      <div className="mb-4">
                        <h3 className="text-lg font-semibold text-dark-text mb-1">
                          {site.name}
                        </h3>
                        <p className="text-sm text-dark-muted">
                          {site.subdomain}.animeflow.app
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-sm text-dark-muted mb-4">
                        <span>Updated {new Date(site.updatedAt).toLocaleDateString()}</span>
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                          Active
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => navigate(`/sites/${site.siteId}/edit`)}
                        >
                          <Edit3 size={14} className="mr-1" />
                          Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => window.open(`https://${site.subdomain}.animeflow.app`, '_blank')}
                        >
                          <ExternalLink size={14} />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigate(`/sites/${site.siteId}`)}
                        >
                          <Eye size={14} />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}

              {/* Create New Site Card */}
              {canCreateMore && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: sites.length * 0.1 }}
                >
                  <Card 
                    hover 
                    className="h-full flex items-center justify-center p-6 border-dashed border-2 border-dark-border cursor-pointer"
                    onClick={() => navigate('/sites/create')}
                  >
                    <div className="text-center">
                      <Plus className="w-12 h-12 text-dark-muted mx-auto mb-3" />
                      <h3 className="font-medium text-dark-text mb-1">Create New Site</h3>
                      <p className="text-sm text-dark-muted">
                        Start with a template
                      </p>
                    </div>
                  </Card>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};