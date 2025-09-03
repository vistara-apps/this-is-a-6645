import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { 
  Plus, 
  Trash2, 
  Move, 
  Settings, 
  Layout, 
  Image, 
  Type, 
  Grid, 
  List, 
  Film,
  Save
} from 'lucide-react';

// Element types for the builder
const ELEMENT_TYPES = {
  HERO: 'hero',
  SECTION: 'section',
  GRID: 'grid',
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video',
  LIST: 'list',
};

// Default elements for new sections
const DEFAULT_ELEMENTS = {
  [ELEMENT_TYPES.HERO]: {
    type: ELEMENT_TYPES.HERO,
    title: 'Hero Section',
    subtitle: 'Welcome to my anime site',
    backgroundImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200',
    showSearch: true,
    style: 'centered',
  },
  [ELEMENT_TYPES.SECTION]: {
    type: ELEMENT_TYPES.SECTION,
    title: 'New Section',
    backgroundColor: 'bg-dark-surface',
    padding: 'py-12',
    children: [],
  },
  [ELEMENT_TYPES.GRID]: {
    type: ELEMENT_TYPES.GRID,
    title: 'Anime Grid',
    columns: 3,
    items: [],
    showTitle: true,
    style: 'cards',
  },
  [ELEMENT_TYPES.TEXT]: {
    type: ELEMENT_TYPES.TEXT,
    content: 'Add your text here',
    style: 'normal',
    alignment: 'left',
  },
  [ELEMENT_TYPES.IMAGE]: {
    type: ELEMENT_TYPES.IMAGE,
    src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600',
    alt: 'Image description',
    caption: '',
    width: 'full',
  },
  [ELEMENT_TYPES.VIDEO]: {
    type: ELEMENT_TYPES.VIDEO,
    src: '',
    title: 'Video Title',
    autoplay: false,
    controls: true,
  },
  [ELEMENT_TYPES.LIST]: {
    type: ELEMENT_TYPES.LIST,
    title: 'List Title',
    items: ['Item 1', 'Item 2', 'Item 3'],
    style: 'bullets',
  },
};

export const SiteBuilder = ({ initialElements = [], onSave }) => {
  const [elements, setElements] = useState(initialElements.length > 0 ? initialElements : [
    { ...DEFAULT_ELEMENTS[ELEMENT_TYPES.HERO], id: 'hero-1' },
    { 
      ...DEFAULT_ELEMENTS[ELEMENT_TYPES.SECTION], 
      id: 'section-1',
      children: [
        { ...DEFAULT_ELEMENTS[ELEMENT_TYPES.GRID], id: 'grid-1' }
      ]
    }
  ]);
  
  const [selectedElement, setSelectedElement] = useState(null);
  const [editingElement, setEditingElement] = useState(null);
  
  // Handle drag and drop
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    const reorderedElements = [...elements];
    const [movedElement] = reorderedElements.splice(result.source.index, 1);
    reorderedElements.splice(result.destination.index, 0, movedElement);
    
    setElements(reorderedElements);
  };
  
  // Add a new element
  const handleAddElement = (type) => {
    const newElement = {
      ...DEFAULT_ELEMENTS[type],
      id: `${type}-${Date.now()}`,
    };
    
    setElements([...elements, newElement]);
    setSelectedElement(newElement.id);
    setEditingElement(newElement);
  };
  
  // Remove an element
  const handleRemoveElement = (id) => {
    const updatedElements = elements.filter(element => element.id !== id);
    setElements(updatedElements);
    
    if (selectedElement === id) {
      setSelectedElement(null);
      setEditingElement(null);
    }
  };
  
  // Select an element for editing
  const handleSelectElement = (id) => {
    setSelectedElement(id);
    const element = elements.find(el => el.id === id);
    setEditingElement(element);
  };
  
  // Update element properties
  const handleUpdateElement = (id, updates) => {
    const updatedElements = elements.map(element => 
      element.id === id ? { ...element, ...updates } : element
    );
    
    setElements(updatedElements);
    
    if (editingElement && editingElement.id === id) {
      setEditingElement({ ...editingElement, ...updates });
    }
  };
  
  // Save the site layout
  const handleSave = () => {
    if (onSave) {
      onSave(elements);
    }
  };
  
  // Render element based on type
  const renderElement = (element) => {
    switch (element.type) {
      case ELEMENT_TYPES.HERO:
        return (
          <div 
            className="relative h-96 flex items-center justify-center bg-cover bg-center text-white"
            style={{ backgroundImage: `url(${element.backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 text-center px-4">
              <h1 className="text-4xl font-bold mb-4">{element.title}</h1>
              <p className="text-xl mb-6">{element.subtitle}</p>
              {element.showSearch && (
                <div className="max-w-md mx-auto">
                  <Input 
                    placeholder="Search anime..." 
                    className="bg-white/20 border-white/30 text-white placeholder-white/70"
                  />
                </div>
              )}
            </div>
          </div>
        );
        
      case ELEMENT_TYPES.SECTION:
        return (
          <div className={`${element.backgroundColor} ${element.padding}`}>
            <div className="max-w-6xl mx-auto px-4">
              {element.children.map(child => (
                <div key={child.id} className="mb-8">
                  {renderElement(child)}
                </div>
              ))}
            </div>
          </div>
        );
        
      case ELEMENT_TYPES.GRID:
        return (
          <div>
            {element.showTitle && (
              <h2 className="text-2xl font-semibold mb-6">{element.title}</h2>
            )}
            <div className={`grid grid-cols-1 md:grid-cols-${element.columns} gap-6`}>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Card key={i} className="h-64 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 bg-dark-border rounded-full flex items-center justify-center mx-auto mb-4">
                      <Film size={24} className="text-dark-muted" />
                    </div>
                    <h3 className="font-medium">Anime Title {i}</h3>
                    <p className="text-sm text-dark-muted mt-1">Sample anime item</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
        
      case ELEMENT_TYPES.TEXT:
        return (
          <div className={`text-${element.alignment}`}>
            <div 
              className={element.style === 'heading' ? 'text-2xl font-bold' : 'text-base'}
              dangerouslySetInnerHTML={{ __html: element.content }}
            />
          </div>
        );
        
      case ELEMENT_TYPES.IMAGE:
        return (
          <div className={`w-${element.width}`}>
            <img 
              src={element.src} 
              alt={element.alt} 
              className="rounded-md w-full"
            />
            {element.caption && (
              <p className="text-sm text-dark-muted mt-2">{element.caption}</p>
            )}
          </div>
        );
        
      case ELEMENT_TYPES.VIDEO:
        return (
          <div>
            <h3 className="font-medium mb-2">{element.title}</h3>
            <div className="aspect-w-16 aspect-h-9 bg-dark-border rounded-md flex items-center justify-center">
              <Film size={48} className="text-dark-muted" />
            </div>
          </div>
        );
        
      case ELEMENT_TYPES.LIST:
        return (
          <div>
            <h3 className="font-medium mb-2">{element.title}</h3>
            <ul className={element.style === 'bullets' ? 'list-disc pl-5' : 'list-decimal pl-5'}>
              {element.items.map((item, index) => (
                <li key={index} className="mb-1">{item}</li>
              ))}
            </ul>
          </div>
        );
        
      default:
        return <div>Unknown element type</div>;
    }
  };
  
  // Render element editor based on type
  const renderElementEditor = () => {
    if (!editingElement) return null;
    
    const commonFields = (
      <div className="mb-4">
        <Button 
          variant="danger" 
          size="sm" 
          onClick={() => handleRemoveElement(editingElement.id)}
          className="w-full flex items-center justify-center"
        >
          <Trash2 size={16} className="mr-2" />
          <span>Remove Element</span>
        </Button>
      </div>
    );
    
    switch (editingElement.type) {
      case ELEMENT_TYPES.HERO:
        return (
          <div>
            <h3 className="font-medium text-lg mb-4">Edit Hero Section</h3>
            
            <div className="space-y-4">
              <Input
                label="Title"
                value={editingElement.title}
                onChange={(e) => handleUpdateElement(editingElement.id, { title: e.target.value })}
              />
              
              <Input
                label="Subtitle"
                value={editingElement.subtitle}
                onChange={(e) => handleUpdateElement(editingElement.id, { subtitle: e.target.value })}
              />
              
              <Input
                label="Background Image URL"
                value={editingElement.backgroundImage}
                onChange={(e) => handleUpdateElement(editingElement.id, { backgroundImage: e.target.value })}
              />
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="showSearch"
                  checked={editingElement.showSearch}
                  onChange={(e) => handleUpdateElement(editingElement.id, { showSearch: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="showSearch">Show Search Bar</label>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Style</label>
                <select
                  value={editingElement.style}
                  onChange={(e) => handleUpdateElement(editingElement.id, { style: e.target.value })}
                  className="w-full bg-dark-surface border border-dark-border rounded-md px-4 py-2"
                >
                  <option value="centered">Centered</option>
                  <option value="left-aligned">Left Aligned</option>
                  <option value="right-aligned">Right Aligned</option>
                  <option value="fullscreen">Fullscreen</option>
                </select>
              </div>
            </div>
            
            {commonFields}
          </div>
        );
        
      case ELEMENT_TYPES.GRID:
        return (
          <div>
            <h3 className="font-medium text-lg mb-4">Edit Grid</h3>
            
            <div className="space-y-4">
              <Input
                label="Title"
                value={editingElement.title}
                onChange={(e) => handleUpdateElement(editingElement.id, { title: e.target.value })}
              />
              
              <div>
                <label className="block text-sm font-medium mb-1">Columns</label>
                <select
                  value={editingElement.columns}
                  onChange={(e) => handleUpdateElement(editingElement.id, { columns: parseInt(e.target.value) })}
                  className="w-full bg-dark-surface border border-dark-border rounded-md px-4 py-2"
                >
                  <option value="1">1 Column</option>
                  <option value="2">2 Columns</option>
                  <option value="3">3 Columns</option>
                  <option value="4">4 Columns</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Style</label>
                <select
                  value={editingElement.style}
                  onChange={(e) => handleUpdateElement(editingElement.id, { style: e.target.value })}
                  className="w-full bg-dark-surface border border-dark-border rounded-md px-4 py-2"
                >
                  <option value="cards">Cards</option>
                  <option value="minimal">Minimal</option>
                  <option value="featured">Featured</option>
                </select>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="showTitle"
                  checked={editingElement.showTitle}
                  onChange={(e) => handleUpdateElement(editingElement.id, { showTitle: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="showTitle">Show Title</label>
              </div>
            </div>
            
            {commonFields}
          </div>
        );
        
      case ELEMENT_TYPES.TEXT:
        return (
          <div>
            <h3 className="font-medium text-lg mb-4">Edit Text</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Content</label>
                <textarea
                  value={editingElement.content}
                  onChange={(e) => handleUpdateElement(editingElement.id, { content: e.target.value })}
                  className="w-full bg-dark-surface border border-dark-border rounded-md px-4 py-2 min-h-[100px]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Style</label>
                <select
                  value={editingElement.style}
                  onChange={(e) => handleUpdateElement(editingElement.id, { style: e.target.value })}
                  className="w-full bg-dark-surface border border-dark-border rounded-md px-4 py-2"
                >
                  <option value="normal">Normal</option>
                  <option value="heading">Heading</option>
                  <option value="quote">Quote</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Alignment</label>
                <select
                  value={editingElement.alignment}
                  onChange={(e) => handleUpdateElement(editingElement.id, { alignment: e.target.value })}
                  className="w-full bg-dark-surface border border-dark-border rounded-md px-4 py-2"
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
            </div>
            
            {commonFields}
          </div>
        );
        
      case ELEMENT_TYPES.IMAGE:
        return (
          <div>
            <h3 className="font-medium text-lg mb-4">Edit Image</h3>
            
            <div className="space-y-4">
              <Input
                label="Image URL"
                value={editingElement.src}
                onChange={(e) => handleUpdateElement(editingElement.id, { src: e.target.value })}
              />
              
              <Input
                label="Alt Text"
                value={editingElement.alt}
                onChange={(e) => handleUpdateElement(editingElement.id, { alt: e.target.value })}
              />
              
              <Input
                label="Caption (optional)"
                value={editingElement.caption}
                onChange={(e) => handleUpdateElement(editingElement.id, { caption: e.target.value })}
              />
              
              <div>
                <label className="block text-sm font-medium mb-1">Width</label>
                <select
                  value={editingElement.width}
                  onChange={(e) => handleUpdateElement(editingElement.id, { width: e.target.value })}
                  className="w-full bg-dark-surface border border-dark-border rounded-md px-4 py-2"
                >
                  <option value="full">Full Width</option>
                  <option value="1/2">Half Width</option>
                  <option value="1/3">One Third</option>
                  <option value="2/3">Two Thirds</option>
                </select>
              </div>
            </div>
            
            {commonFields}
          </div>
        );
        
      default:
        return (
          <div>
            <h3 className="font-medium text-lg mb-4">Edit Element</h3>
            <p className="text-dark-muted mb-4">Basic settings for this element type.</p>
            {commonFields}
          </div>
        );
    }
  };
  
  return (
    <div className="flex h-full">
      {/* Builder Canvas */}
      <div className="flex-1 overflow-auto bg-dark-bg p-4">
        <div className="bg-dark-surface rounded-lg shadow-dark-card min-h-[800px] overflow-hidden">
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="site-elements">
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="min-h-full"
                >
                  {elements.map((element, index) => (
                    <Draggable key={element.id} draggableId={element.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`relative mb-4 ${selectedElement === element.id ? 'ring-2 ring-primary' : ''}`}
                          onClick={() => handleSelectElement(element.id)}
                        >
                          <div 
                            {...provided.dragHandleProps}
                            className="absolute top-2 right-2 z-10 p-2 bg-dark-bg/80 rounded-md cursor-move"
                          >
                            <Move size={16} className="text-dark-muted" />
                          </div>
                          
                          {renderElement(element)}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>
      </div>
      
      {/* Sidebar */}
      <div className="w-80 bg-dark-surface border-l border-dark-border overflow-auto">
        <div className="p-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Site Builder</h2>
            <Button 
              variant="primary" 
              size="sm" 
              onClick={handleSave}
              className="flex items-center"
            >
              <Save size={16} className="mr-2" />
              <span>Save</span>
            </Button>
          </div>
          
          {/* Add Element Section */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Add Elements</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleAddElement(ELEMENT_TYPES.SECTION)}
                className="flex items-center justify-center"
              >
                <Layout size={16} className="mr-2" />
                <span>Section</span>
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleAddElement(ELEMENT_TYPES.GRID)}
                className="flex items-center justify-center"
              >
                <Grid size={16} className="mr-2" />
                <span>Grid</span>
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleAddElement(ELEMENT_TYPES.TEXT)}
                className="flex items-center justify-center"
              >
                <Type size={16} className="mr-2" />
                <span>Text</span>
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleAddElement(ELEMENT_TYPES.IMAGE)}
                className="flex items-center justify-center"
              >
                <Image size={16} className="mr-2" />
                <span>Image</span>
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleAddElement(ELEMENT_TYPES.VIDEO)}
                className="flex items-center justify-center"
              >
                <Film size={16} className="mr-2" />
                <span>Video</span>
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleAddElement(ELEMENT_TYPES.LIST)}
                className="flex items-center justify-center"
              >
                <List size={16} className="mr-2" />
                <span>List</span>
              </Button>
            </div>
          </div>
          
          {/* Element Editor */}
          <div>
            <h3 className="font-medium mb-2">Element Properties</h3>
            {selectedElement ? (
              <Card className="p-4">
                {renderElementEditor()}
              </Card>
            ) : (
              <p className="text-dark-muted text-sm">Select an element to edit its properties</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

