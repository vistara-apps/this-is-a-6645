import React from 'react';
import { Sidebar } from './Sidebar';

export const AppShell = ({ children, variant = 'default' }) => {
  if (variant === 'withSidebar') {
    return (
      <div className="flex h-screen bg-dark-bg">
        <Sidebar />
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {children}
    </div>
  );
};