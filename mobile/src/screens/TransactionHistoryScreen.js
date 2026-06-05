import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { walletService } from '../services/api';

export const TransactionHistoryScreen = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const data = await walletService.getTransactionHistory(50, 0);
      setTransactions(data.transactions);
    } catch (error) {
      Alert.alert('Error', 'Failed to load transaction history');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transaction History</Text>
      </View>

      {transactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No transactions yet</Text>
        </View>
      ) : (
        transactions.map((transaction, index) => (
          <View key={index} style={styles.transactionCard}>
            <View style={styles.transactionHeader}>
              <Text style={styles.transactionType}>{transaction.type}</Text>
              <Text
                style={[
                  styles.transactionAmount,
                  transaction.fromUser ? styles.debit : styles.credit
                ]}
              >
                {transaction.fromUser ? '-' : '+'}₹{transaction.amount}
              </Text>
            </View>
            <View style={styles.transactionDetails}>
              <Text style={styles.transactionId}>ID: {transaction.transactionId}</Text>
              <Text style={styles.transactionDate}>
                {new Date(transaction.createdAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  header: {
    padding: 20,
    backgroundColor: '#007AFF'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff'
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center'
  },
  transactionCard: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 8
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  transactionType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333'
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  debit: {
    color: '#FF3B30'
  },
  credit: {
    color: '#34C759'
  },
  transactionDetails: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10
  },
  transactionId: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5
  },
  transactionDate: {
    fontSize: 12,
    color: '#999'
  }
});
