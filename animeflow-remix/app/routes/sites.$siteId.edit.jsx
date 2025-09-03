import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from '@remix-run/react';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { SiteBuilder } from '../components/builder/SiteBuilder';
import { useUser } from '../contexts/UserContext';
import { ArrowLeft, Save, Eye, Trash2, Settings, Layout, Database } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import toast from 'react-hot-toast';

export default function EditSite() {
  const { siteId } = useParams();
  const navigate = useNavigate();
  const { sites, updateSite, deleteSite } = useUser();
  
  const [site, setSite] = useState(null);
  const [activeTab, setActiveTab] = useState('builder');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form state
  const [siteName, setSiteName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [customDomain, setCustomDomain] = useState('');
  const [siteElements, setSiteElements] = useState([]);
  
  useEffect(() => {
    const currentSite = sites.find(s => s.siteId === siteId);
    if (currentSite) {
      setSite(currentSite);
      setSiteName(currentSite.name);
      setSubdomain(currentSite.subdomain);
      setCustomDomain(currentSite.customDomain || '');
      setSiteElements(currentSite.contentData || []);
    } else {
      navigate('/sites');
    }
  }, [siteId, sites, navigate]);
  
  const handleSave = async () => {
    if (!siteName || !subdomain) {
      toast.error('Site name and subdomain are required');
      return;
    }
    
    setIsLoading(true);
    try {
      const updates = {
        name: siteName,
        subdomain: subdomain.toLowerCase(),
        customDomain: customDomain || null,
        contentData: siteElements,
        updatedAt: new Date().toISOString()
      };
      
      await updateSite(siteId, updates);
      toast.success('Site updated successfully');
    } catch (error) {
      console.error('Error updating site:', error);
      toast.error('Failed to update site');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDeleteSite = async () => {
    setIsLoading(true);
    try {
      await deleteSite(siteId);
      toast.success('Site deleted successfully');
      navigate('/sites');
    } catch (error) {
      console.error('Error deleting site:', error);
      toast.error('Failed to delete site');
    } finally {
      setIsLoading(false);
      setShowDeleteModal(false);
    }
  };
  
  const handleBuilderSave = (elements) => {
    setSiteElements(elements);
    toast.success('Layout saved');
  };
  
  if (!site) {
    return (
      <AppShell variant="withSidebar">
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-dark-muted">Loading site...</p>
          </div>
        </div>
      </AppShell>
    );
  }
  
  return (
    <AppShell variant="withSidebar">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="bg-dark-surface border-b border-dark-border p-4">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/sites')}
                className="p-2"
              >
                <ArrowLeft size={20} />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-dark-text">{site.name}</h1>
                <p className="text-dark-muted text-sm">{site.subdomain}.animeflow.app</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <Button 
                variant="outline" 
                onClick={() => setShowPreviewModal(true)}
                className="flex items-center"
              >
                <Eye size={16} className="mr-2" />
                <span>Preview</span>
              </Button>
              
              <Button 
                variant="primary" 
                onClick={handleSave}
                disabled={isLoading}
                className="flex items-center"
              >
                <Save size={16} className="mr-2" />
                <span>{isLoading ? 'Saving...' : 'Save Changes'}</span>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="bg-dark-surface border-b border-dark-border">
          <div className="max-w-6xl mx-auto">
            <div className="flex overflow-x-auto">
              <button
                className={`px-4 py-3 font-medium text-sm border-b-2 ${
                  activeTab === 'builder' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-dark-muted hover:text-dark-text'
                }`}
                onClick={() => setActiveTab('builder')}
              >
                <Layout size={16} className="inline mr-2" />
                <span>Site Builder</span>
              </button>
              
              <button
                className={`px-4 py-3 font-medium text-sm border-b-2 ${
                  activeTab === 'content' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-dark-muted hover:text-dark-text'
                }`}
                onClick={() => setActiveTab('content')}
              >
                <Database size={16} className="inline mr-2" />
                <span>Content</span>
              </button>
              
              <button
                className={`px-4 py-3 font-medium text-sm border-b-2 ${
                  activeTab === 'settings' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-dark-muted hover:text-dark-text'
                }`}
                onClick={() => setActiveTab('settings')}
              >
                <Settings size={16} className="inline mr-2" />
                <span>Settings</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Tab Content */}
        <div className="flex-1 overflow-auto">
          {activeTab === 'builder' && (
            <div className="h-full">
              <SiteBuilder 
                initialElements={siteElements} 
                onSave={handleBuilderSave} 
              />
            </div>
          )}
          
          {activeTab === 'content' && (
            <div className="p-6">
              <div className="max-w-6xl mx-auto">
                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-6">Content Management</h2>
                  
                  <div className="mb-8">
                    <h3 className="font-medium text-lg mb-4">Anime Content</h3>
                    <p className="text-dark-muted mb-4">
                      Add and manage anime content for your site. This content will be available to use in your site builder.
                    </p>
                    
                    <Button variant="primary">
                      Add Anime Content
                    </Button>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-lg mb-4">Import Content</h3>
                    <p className="text-dark-muted mb-4">
                      Import anime data from external sources or upload your own content.
                    </p>
                    
                    <div className="flex space-x-4">
                      <Button variant="outline">
                        Import from MyAnimeList
                      </Button>
                      <Button variant="outline">
                        Upload CSV
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="p-6">
              <div className="max-w-6xl mx-auto">
                <Card className="p-6 mb-6">
                  <h2 className="text-xl font-semibold mb-6">Site Settings</h2>
                  
                  <div className="space-y-6">
                    <Input
                      label="Site Name"
                      value={siteName}
                      onChange={(e) => setSiteName(e.target.value)}
                      required
                    />
                    
                    <div>
                      <label className="block text-sm font-medium text-dark-text mb-1">
                        Subdomain
                      </label>
                      <div className="flex items-center space-x-2">
                        <Input
                          placeholder="mysite"
                          value={subdomain}
                          onChange={(e) => setSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                          className="flex-1"
                        />
                        <span className="text-dark-muted">.animeflow.app</span>
                      </div>
                    </div>
                    
                    <Input
                      label="Custom Domain (Pro)"
                      placeholder="www.yourdomain.com"
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value)}
                      disabled={site.subscription === 'free'}
                    />
                    
                    <div className="pt-4">
                      <Button 
                        variant="primary" 
                        onClick={handleSave}
                        disabled={isLoading}
                        className="flex items-center"
                      >
                        <Save size={16} className="mr-2" />
                        <span>{isLoading ? 'Saving...' : 'Save Settings'}</span>
                      </Button>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-6 border border-red-500/20">
                  <h2 className="text-xl font-semibold mb-6 text-red-500">Danger Zone</h2>
                  
                  <p className="text-dark-muted mb-6">
                    Permanently delete this site and all of its contents. This action cannot be undone.
                  </p>
                  
                  <Button 
                    variant="danger" 
                    onClick={() => setShowDeleteModal(true)}
                    className="flex items-center"
                  >
                    <Trash2 size={16} className="mr-2" />
                    <span>Delete Site</span>
                  </Button>
                </Card>
              </div>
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
            Are you sure you want to delete <span className="font-semibold">{site.name}</span>?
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
              disabled={isLoading}
            >
              {isLoading ? 'Deleting...' : 'Delete Site'}
            </Button>
          </div>
        </div>
      </Modal>
      
      {/* Preview Modal */}
      <Modal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        title="Site Preview"
        variant="large"
      >
        <div>
          <div className="bg-dark-border rounded-md p-4 mb-4">
            <p className="text-center text-dark-muted">
              Preview of <span className="font-semibold">{site.name}</span> at {site.subdomain}.animeflow.app
            </p>
          </div>
          
          <div className="bg-white rounded-md h-96 flex items-center justify-center">
            <p className="text-gray-500">Site preview would appear here</p>
          </div>
          
          <div className="flex justify-end mt-6">
            <Button variant="primary" onClick={() => setShowPreviewModal(false)}>
              Close Preview
            </Button>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}

