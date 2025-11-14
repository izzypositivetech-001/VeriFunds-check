import { useState, useCallback } from 'react';
import { api } from '../services/api';
import { validateTransactionId } from '../utils/validators';

export const useTransactionCheck = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [blockchainData, setBlockchainData] = useState(null);

  const verifyTransaction = useCallback(async (transactionId) => {
    // Validate input
    const validation = validateTransactionId(transactionId);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setError('');
    setResult(null);
    setBlockchainData(null);
    setLoading(true);

    try {
      // Fetch from both APIs in parallel
      const [apiResult, blockchainResult] = await Promise.all([
        api.verifyTransaction(validation.cleanId),
        api.getBlockchainData(validation.cleanId)
      ]);

      if (apiResult.success) {
        setResult(apiResult.data);
        
        // Record to blockchain if verification successful
        if (apiResult.data.status === 'successful' || apiResult.data.status === 'pending') {
          try {
            await api.recordBlockchain({
              transactionId: validation.cleanId,
              amount: apiResult.data.amount,
              status: apiResult.data.status
            });
          } catch (blockchainErr) {
            console.warn('Failed to record on blockchain:', blockchainErr);
            // Don't fail the verification if blockchain recording fails
          }
        }
        
        // Fetch blockchain trail from backend
        const blockchainResult = await api.getBlockchainData(validation.cleanId);
        if (blockchainResult && Array.isArray(blockchainResult)) {
          setBlockchainData(blockchainResult);
        }
      } else {
        setError(apiResult.message || 'Verification failed');
      }
    } catch (err) {
      setError('Unable to verify transaction. Please try again.');
      console.error('Verification error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setLoading(false);
    setError('');
    setResult(null);
    setBlockchainData(null);
  }, []);

  return {
    loading,
    error,
    result,
    blockchainData,
    verifyTransaction,
    reset
  };
};