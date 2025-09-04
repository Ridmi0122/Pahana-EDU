import React from 'react';
import { Edit, Package, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

const ItemCard = ({ item, onEdit, onDelete }) => {
  const getStockColor = (stock) => {
    if (stock <= 5) return 'text-red-600 bg-red-50';
    if (stock <= 20) return 'text-orange-600 bg-orange-50';
    return 'text-emerald-600 bg-emerald-50';
  };

  return (
    <div className="modern-card animate-fadeInUp">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg shadow-emerald-500/30">
            <Package size={24} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
            <p className="text-sm text-gray-600">{item.category}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(item)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit Item"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete Item"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {item.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-emerald-600">
            {formatCurrency(item.price)}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStockColor(item.stock)}`}>
            {item.stock} in stock
          </span>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
