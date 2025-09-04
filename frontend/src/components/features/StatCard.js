import React from 'react';

const StatCard = ({ icon: Icon, title, value, subtitle, color = 'emerald' }) => {
  const colorClasses = {
    emerald: 'from-emerald-500 to-emerald-600 shadow-emerald-500/30',
    blue: 'from-blue-500 to-blue-600 shadow-blue-500/30',
    purple: 'from-purple-500 to-purple-600 shadow-purple-500/30',
    orange: 'from-orange-500 to-orange-600 shadow-orange-500/30'
  };

  return (
    <div className="modern-card animate-fadeInUp">
      <div className="flex items-center gap-4">
        <div className={`p-4 rounded-2xl bg-gradient-to-br ${colorClasses[color]} shadow-lg`}>
          <Icon size={32} className="text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-3xl font-bold text-gray-800 mb-1">{value}</h3>
          <p className="text-gray-600 font-medium">{title}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
