import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Share,
  Image
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import * as Clipboard from 'expo-clipboard';
import { qrService } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const ReceiveMoneyScreen = ({ navigation }) => {
  const [qrData, setQrData] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const generateQR = async () => {
    setLoading(true);
    try {
      const result = await qrService.generateReceiveQR();
      setQrData(result);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate QR code');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateQR();
  }, []);

  const copyUPI = async () => {
    if (user?.phone) {
      const upi = `${user.phone}@happypay`;
      await Clipboard.setStringAsync(upi);
      Alert.alert('Copied', 'UPI copied to clipboard');
    }
  };

  const shareUPI = async () => {
    if (user?.phone) {
      const upi = `${user.phone}@happypay`;
      try {
        await Share.share({
          message: `Send me money on Happy Pay: ${upi}`,
          title: 'Share UPI ID'
        });
      } catch (error) {
        Alert.alert('Error', 'Failed to share');
      }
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
        <Text style={styles.title}>Receive Money</Text>
      </View>

      {qrData && (
        <View style={styles.content}>
          <View style={styles.qrContainer}>
            <QRCode
              value={JSON.stringify(qrData)}
              size={250}
              backgroundColor="white"
              color="black"
            />
          </View>

          <Text style={styles.scanText}>Scan this QR code to send money</Text>

          <View style={styles.upiCard}>
            <Text style={styles.upiLabel}>Your UPI ID</Text>
            <Text style={styles.upiValue}>{qrData.upi}</Text>

            <View style={styles.upiActions}>
              <TouchableOpacity style={styles.actionButton} onPress={copyUPI}>
                <Text style={styles.actionButtonText}>📋 Copy</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} onPress={shareUPI}>
                <Text style={styles.actionButtonText}>📤 Share</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>How to receive money:</Text>
            <Text style={styles.infoText}>
              1. Share this QR code or UPI ID with your friends
            </Text>
            <Text style={styles.infoText}>2. They can scan the code or use your UPI ID</Text>
            <Text style={styles.infoText}>3. Money will be deposited instantly</Text>
          </View>

          <TouchableOpacity
            style={styles.regenerateButton}
            onPress={() => {
              setQrData(null);
              generateQR();
            }}
          >
            <Text style={styles.regenerateButtonText}>🔄 Generate New QR</Text>
          </TouchableOpacity>
        </View>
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
  content: {
    padding: 20,
    alignItems: 'center'
  },
  qrContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  scanText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center'
  },
  upiCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF'
  },
  upiLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8
  },
  upiValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 15
  },
  upiActions: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 5,
    alignItems: 'center'
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF'
  },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    width: '100%',
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#34C759'
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 5
  },
  regenerateButton: {
    backgroundColor: '#34C759',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20
  },
  regenerateButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  }
});
