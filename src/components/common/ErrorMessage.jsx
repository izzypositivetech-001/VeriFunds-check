import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  if (!message) return null;
  
  return (
    <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg flex items-start">
      <AlertCircle className="w-5 h-5 text-red-500 mr-3 shrink-0 mt-0.5" />
      <p className="text-red-700">{message}</p>
    </div>
  );
};

export default ErrorMessage;