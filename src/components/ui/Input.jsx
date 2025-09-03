import React from 'react';

export const Input = ({ 
  label, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  error,
  className = '',
  ...props 
}) => {
  const inputClasses = `
    w-full px-3 py-2 
    bg-dark-surface border border-dark-border rounded-md 
    text-dark-text placeholder-dark-muted
    focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
    transition-colors duration-200
    ${error ? 'border-red-500 focus:ring-red-500' : ''}
    ${className}
  `;

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-dark-text">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={inputClasses}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export const Textarea = ({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  error,
  rows = 4,
  className = '',
  ...props 
}) => {
  const textareaClasses = `
    w-full px-3 py-2 
    bg-dark-surface border border-dark-border rounded-md 
    text-dark-text placeholder-dark-muted
    focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
    transition-colors duration-200 resize-vertical
    ${error ? 'border-red-500 focus:ring-red-500' : ''}
    ${className}
  `;

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-dark-text">
          {label}
        </label>
      )}
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        className={textareaClasses}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};