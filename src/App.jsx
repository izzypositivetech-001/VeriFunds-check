import React, { useState } from 'react';
import { Shield, CheckCircle, XCircle, Clock, AlertCircle, Search, TrendingUp, Database, Zap } from 'lucide-react';
import { useTransactionCheck } from './hooks/useTransactionCheck';
import { formatCurrency, formatDate } from './utils/formatters';
import { SAMPLE_TRANSACTIONS, STATUS_CONFIG } from './utils/constants';

// Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Button from './components/common/Button';
import Input from './components/common/Input';
import ErrorMessage from './components/common/ErrorMessage';
import LoadingSpinner from './components/common/LoadingSpinner';
import StatusBadge from './components/transaction/StatusBadge';
import TransactionResult from './components/transaction/TransactionResult';
import SampleIds from './components/transaction/SampleIds';
import HowItWorks from './components/info/HowItWorks';
import StatusLegend from './components/info/StatusLegend';

const App = () => {
  const [transactionId, setTransactionId] = useState('');
  const { loading, error, result, blockchainData, verifyTransaction } = useTransactionCheck();

  const handleVerify = () => {
    if (transactionId.trim()) {
      verifyTransaction(transactionId);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading && transactionId.trim()) {
      handleVerify();
    }
  };

  const handleSampleSelect = (sampleId) => {
    setTransactionId(sampleId);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Verify Nigerian Bank Transactions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Instant verification powered by blockchain technology and NIP integration. 
            Stop payment fraud before it happens.
          </p>
        </div>

        {/* Verification Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 max-w-3xl mx-auto">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Enter Transaction ID
          </label>
          <div className="flex gap-3">
            <Input
              value={transactionId}
              onChange={(e) => setTransactionId(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., 001ABCD1234567"
              disabled={loading}
            />
            <Button
              onClick={handleVerify}
              disabled={loading || !transactionId.trim()}
            >
              {loading ? 'Verifying...' : 'Verify'}
            </Button>
          </div>

          <SampleIds onSelect={handleSampleSelect} />
          <ErrorMessage message={error} />
          {loading && <LoadingSpinner />}
          {result && !loading && (
            <TransactionResult result={result} blockchainData={blockchainData} />
          )}
        </div>

        <HowItWorks />
        <StatusLegend />
      </main>

      <Footer />
    </div>
  );
};

export default App;