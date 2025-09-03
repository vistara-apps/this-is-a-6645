import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  variant = 'default',
  showCloseButton = true,
  closeOnOutsideClick = true,
  className = ''
}) => {
  const modalRef = useRef(null);
  
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);
  
  const handleOutsideClick = (e) => {
    if (closeOnOutsideClick && modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };
  
  const variants = {
    default: 'max-w-lg',
    small: 'max-w-md',
    large: 'max-w-2xl',
    fullscreen: 'max-w-full h-full m-0 rounded-none'
  };
  
  const modalClasses = `bg-dark-surface rounded-lg shadow-dark-modal ${variants[variant]} ${className}`;
  
  // Only render on client-side
  if (typeof window === 'undefined') {
    return null;
  }
  
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/70"
            onClick={handleOutsideClick}
          />
          
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={modalClasses}
          >
            {(title || showCloseButton) && (
              <div className="flex items-center justify-between p-4 border-b border-dark-border">
                {title && (
                  <h2 className="text-xl font-semibold text-dark-text">{title}</h2>
                )}
                
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    className="p-1 rounded-full text-dark-muted hover:bg-dark-border hover:text-dark-text transition-colors"
                    aria-label="Close modal"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            )}
            
            <div className="p-4">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

