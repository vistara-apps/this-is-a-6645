import React from 'react';
import { Link, useLocation } from '@remix-run/react';
import { 
  Home, 
  Layout, 
  Plus, 
  Heart, 
  CreditCard, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useUser } from '../../contexts/UserContext';

export const Sidebar = ({ isMobile = false, isOpen = true, onToggle }) => {
  const location = useLocation();
  const { logout } = useUser();
  
  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Layout, label: 'My Sites', path: '/sites' },
    { icon: Plus, label: 'Create Site', path: '/sites/create' },
    { icon: Heart, label: 'Favorites', path: '/favorites' },
    { icon: CreditCard, label: 'Billing', path: '/billing' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];
  
  const isActive = (path) => {
    if (path === '/dashboard' && location.pathname === '/') {
      return true;
    }
    return location.pathname.startsWith(path);
  };
  
  // If on server or mobile with sidebar closed, return minimal sidebar
  if (typeof window === 'undefined' || (isMobile && !isOpen)) {
    return (
      <div className="bg-dark-surface border-r border-dark-border h-full w-16 flex flex-col items-center py-4">
        <div className="flex-1 w-full">
          <button 
            onClick={onToggle}
            className="w-10 h-10 mx-auto flex items-center justify-center text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>
    );
  }
  
  // Full sidebar with animations
  return (
    <motion.div
      initial={isMobile ? { x: -280 } : false}
      animate={{ x: 0 }}
      exit={isMobile ? { x: -280 } : false}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className={`bg-dark-surface border-r border-dark-border h-full ${isMobile ? 'fixed top-0 left-0 z-40 w-64' : 'w-64'}`}
    >
      <div className="flex flex-col h-full p-4">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="text-xl font-bold text-primary">
            AnimeFlow
          </Link>
          
          {isMobile && (
            <button 
              onClick={onToggle}
              className="p-1 text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>
        
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-3 py-2 rounded-md transition-colors ${
                isActive(item.path)
                  ? 'bg-primary/10 text-primary'
                  : 'text-dark-muted hover:bg-dark-border hover:text-dark-text'
              }`}
            >
              <item.icon size={18} className="mr-3" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <button
          onClick={logout}
          className="flex items-center px-3 py-2 mt-4 text-dark-muted hover:bg-dark-border hover:text-dark-text rounded-md transition-colors"
        >
          <LogOut size={18} className="mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </motion.div>
  );
};

