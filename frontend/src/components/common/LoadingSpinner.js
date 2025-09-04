import React from 'react';

const LoadingSpinner = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'spinner-sm',
    medium: 'spinner',
    large: 'spinner'
  };

  return (
    <div className="loading">
      <div className={sizeClasses[size]}></div>
    </div>
  );
};

export default LoadingSpinner;
