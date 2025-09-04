import React from 'react';

const PageHeader = ({ title, subtitle, children, className = '' }) => {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/80 text-lg">{subtitle}</p>
          )}
        </div>
        {children && (
          <div className="flex flex-wrap gap-3">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
