export const templates = [
  {
    id: 'minimal-dark',
    name: 'Minimal Dark',
    description: 'Clean and modern dark theme perfect for showcasing anime content',
    preview: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    isPro: false,
    features: ['Dark Theme', 'Responsive', 'Clean Layout', 'Fast Loading'],
    category: 'minimal',
    layout: {
      header: { style: 'minimal', showLogo: true, showNav: true },
      hero: { style: 'centered', showSearch: true },
      grid: { columns: 4, spacing: 'md' },
      footer: { style: 'simple' }
    }
  },
  {
    id: 'cyberpunk-neon',
    name: 'Cyberpunk Neon',
    description: 'Futuristic design with neon accents and cyberpunk aesthetics',
    preview: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
    isPro: true,
    features: ['Neon Effects', 'Animated UI', 'Dark Theme', 'Premium'],
    category: 'premium',
    layout: {
      header: { style: 'cyberpunk', showLogo: true, showNav: true, effects: ['neon'] },
      hero: { style: 'fullscreen', showSearch: true, effects: ['particles'] },
      grid: { columns: 3, spacing: 'lg' },
      footer: { style: 'neon' }
    }
  },
  {
    id: 'classic-anime',
    name: 'Classic Anime',
    description: 'Traditional anime-inspired design with vibrant colors',
    preview: 'https://images.unsplash.com/photo-1606207410271-7c7c31bc16f0?w=400&h=300&fit=crop',
    isPro: false,
    features: ['Colorful', 'Anime Style', 'Card Layout', 'Mobile Friendly'],
    category: 'themed',
    layout: {
      header: { style: 'colorful', showLogo: true, showNav: true },
      hero: { style: 'banner', showSearch: true },
      grid: { columns: 4, spacing: 'md' },
      footer: { style: 'colorful' }
    }
  },
  {
    id: 'magazine-layout',
    name: 'Magazine Layout',
    description: 'Editorial-style layout perfect for anime news and reviews',
    preview: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
    isPro: true,
    features: ['Editorial', 'Multi-column', 'Typography', 'Premium'],
    category: 'premium',
    layout: {
      header: { style: 'editorial', showLogo: true, showNav: true },
      hero: { style: 'magazine', showSearch: false },
      grid: { columns: 'mixed', spacing: 'lg' },
      footer: { style: 'editorial' }
    }
  },
  {
    id: 'streaming-focused',
    name: 'Streaming Focused',
    description: 'Optimized for video content with large preview cards',
    preview: 'https://images.unsplash.com/photo-1489599856918-1c83ac7d0600?w=400&h=300&fit=crop',
    isPro: false,
    features: ['Video Focus', 'Large Cards', 'Playlist', 'Responsive'],
    category: 'functional',
    layout: {
      header: { style: 'streaming', showLogo: true, showNav: true },
      hero: { style: 'video', showSearch: true },
      grid: { columns: 3, spacing: 'lg', cardStyle: 'video' },
      footer: { style: 'minimal' }
    }
  },
  {
    id: 'community-hub',
    name: 'Community Hub',
    description: 'Social features focused design for community building',
    preview: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&h=300&fit=crop',
    isPro: true,
    features: ['Social Features', 'User Profiles', 'Comments', 'Premium'],
    category: 'premium',
    layout: {
      header: { style: 'social', showLogo: true, showNav: true, showProfile: true },
      hero: { style: 'community', showSearch: true },
      grid: { columns: 4, spacing: 'md', social: true },
      footer: { style: 'social' }
    }
  }
];

export const getTemplatesByCategory = (category) => {
  if (category === 'all') return templates;
  return templates.filter(template => template.category === category);
};

export const getFreeTemplates = () => {
  return templates.filter(template => !template.isPro);
};

export const getProTemplates = () => {
  return templates.filter(template => template.isPro);
};

