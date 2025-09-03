import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Check, Eye } from 'lucide-react';

export const TemplateCard = ({ 
  template, 
  variant = 'default', 
  isSelected = false, 
  onSelect, 
  onPreview 
}) => {
  // Server-side rendering fallback
  if (typeof window === 'undefined') {
    return (
      <Card 
        className={`relative ${isSelected ? 'ring-2 ring-primary' : ''}`}
      >
        <div className="relative">
          <img
            src={template.preview}
            alt={template.name}
            className="w-full h-48 object-cover"
          />
          
          {isSelected && (
            <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Check size={14} className="text-white" />
            </div>
          )}
        </div>
        
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-dark-text">{template.name}</h3>
            {template.isPro && (
              <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded font-medium">
                PRO
              </span>
            )}
          </div>
          
          <p className="text-sm text-dark-muted mb-4">{template.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {template.features.slice(0, 3).map((feature) => (
              <span
                key={feature}
                className="px-2 py-1 bg-dark-border text-xs text-dark-text rounded"
              >
                {feature}
              </span>
            ))}
          </div>
          
          <Button 
            variant={isSelected ? 'primary' : 'outline'} 
            className="w-full"
            disabled={isSelected}
          >
            {isSelected ? 'Selected' : 'Select Template'}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card 
      hover={!isSelected} 
      className={`relative ${isSelected ? 'ring-2 ring-primary' : ''}`}
    >
      <div className="relative">
        <img
          src={template.preview}
          alt={template.name}
          className="w-full h-48 object-cover"
        />
        
        {isSelected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Check size={14} className="text-white" />
          </div>
        )}
        
        <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-200 flex items-center justify-center space-x-2">
          <Button variant="secondary" size="sm" onClick={() => onPreview?.(template)}>
            <Eye size={16} className="mr-1" />
            Preview
          </Button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-dark-text">{template.name}</h3>
          {template.isPro && (
            <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded font-medium">
              PRO
            </span>
          )}
        </div>
        
        <p className="text-sm text-dark-muted mb-4">{template.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {template.features.slice(0, 3).map((feature) => (
            <span
              key={feature}
              className="px-2 py-1 bg-dark-border text-xs text-dark-text rounded"
            >
              {feature}
            </span>
          ))}
        </div>
        
        <Button 
          variant={isSelected ? 'primary' : 'outline'} 
          className="w-full"
          onClick={() => onSelect?.(template)}
          disabled={isSelected}
        >
          {isSelected ? 'Selected' : 'Select Template'}
        </Button>
      </div>
    </Card>
  );
};

