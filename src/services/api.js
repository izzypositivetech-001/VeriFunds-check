const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:3000/api';
const BLOCKCHAIN_API = import.meta.env.VITE_BLOCKCHAIN_API || 'https://verified-block-mock.onrender.com';

export const api = {
  verifyTransaction: async (transactionId) => {
    try {
      const response = await fetch(`${BASE_URL}/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ transactionId }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API verification error:', error);
      throw error;
    }
  },

  getBlockchainData: async (transactionId) => {
    try {
      const response = await fetch(`${BLOCKCHAIN_API}/transaction`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ transactionID: transactionId }),
      });

      if (!response.ok) {
        console.warn('Blockchain API returned error:', response.status);
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('Blockchain API error:', error);
      return null;
    }
  },

  healthCheck: async () => {
    try {
      const response = await fetch(`${BASE_URL}/health`);
      return await response.json();
    } catch (error) {
      console.error('Health check error:', error);
      return { success: false };
    }
  },

  recordBlockchain: async (data) => {
    try {
      const response = await fetch(`${BASE_URL}/blockchain`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          transactionId: data.transactionId,
          amount: data.amount,
          status: data.status
        }),
      });

      if (!response.ok) {
        throw new Error(`Blockchain recording failed with status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Blockchain recording error:', error);
      throw error;
    }
  },

  getBlockchainData: async (transactionId) => {
    try {
      const response = await fetch(`${BASE_URL}/blockchain?transactionId=${transactionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        console.warn('Blockchain API returned error:', response.status);
        return null;
      }

      const result = await response.json();
      return result.data || null;
    } catch (error) {
      console.error('Blockchain API error:', error);
      return null;
    }
  }
};