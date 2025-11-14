import React from 'react';
import { CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

const StatusLegend = () => {
  const statuses = [
    { status: 'successful', icon: CheckCircle, label: 'Successful', desc: 'Payment completed and confirmed' },
    { status: 'pending', icon: Clock, label: 'Pending', desc: 'Transaction being processed' },
    { status: 'failed', icon: XCircle, label: 'Failed', desc: 'Transaction rejected or failed' },
    { status: 'fake', icon: AlertCircle, label: 'Fake', desc: 'Transaction ID not found in system' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Status Meanings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {statuses.map((item) => {
          const Icon = item.icon;
          const colors = {
            successful: 'text-green-600',
            pending: 'text-yellow-600',
            failed: 'text-red-600',
            fake: 'text-red-700'
          };
          return (
            <div key={item.status} className="flex items-start p-3 bg-gray-50 rounded-lg">
              <Icon className={`w-5 h-5 ${colors[item.status]} mr-3 shrink-0 mt-0.5`} />
              <div>
                <p className="font-semibold text-gray-800">{item.label}</p>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusLegend;