import React, { useState } from 'react';
import { Link } from '@remix-run/react';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useUser } from '../contexts/UserContext';
import { Plus, Search, Layout, Edit, ExternalLink, Trash2, MoreVertical } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import toast from 'react-hot-toast';

export default function Sites() {
  const { sites, deleteSite } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [siteToDelete, setSiteToDelete] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showActionsMenu, setShowActionsMenu] = useState(null);
  
  const filteredSites = sites.filter(site => 
    site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    site.subdomain.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleDeleteSite = () => {
    if (siteToDelete) {
      deleteSite(siteToDelete.siteId);
      toast.success(`${siteToDelete.name} has been deleted`);
      setShowDeleteModal(false);
      setSiteToDelete(null);
    }
  };
  
  const openDeleteModal = (site) => {
    setSiteToDelete(site);
    setShowDeleteModal(true);
    setShowActionsMenu(null);
  };
  
  const toggleActionsMenu = (siteId) => {
    setShowActionsMenu(showActionsMenu === siteId ? null : siteId);
  };
  
  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 space-y-4 md:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-dark-text">My Sites</h1>
              <p className="text-dark-muted mt-1">Manage your anime streaming websites</p>
            </div>
            
            <div className="flex space-x-4">
              <div className="relative w-64">
                <Input
                  placeholder="Search sites..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-muted" />
              </div>
              
              <Link to="/sites/create">
                <Button variant="primary" className="flex items-center">
                  <Plus size={18} className="mr-2" />
                  <span>Create Site</span>
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Sites Grid */}
          {filteredSites.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSites.map((site) => (
                <Card key={site.siteId} className="overflow-hidden">
                  <div className="h-40 bg-dark-border flex items-center justify-center">
                    <Layout size={48} className="text-dark-muted" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-dark-text mb-1">{site.name}</h3>
                        <p className="text-sm text-dark-muted">{site.subdomain}.animeflow.app</p>
                        <p className="text-xs text-dark-muted mt-1">
                          Created: {new Date(site.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      
                      <div className="relative">
                        <button
                          onClick={() => toggleActionsMenu(site.siteId)}
                          className="p-2 text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors"
                        >
                          <MoreVertical size={18} />
                        </button>
                        
                        {showActionsMenu === site.siteId && (
                          <div className="absolute right-0 mt-2 w-48 bg-dark-surface border border-dark-border rounded-md shadow-dark-card z-10">
                            <Link 
                              to={`/sites/${site.siteId}/edit`}
                              className="flex items-center px-4 py-2 text-dark-text hover:bg-dark-border transition-colors"
                            >
                              <Edit size={16} className="mr-2" />
                              <span>Edit Site</span>
                            </Link>
                            <a 
                              href={`https://${site.subdomain}.animeflow.app`} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center px-4 py-2 text-dark-text hover:bg-dark-border transition-colors"
                            >
                              <ExternalLink size={16} className="mr-2" />
                              <span>Visit Site</span>
                            </a>
                            <button 
                              onClick={() => openDeleteModal(site)}
                              className="flex items-center px-4 py-2 text-red-500 hover:bg-dark-border transition-colors w-full text-left"
                            >
                              <Trash2 size={16} className="mr-2" />
                              <span>Delete Site</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex space-x-2 mt-4">
                      <Link to={`/sites/${site.siteId}/edit`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full">
                          <Edit size={16} className="mr-2" />
                          <span>Edit</span>
                        </Button>
                      </Link>
                      <a 
                        href={`https://${site.subdomain}.animeflow.app`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <Button variant="primary" size="sm" className="w-full">
                          <ExternalLink size={16} className="mr-2" />
                          <span>Visit</span>
                        </Button>
                      </a>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              {searchQuery ? (
                <div>
                  <p className="text-dark-muted mb-4">No sites found matching "{searchQuery}"</p>
                  <Button variant="outline" onClick={() => setSearchQuery('')}>
                    Clear Search
                  </Button>
                </div>
              ) : (
                <div>
                  <Layout size={64} className="text-dark-muted mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-dark-text mb-2">No Sites Yet</h2>
                  <p className="text-dark-muted mb-6">Create your first anime streaming website</p>
                  <Link to="/sites/create">
                    <Button variant="primary">
                      <Plus size={18} className="mr-2" />
                      <span>Create Site</span>
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Site"
      >
        <div>
          <p className="text-dark-text mb-4">
            Are you sure you want to delete <span className="font-semibold">{siteToDelete?.name}</span>?
          </p>
          <p className="text-dark-muted mb-6">This action cannot be undone.</p>
          
          <div className="flex space-x-4 justify-end">
            <Button 
              variant="outline" 
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button 
              variant="danger" 
              onClick={handleDeleteSite}
            >
              Delete Site
            </Button>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}

