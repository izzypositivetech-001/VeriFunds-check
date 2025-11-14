import React from 'react';
import { SAMPLE_TRANSACTIONS } from '../../utils/constants';

const SampleIds = ({ onSelect }) => {
  return (
    <div className="border-t pt-4 mt-4">
      <p className="text-sm text-gray-600 mb-3 font-medium">Try sample transaction IDs:</p>
      <div className="flex flex-wrap gap-2">
        {SAMPLE_TRANSACTIONS.map((sample) => (
          <button
            key={sample.type}
            onClick={() => onSelect(sample.id)}
            className="px-4 py-2 bg-white border-2 border-gray-300 hover:border-green-500 hover:bg-green-50 rounded-lg transition-all text-sm font-medium"
          >
            {sample.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SampleIds;