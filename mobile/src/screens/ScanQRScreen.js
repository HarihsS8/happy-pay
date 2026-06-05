import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { qrService } from '../services/api';

export const ScanQRScreen = ({ navigation }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAmountInput, setShowAmountInput] = useState(false);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  const handleQRScanned = ({ data }) => {
    try {
      const parsedData = JSON.parse(data);
      if (parsedData.type === 'RECEIVE_MONEY' && parsedData.qrId) {
        setScannedData(parsedData);
        setShowAmountInput(true);
      } else {
        Alert.alert('Invalid QR', 'This is not a valid Happy Pay QR code');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not read QR code');
    }
  };

  const handlePayment = async () => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      const result = await qrService.payViaQR(scannedData.qrId, parseFloat(amount));
      Alert.alert('Success', 'Payment successful!', [
        {
          text: 'OK',
          onPress: () => {
            setScannedData(null);
            setAmount('');
            setShowAmountInput(false);
            navigation.navigate('Home');
          }
        }
      ]);
    } catch (error) {
      Alert.alert('Payment Failed', error.message || 'Failed to process payment');
    } finally {
      setLoading(false);
    }
  };

  if (!permission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.permissionText}>Camera permission is required</Text>
        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
        >
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (showAmountInput && scannedData) {
    return (
      <View style={styles.container}>
        <View style={styles.amountInputContainer}>
          <Text style={styles.amountTitle}>Enter Amount to Pay</Text>

          <TextInput
            style={styles.amountInput}
            placeholder="Enter amount (₹)"
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            editable={!loading}
            placeholderTextColor="#999"
            autoFocus
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handlePayment}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Pay Now</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => {
              setScannedData(null);
              setAmount('');
              setShowAmountInput(false);
            }}
            disabled={loading}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        onBarcodeScanned={handleQRScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr']
        }}
      />

      <View style={styles.overlay}>
        <View style={styles.header}>
          <Text style={styles.title}>Scan QR Code</Text>
        </View>

        <View style={styles.frame}>
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />
        </View>

        <Text style={styles.scanHint}>Position QR code within the frame</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5'
  },
  camera: {
    flex: 1
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center'
  },
  header: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center'
  },
  frame: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative'
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#fff'
  },
  topLeft: {
    top: -2,
    left: -2,
    borderTopWidth: 3,
    borderLeftWidth: 3
  },
  topRight: {
    top: -2,
    right: -2,
    borderTopWidth: 3,
    borderRightWidth: 3
  },
  bottomLeft: {
    bottom: -2,
    left: -2,
    borderBottomWidth: 3,
    borderLeftWidth: 3
  },
  bottomRight: {
    bottom: -2,
    right: -2,
    borderBottomWidth: 3,
    borderRightWidth: 3
  },
  scanHint: {
    position: 'absolute',
    bottom: 100,
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    width: '100%'
  },
  permissionText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center'
  },
  permissionButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30
  },
  permissionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  },
  amountInputContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20
  },
  amountTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center'
  },
  amountInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#000'
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginBottom: 10
  },
  buttonDisabled: {
    opacity: 0.6
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },
  cancelButton: {
    backgroundColor: '#666',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center'
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  }
});
