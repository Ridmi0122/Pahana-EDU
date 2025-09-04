import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  padding = 'large',
  ...props 
}) => {
  const baseClasses = 'card';
  const classes = `${baseClasses} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;
