export const TRANSACTION_STATUS = {
  SUCCESSFUL: 'successful',
  PENDING: 'pending',
  FAILED: 'failed',
  FAKE: 'fake'
};

export const BANK_CODES = {
  '001': 'UBA',
  '002': 'GTB',
  '003': 'ACCESS',
  '004': 'ZENITH',
  '005': 'FCMB',
  '006': 'FIRSTBANK'
};

export const SAMPLE_TRANSACTIONS = [
  { type: 'successful', label: 'Successful', id: '001ABCD1234567' },
  { type: 'pending', label: 'Pending', id: 'PABCD1234567890' },
  { type: 'failed', label: 'Failed', id: 'FABCD1234567890' },
  { type: 'fake', label: 'Fake', id: '9ABCD1234567890' }
];

export const STATUS_CONFIG = {
  successful: {
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
    label: 'Successful',
    description: 'Payment completed and confirmed'
  },
  pending: {
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    label: 'Pending',
    description: 'Transaction being processed'
  },
  failed: {
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
    label: 'Failed',
    description: 'Transaction rejected or failed'
  },
  fake: {
    color: 'text-red-700',
    bg: 'bg-red-100',
    border: 'border-red-300',
    label: 'Fake/Not Found',
    description: 'Transaction ID not found in system'
  }
};