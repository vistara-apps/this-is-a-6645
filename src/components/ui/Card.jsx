import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  hover = false,
  ...props 
}) => {
  const baseClasses = 'rounded-lg border border-dark-border overflow-hidden';
  
  const variants = {
    default: 'bg-dark-surface',
    elevated: 'bg-dark-surface shadow-dark-card',
    compact: 'bg-dark-surface p-4'
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -2, scale: 1.02 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className={classes}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};