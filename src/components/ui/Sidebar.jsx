import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Globe, 
  Heart, 
  Settings, 
  CreditCard,
  LogOut,
  Zap
} from 'lucide-react';
import { useUser } from '../../contexts/UserContext';
import { Button } from './Button';

export const Sidebar = () => {
  const { user, logout, subscription } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Globe, label: 'My Sites', path: '/sites' },
    { icon: Heart, label: 'Favorites', path: '/favorites' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: CreditCard, label: 'Billing', path: '/billing' }
  ];

  return (
    <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col">
      <div className="p-6 border-b border-dark-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-dark-text">AnimeFlow</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-dark-muted hover:text-dark-text hover:bg-dark-border'
              }`
            }
          >
            <item.icon size={18} />
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-dark-border space-y-4">
        <div className="text-xs text-dark-muted">
          <div className="font-medium text-dark-text">{user?.email}</div>
          <div className="capitalize">{subscription} Plan</div>
        </div>
        
        {subscription === 'free' && (
          <Button 
            variant="accent" 
            size="sm" 
            className="w-full"
            onClick={() => navigate('/billing')}
          >
            Upgrade to Pro
          </Button>
        )}
        
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full justify-start"
          onClick={handleLogout}
        >
          <LogOut size={16} className="mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  );
};