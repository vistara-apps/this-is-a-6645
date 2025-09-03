import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({ 
  children, 
  variant = 'default', 
  hover = false, 
  className = '',
  onClick,
  ...props 
}) => {
  const baseClasses = 'bg-dark-surface rounded-lg overflow-hidden';
  
  const variants = {
    default: 'shadow-dark-card',
    elevated: 'shadow-dark-modal',
    flat: 'border border-dark-border',
    compact: 'shadow-dark-card p-3'
  };

  const hoverClasses = hover ? 'transition-transform duration-200 hover:-translate-y-1 cursor-pointer' : '';
  
  const classes = `${baseClasses} ${variants[variant]} ${hoverClasses} ${className}`;

  // Client-side only component for motion
  if (typeof window === 'undefined') {
    return (
      <div
        className={classes}
        onClick={onClick}
        {...props}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={classes}
      onClick={onClick}
      whileHover={hover ? { y: -4 } : {}}
      transition={{ type: 'spring', stiffness: 300 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

