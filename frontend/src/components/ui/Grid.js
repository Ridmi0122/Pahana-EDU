import React from 'react';

const Grid = ({ 
  children, 
  cols = 'auto-fit', 
  minWidth = '280px',
  gap = '1.5rem',
  className = '' 
}) => {
  const gridCols = typeof cols === 'number' 
    ? `repeat(${cols}, 1fr)` 
    : `repeat(${cols}, minmax(${minWidth}, 1fr))`;

  return (
    <div 
      className={`grid ${className}`}
      style={{ 
        gridTemplateColumns: gridCols,
        gap: gap 
      }}
    >
      {children}
    </div>
  );
};

export default Grid;
