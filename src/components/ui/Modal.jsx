import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  variant = 'default',
  className = '' 
}) => {
  const variants = {
    default: 'max-w-md',
    fullscreen: 'max-w-full h-full'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`
              relative w-full bg-dark-surface border border-dark-border rounded-lg shadow-dark-modal
              ${variants[variant]} ${className}
            `}
          >
            <div className="flex items-center justify-between p-6 border-b border-dark-border">
              <h2 className="text-lg font-semibold text-dark-text">{title}</h2>
              <button
                onClick={onClose}
                className="p-1 text-dark-muted hover:text-dark-text transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};