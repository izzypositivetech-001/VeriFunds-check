import React from 'react';
import { Search, Database, Zap, CheckCircle, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: 'Submit Transaction ID',
      description: 'Enter any Nigerian bank transaction ID to verify'
    },
    {
      icon: Database,
      title: 'Blockchain Verification',
      description: 'Our distributed nodes check the blockchain ledger across multiple banks'
    },
    {
      icon: Zap,
      title: 'NIP Integration',
      description: 'Cross-reference with Nigeria Interbank Payment System'
    },
    {
      icon: CheckCircle,
      title: 'Instant Result',
      description: 'Get real-time status: Successful, Pending, Failed, or Fake'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <TrendingUp className="w-7 h-7 text-green-600 mr-3" />
        How VeriFunds Works
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="flex items-start">
              <div className="shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <Icon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-purple-50 border-l-4 border-purple-600 rounded-lg">
        <h4 className="font-bold text-purple-900 mb-2 flex items-center">
          <Database className="w-5 h-5 mr-2" />
          Blockchain-Powered Infrastructure
        </h4>
        <p className="text-sm text-purple-800">
          VeriFunds runs on a distributed blockchain network operated by Nigerian financial institutions. 
          When NIP processes a transaction, it writes to our blockchain nodes in real-time. This ensures 
          high availability - if one bank's node is down, others seamlessly process your verification request.
        </p>
      </div>
    </div>
  );
};

export default HowItWorks;