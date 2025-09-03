import React, { useState, useEffect } from 'react';
import { Link } from '@remix-run/react';
import { Menu, Bell, User } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { motion, AnimatePresence } from 'framer-motion';

export const AppShell = ({ children, variant = 'default' }) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);
  
  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };
  
  // If on server, render without animations
  if (typeof window === 'undefined') {
    return (
      <div className="flex h-screen">
        {variant === 'withSidebar' && (
          <div className="hidden lg:block">
            <Sidebar />
          </div>
        )}
        
        <div className="flex-1 flex flex-col overflow-hidden">
          {variant === 'withSidebar' && (
            <header className="bg-dark-surface border-b border-dark-border p-4 flex items-center justify-between">
              <div className="flex items-center">
                <button className="lg:hidden p-2 mr-2 text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors">
                  <Menu size={24} />
                </button>
                <Link to="/" className="text-xl font-bold text-primary lg:hidden">
                  AnimeFlow
                </Link>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="p-2 text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors">
                  <Bell size={20} />
                </button>
                <button className="p-2 text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors">
                  <User size={20} />
                </button>
              </div>
            </header>
          )}
          
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    );
  }
  
  return (
    <div className="flex h-screen">
      {variant === 'withSidebar' && (
        <>
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <Sidebar />
          </div>
          
          {/* Mobile Sidebar */}
          <div className="lg:hidden">
            <Sidebar 
              isMobile={true} 
              isOpen={isMobileSidebarOpen} 
              onToggle={toggleMobileSidebar} 
            />
          </div>
          
          {/* Mobile Sidebar Overlay */}
          <AnimatePresence>
            {isMobileSidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                onClick={toggleMobileSidebar}
              />
            )}
          </AnimatePresence>
        </>
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {variant === 'withSidebar' && (
          <header className="bg-dark-surface border-b border-dark-border p-4 flex items-center justify-between">
            <div className="flex items-center">
              <button 
                onClick={toggleMobileSidebar}
                className="lg:hidden p-2 mr-2 text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors"
              >
                <Menu size={24} />
              </button>
              <Link to="/" className="text-xl font-bold text-primary lg:hidden">
                AnimeFlow
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors">
                <Bell size={20} />
              </button>
              <button className="p-2 text-dark-muted hover:text-dark-text rounded-md hover:bg-dark-border transition-colors">
                <User size={20} />
              </button>
            </div>
          </header>
        )}
        
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

