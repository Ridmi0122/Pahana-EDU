import React from 'react';
import { Calendar, DollarSign, Download, Eye, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';

const BillCard = ({ bill, onView, onDelete, onDownload }) => {
  return (
    <div className="modern-card animate-fadeInUp">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Bill #{bill.id}</h3>
          <div className="flex items-center gap-2 text-gray-600 mb-1">
            <Calendar size={16} />
            <span className="text-sm">{formatDate(bill.createdAt)}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onView(bill)}
            className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
            title="View Details"
          >
            <Eye size={18} />
          </button>
          <button
            onClick={() => onDownload(bill.id)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Download PDF"
          >
            <Download size={18} />
          </button>
          <button
            onClick={() => onDelete(bill.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete Bill"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-gray-600">
          <span className="font-medium">Items:</span> {bill.billItems?.length || 0}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">Customer:</span> {bill.customerName || 'N/A'}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-emerald-600">
          <DollarSign size={20} />
          <span className="text-2xl font-bold">{formatCurrency(bill.total || 0)}</span>
        </div>
        <span className="text-sm text-gray-500">Total Amount</span>
      </div>
    </div>
  );
};

export default BillCard;
