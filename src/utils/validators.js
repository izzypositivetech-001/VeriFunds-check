export const validateTransactionId = (id) => {
  if (!id || typeof id !== 'string') {
    return { valid: false, error: 'Transaction ID is required' };
  }

  const cleanId = id.trim();

  if (cleanId.length < 10 || cleanId.length > 20) {
    return { valid: false, error: 'Transaction ID must be 10-20 characters long' };
  }

  const regex = /^[A-Z0-9]+$/i;
  if (!regex.test(cleanId)) {
    return { valid: false, error: 'Transaction ID must contain only letters and numbers' };
  }

  return { valid: true, cleanId: cleanId.toUpperCase() };
};

export const sanitizeInput = (input) => {
  return input.trim().replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
};
