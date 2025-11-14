import React from 'react';
import { CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

const StatusBadge = ({ status }) => {
  const configs = {
    successful: {
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200',
      label: 'Successful'
    },
    pending: {
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      label: 'Pending'
    },
    failed: {
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-50',
      border: 'border-red-200',
      label: 'Failed'
    },
    fake: {
      icon: AlertCircle,
      color: 'text-red-700',
      bg: 'bg-red-100',
      border: 'border-red-300',
      label: 'Fake/Not Found'
    }
  };

  const config = configs[status] || configs.fake;
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center px-4 py-2 rounded-full ${config.bg} ${config.border} border-2`}>
      <Icon className={`w-5 h-5 ${config.color} mr-2`} />
      <span className={`font-semibold ${config.color}`}>{config.label}</span>
    </div>
  );
};

export default StatusBadge;