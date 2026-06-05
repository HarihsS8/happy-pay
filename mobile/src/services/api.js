import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = process.env.API_URL || 'http://localhost:5000/api';

const getHeaders = async () => {
  const token = await AsyncStorage.getItem('userToken');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

export const walletService = {
  getWallet: async () => {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/wallet`, { headers });
    return response.json();
  },

  topUp: async (amount, paymentMethodId) => {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/wallet/topup`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ amount, paymentMethodId })
    });
    return response.json();
  },

  transferMoney: async (toPhoneOrUPI, amount, description = '') => {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/wallet/transfer`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ toPhoneOrUPI, amount, description })
    });
    return response.json();
  },

  getTransactionHistory: async (limit = 50, skip = 0, type = null) => {
    const headers = await getHeaders();
    let url = `${API_URL}/wallet/transactions?limit=${limit}&skip=${skip}`;
    if (type) url += `&type=${type}`;

    const response = await fetch(url, { headers });
    return response.json();
  },

  withdrawToBank: async (amount, bankAccountId) => {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/wallet/withdraw`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ amount, bankAccountId })
    });
    return response.json();
  }
};

export const qrService = {
  generateReceiveQR: async (amount = null, description = '') => {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/qr/generate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ amount, description })
    });
    return response.json();
  },

  payViaQR: async (qrId, amount) => {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/qr/pay`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ qrId, amount })
    });
    return response.json();
  },

  getQRHistory: async () => {
    const headers = await getHeaders();
    const response = await fetch(`${API_URL}/qr/history`, { headers });
    return response.json();
  }
};
