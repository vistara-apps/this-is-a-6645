import React, { useState } from 'react';
import { useNavigate } from '@remix-run/react';
import { motion } from 'framer-motion';
import { AppShell } from '../components/ui/AppShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { TemplateCard } from '../components/templates/TemplateCard';
import { useUser } from '../contexts/UserContext';
import { templates, getFreeTemplates, getProTemplates } from '../data/templates';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import toast from 'react-hot-toast';

export default function CreateSite() {
  const navigate = useNavigate();
  const { createSite, subscription } = useUser();
  
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [siteName, setSiteName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const availableTemplates = subscription === 'free' ? getFreeTemplates() : templates;

  const handleTemplateSelect = (template) => {
    if (template.isPro && subscription === 'free') {
      toast.error('This template requires a Pro subscription');
      navigate('/billing');
      return;
    }
    setSelectedTemplate(template);
  };

  const handleTemplatePreview = (template) => {
    setPreviewTemplate(template);
    setShowPreview(true);
  };

  const handleCreateSite = async () => {
    if (!siteName || !subdomain || !selectedTemplate) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const siteData = {
        name: siteName,
        subdomain: subdomain.toLowerCase(),
        templateId: selectedTemplate.id,
        themeSettings: selectedTemplate.layout,
        contentData: []
      };

      const newSite = createSite(siteData);
      toast.success('Site created successfully!');
      navigate(`/sites/${newSite.siteId}/edit`);
    } catch (error) {
      toast.error('Failed to create site');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: 1, title: 'Choose Template', description: 'Select a design for your site' },
    { number: 2, title: 'Site Details', description: 'Name your site and set up domain' },
    { number: 3, title: 'Review & Create', description: 'Review and create your site' }
  ];

  return (
    <AppShell variant="withSidebar">
      <div className="h-full overflow-auto p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center space-x-4 mb-8">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/sites')}
              className="p-2"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-dark-text">Create New Site</h1>
              <p className="text-dark-muted mt-1">Build your anime website in minutes</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {steps.map((stepInfo, index) => (
              <div key={stepInfo.number} className="flex items-center">
                <div className="flex items-center space-x-3">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm
                    ${step >= stepInfo.number 
                      ? 'bg-primary text-white' 
                      : 'bg-dark-border text-dark-muted'
                    }
                  `}>
                    {step > stepInfo.number ? <Check size={16} /> : stepInfo.number}
                  </div>
                  <div className="text-center">
                    <div className={`font-medium ${step >= stepInfo.number ? 'text-dark-text' : 'text-dark-muted'}`}>
                      {stepInfo.title}
                    </div>
                    <div className="text-xs text-dark-muted">{stepInfo.description}</div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${step > stepInfo.number ? 'bg-primary' : 'bg-dark-border'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {step === 1 && (
              <div>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-semibold text-dark-text mb-2">Choose Your Template</h2>
                  <p className="text-dark-muted">Select a design that matches your vision</p>
                </div>

                {subscription === 'free' && (
                  <Card className="p-4 mb-6 border-accent/20 bg-accent/5">
                    <div className="text-center">
                      <p className="text-dark-text font-medium mb-2">Free Plan - Limited Templates</p>
                      <p className="text-sm text-dark-muted mb-3">
                        Upgrade to Pro to access all premium templates and features
                      </p>
                      <Button variant="accent" size="sm" onClick={() => navigate('/billing')}>
                        View Pro Templates
                      </Button>
                    </div>
                  </Card>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {availableTemplates.map((template) => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      isSelected={selectedTemplate?.id === template.id}
                      onSelect={handleTemplateSelect}
                      onPreview={handleTemplatePreview}
                    />
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-semibold text-dark-text mb-2">Site Details</h2>
                  <p className="text-dark-muted">Set up your site name and domain</p>
                </div>

                <Card className="p-8">
                  <div className="space-y-6">
                    <Input
                      label="Site Name"
                      placeholder="My Awesome Anime Site"
                      value={siteName}
                      onChange={(e) => setSiteName(e.target.value)}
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
                      <p className="text-xs text-dark-muted mt-1">
                        Your site will be available at {subdomain || 'yoursite'}.animeflow.app
                      </p>
                    </div>

                    {selectedTemplate && (
                      <div className="p-4 bg-dark-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={selectedTemplate.preview} 
                            alt={selectedTemplate.name}
                            className="w-16 h-12 object-cover rounded"
                          />
                          <div>
                            <h3 className="font-medium text-dark-text">{selectedTemplate.name}</h3>
                            <p className="text-sm text-dark-muted">{selectedTemplate.description}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            )}

            {step === 3 && (
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-semibold text-dark-text mb-2">Review & Create</h2>
                  <p className="text-dark-muted">Review your site details before creating</p>
                </div>

                <Card className="p-8">
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-medium text-dark-text mb-2">Site Information</h3>
                        <div className="space-y-3">
                          <div>
                            <span className="text-sm text-dark-muted">Name:</span>
                            <div className="font-medium text-dark-text">{siteName}</div>
                          </div>
                          <div>
                            <span className="text-sm text-dark-muted">URL:</span>
                            <div className="font-medium text-dark-text">{subdomain}.animeflow.app</div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-medium text-dark-text mb-2">Template</h3>
                        {selectedTemplate && (
                          <div className="flex items-center space-x-3">
                            <img 
                              src={selectedTemplate.preview} 
                              alt={selectedTemplate.name}
                              className="w-20 h-15 object-cover rounded"
                            />
                            <div>
                              <div className="font-medium text-dark-text">{selectedTemplate.name}</div>
                              <div className="text-sm text-dark-muted">{selectedTemplate.description}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-dark-border">
                      <Button
                        variant="primary"
                        className="w-full"
                        onClick={handleCreateSite}
                        disabled={loading}
                      >
                        {loading ? 'Creating Site...' : 'Create Site'}
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="flex items-center space-x-2"
            >
              <ArrowLeft size={16} />
              <span>Previous</span>
            </Button>

            {step < 3 ? (
              <Button
                variant="primary"
                onClick={() => setStep(Math.min(3, step + 1))}
                disabled={step === 1 && !selectedTemplate}
                className="flex items-center space-x-2"
              >
                <span>Next</span>
                <ArrowRight size={16} />
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Template Preview Modal */}
      <Modal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        title={previewTemplate?.name}
        variant="large"
      >
        {previewTemplate && (
          <div>
            <img 
              src={previewTemplate.preview} 
              alt={previewTemplate.name}
              className="w-full h-64 object-cover rounded-md mb-4"
            />
            
            <h3 className="text-xl font-semibold text-dark-text mb-2">{previewTemplate.name}</h3>
            <p className="text-dark-muted mb-4">{previewTemplate.description}</p>
            
            <div className="mb-4">
              <h4 className="font-medium text-dark-text mb-2">Features</h4>
              <div className="flex flex-wrap gap-2">
                {previewTemplate.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-2 py-1 bg-dark-border text-sm text-dark-text rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <h4 className="font-medium text-dark-text mb-2">Layout Details</h4>
              <div className="space-y-2 text-sm text-dark-muted">
                <p>Header: {previewTemplate.layout.header.style}</p>
                <p>Hero: {previewTemplate.layout.hero.style}</p>
                <p>Grid: {previewTemplate.layout.grid.columns} columns</p>
                <p>Footer: {previewTemplate.layout.footer.style}</p>
              </div>
            </div>
            
            <div className="flex justify-end space-x-4 mt-6">
              <Button variant="outline" onClick={() => setShowPreview(false)}>
                Close
              </Button>
              <Button 
                variant="primary" 
                onClick={() => {
                  handleTemplateSelect(previewTemplate);
                  setShowPreview(false);
                }}
                disabled={selectedTemplate?.id === previewTemplate.id}
              >
                {selectedTemplate?.id === previewTemplate.id ? 'Selected' : 'Select Template'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}

