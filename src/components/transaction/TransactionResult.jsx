import React from 'react';
import { CheckCircle, Clock, XCircle, AlertCircle, Database } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

const TransactionResult = ({ result, blockchainData }) => {
  const getStatusIcon = (status) => {
    const icons = {
      successful: CheckCircle,
      pending: Clock,
      failed: XCircle,
      fake: AlertCircle
    };
    const Icon = icons[status] || AlertCircle;
    return <Icon className="w-20 h-20" />;
  };

  const getStatusColor = (status) => {
    const colors = {
      successful: 'text-green-600',
      pending: 'text-yellow-600',
      failed: 'text-red-600',
      fake: 'text-red-700'
    };
    return colors[status] || 'text-gray-600';
  };

  const getBgColor = (status) => {
    const colors = {
      successful: 'bg-green-50 border-green-200',
      pending: 'bg-yellow-50 border-yellow-200',
      failed: 'bg-red-50 border-red-200',
      fake: 'bg-red-100 border-red-300'
    };
    return colors[status] || 'bg-gray-50 border-gray-200';
  };

  return (
    <div className={`mt-6 border-2 rounded-xl p-8 ${getBgColor(result.status)}`}>
      <div className="flex items-center justify-between mb-6 pb-6 border-b-2 border-gray-200">
        <div className="flex items-center">
          <div className={getStatusColor(result.status)}>
            {getStatusIcon(result.status)}
          </div>
          <div className="ml-4">
            <h3 className="text-3xl font-bold text-gray-800 capitalize">
              {result.status}
            </h3>
            {result.reason && (
              <p className="text-gray-600 mt-1">{result.reason}</p>
            )}
          </div>
        </div>
        {result.cached && (
          <span className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">
            CACHED
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Transaction ID</p>
          <p className="text-sm font-mono text-gray-800 break-all">{result.transactionId}</p>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Amount</p>
          <p className="text-xl font-bold text-gray-800">{formatCurrency(result.amount)}</p>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Source Bank</p>
          <p className="text-sm font-semibold text-gray-800">{result.sourceBank}</p>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Destination Bank</p>
          <p className="text-sm font-semibold text-gray-800">{result.destinationBank}</p>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Last Checked</p>
          <p className="text-sm text-gray-800">{formatDate(result.lastChecked)}</p>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Verification Count</p>
          <p className="text-sm font-semibold text-gray-800">{result.checkCount || 1}</p>
        </div>
      </div>

      {blockchainData && blockchainData.length > 0 && (
        <div className="mt-6 pt-6 border-t-2 border-gray-200">
          <div className="flex items-center mb-4">
            <Database className="w-5 h-5 text-purple-600 mr-2" />
            <h4 className="text-lg font-bold text-gray-800">Blockchain Verification Trail</h4>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="space-y-3">
              {blockchainData.map((entry, index) => (
                <div key={index} className="flex items-start border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <StatusBadge status={entry.status} />
                      <span className="text-xs text-gray-500">{formatDate(entry.timestamp)}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Node: {entry.node || 'Primary'}</p>
                    {entry.blockHash && (
                      <p className="text-xs text-gray-500 mt-1 font-mono">Block: {entry.blockHash}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionResult;
